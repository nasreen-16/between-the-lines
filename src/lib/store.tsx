import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { AuthChangeEvent, User } from '@supabase/supabase-js';
import type { AuthUser, Comment, Poem } from './types';
import { ALL_PUBLISHED_POEMS, PENDING_SUBMISSIONS } from './sampleData';
import { isSupabaseConfigured, supabase, supabaseConfigError } from './supabase';
import { uploadUserImage, type ImageBucket } from './storageService';

const CATEGORY_SLUGS: Record<Poem['category'], string> = {
  Love: 'love',
  Heartbreak: 'heartbreak',
  Healing: 'healing',
  Loneliness: 'loneliness',
  Dreams: 'dreams',
  Friendship: 'friendship',
  Life: 'life',
  'Unspoken Words': 'unspoken-words',
};

export type NewPoemInput = Omit<Poem, 'id' | 'baseLikes' | 'status' | 'featured'> & {
  status?: Poem['status'];
  featured?: boolean;
};

interface StoreState {
  poems: Poem[];
  comments: Comment[];
  users: AuthUser[];
  bookmarkIds: string[];
  likedIds: string[];
  currentUser: AuthUser | null;
  loading: boolean;
}

interface AuthResult {
  ok: boolean;
  error?: string;
  needsConfirmation?: boolean;
}

interface StoreApi extends StoreState {
  storageError: string | null;
  publishedPoems: Poem[];
  ownerPoems: Poem[];
  communityPoems: Poem[];
  pendingPoems: Poem[];
  getPoem: (id: string) => Poem | undefined;
  likeCount: (poem: Poem) => number;
  isLiked: (poemId: string) => boolean;
  isBookmarked: (poemId: string) => boolean;
  toggleLike: (poemId: string) => Promise<boolean>;
  toggleBookmark: (poemId: string) => Promise<boolean>;
  createPoem: (input: NewPoemInput) => Promise<boolean>;
  updatePoem: (id: string, patch: Partial<Poem>) => Promise<boolean>;
  deletePoem: (id: string) => Promise<boolean>;
  featurePoem: (id: string, featured: boolean) => Promise<boolean>;
  setPoemStatus: (id: string, status: Poem['status'], note?: string) => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<AuthResult>;
  updatePassword: (password: string) => Promise<AuthResult>;
  updateProfile: (patch: Partial<Pick<AuthUser, 'name' | 'bio' | 'avatarUrl'>>) => Promise<boolean>;
  uploadImage: (bucket: ImageBucket, file: File) => Promise<string | null>;
  addComment: (poemId: string, body: string) => Promise<boolean>;
  deleteComment: (commentId: string) => Promise<boolean>;
  commentsForPoem: (poemId: string) => Comment[];
}

const StoreContext = createContext<StoreApi | null>(null);

function mapProfile(row: {
  id: string;
  display_name: string;
  bio: string;
  avatar_url: string | null;
  role: 'member' | 'admin';
  created_at: string;
}): AuthUser {
  return {
    id: row.id,
    name: row.display_name,
    email: '',
    isAdmin: row.role === 'admin',
    bio: row.bio,
    joinedAt: row.created_at.slice(0, 10),
    avatarUrl: row.avatar_url ?? undefined,
  };
}

function mapRemotePoem(
  row: {
    id: string;
    title: string;
    description: string | null;
    content: string;
    author_name: string;
    author_id: string;
    source: 'owner' | 'community';
    category_slug: string;
    published_at: string | null;
    cover_image_url: string | null;
    status: Poem['status'];
    featured: boolean;
    collection: string | null;
    rejection_note: string | null;
    created_at: string;
  },
  categoryNames: Map<string, Poem['category']>,
  likeCounts: Map<string, number>,
): Poem {
  const category = categoryNames.get(row.category_slug) ?? 'Life';
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    content: row.content,
    author: row.author_name,
    authorId: row.author_id,
    authorType: row.source,
    category,
    publishedAt: (row.published_at ?? row.created_at).slice(0, 10),
    coverImage: row.cover_image_url ?? undefined,
    baseLikes: likeCounts.get(row.id) ?? 0,
    status: row.status,
    featured: row.featured,
    collection: row.collection,
    rejectionNote: row.rejection_note ?? undefined,
  };
}

function samplePreview(): Poem[] {
  return [...ALL_PUBLISHED_POEMS, ...PENDING_SUBMISSIONS]
    .filter((poem) => poem.status === 'published')
    .map((poem) => ({ ...poem }));
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'object' && error !== null && 'message' in error && typeof error.message === 'string') {
    return error.message;
  }
  return 'Something went wrong while contacting Supabase.';
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>({
    poems: isSupabaseConfigured ? [] : samplePreview(),
    comments: [],
    users: [],
    bookmarkIds: [],
    likedIds: [],
    currentUser: null,
    loading: isSupabaseConfigured,
  });
  const [storageError, setStorageError] = useState<string | null>(
    isSupabaseConfigured
      ? null
      : `${supabaseConfigError ?? 'Supabase is not configured.'} Sample poems are shown in read-only preview mode.`,
  );
  const loadVersion = useRef(0);

  const loadRemoteState = useCallback(async (authUser: User | null) => {
    if (!supabase) return false;
    const requestVersion = ++loadVersion.current;

    try {
      const [
        categoriesResult,
        poemsResult,
        statsResult,
        commentsResult,
        profileResult,
        publicProfilesResult,
        likesResult,
        bookmarksResult,
        submissionsResult,
      ] = await Promise.all([
        supabase.from('categories').select('*'),
        supabase.from('poems').select('*').order('created_at', { ascending: false }),
        supabase.from('poem_stats').select('*'),
        supabase.from('comments').select('*').order('created_at', { ascending: true }),
        authUser ? supabase.from('profiles').select('*').eq('id', authUser.id).maybeSingle() : Promise.resolve({ data: null, error: null }),
        supabase.from('public_profiles').select('*').order('created_at', { ascending: true }),
        authUser ? supabase.from('likes').select('poem_id').eq('user_id', authUser.id) : Promise.resolve({ data: [], error: null }),
        authUser ? supabase.from('bookmarks').select('poem_id').eq('user_id', authUser.id) : Promise.resolve({ data: [], error: null }),
        authUser ? supabase.from('community_submissions').select('*') : Promise.resolve({ data: [], error: null }),
      ]);

      const results = [
        categoriesResult,
        poemsResult,
        statsResult,
        commentsResult,
        profileResult,
        publicProfilesResult,
        likesResult,
        bookmarksResult,
        submissionsResult,
      ];
      const failed = results.find((result) => result.error);
      if (failed?.error) throw failed.error;
      if (requestVersion !== loadVersion.current) return false;

      const profiles = profileResult.data ? [profileResult.data] : [];
      const users: AuthUser[] = (publicProfilesResult.data ?? []).map((profile) => ({
        id: profile.id,
        name: profile.display_name,
        email: '',
        isAdmin: false,
        bio: '',
        joinedAt: profile.created_at.slice(0, 10),
        avatarUrl: profile.avatar_url ?? undefined,
      }));

      const categoryNames = new Map(
        (categoriesResult.data ?? []).map((category) => [
          category.slug,
          category.name as Poem['category'],
        ]),
      );
      const likeCounts = new Map(
        (statsResult.data ?? []).map((stat) => [stat.poem_id, Number(stat.like_count ?? 0)]),
      );
      const poems = (poemsResult.data ?? []).map((row) => mapRemotePoem(row, categoryNames, likeCounts));
      const submissionByPoem = new Map((submissionsResult.data ?? []).map((submission) => [submission.poem_id, submission]));
      poems.forEach((poem) => {
        const submission = submissionByPoem.get(poem.id);
        if (submission) {
          poem.contributorEmail = submission.submitter_email ?? undefined;
          poem.consentToPublish = submission.consent_to_publish;
        }
      });
      setState({
        poems,
        comments: (commentsResult.data ?? []).map((row) => ({
          id: row.id,
          poemId: row.poem_id,
          author: row.author_name,
          authorId: row.author_id,
          body: row.body,
          createdAt: row.created_at,
        })),
        users,
        bookmarkIds: (bookmarksResult.data ?? []).map((row) => row.poem_id),
        likedIds: (likesResult.data ?? []).map((row) => row.poem_id),
        currentUser: profiles[0] ? mapProfile(profiles[0]) : null,
        loading: false,
      });
      setStorageError(null);
      return true;
    } catch (error) {
      if (requestVersion !== loadVersion.current) return false;
      console.error('Unable to load Between the Lines data from Supabase.', error);
      setStorageError(`Could not load data from Supabase: ${getErrorMessage(error)}`);
      setState((current) => ({ ...current, loading: false }));
      return false;
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    const sync = async (user: User | null) => {
      if (active) {
        setState((current) => ({
          ...current,
          loading: true,
          currentUser: null,
          poems: current.poems.filter((poem) => poem.status === 'published'),
          users: [],
          bookmarkIds: [],
          likedIds: [],
        }));
      }
      await loadRemoteState(user);
    };

    const { data: listener } = supabase.auth.onAuthStateChange((event: AuthChangeEvent, session) => {
      if (event === 'TOKEN_REFRESHED') return;
      void sync(session?.user ?? null);
    });
    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setStorageError(`Could not restore your Supabase session: ${error.message}`);
        setState((current) => ({ ...current, loading: false }));
        return;
      }
      void sync(data.session?.user ?? null);
    });

    return () => {
      active = false;
      loadVersion.current += 1;
      listener.subscription.unsubscribe();
    };
  }, [loadRemoteState]);

  const runMutation = useCallback(async (label: string, action: () => Promise<unknown>) => {
    if (!supabase) {
      setStorageError('Supabase is not configured. Add the project URL and publishable key to .env.local before making changes.');
      return false;
    }
    try {
      await action();
      const { data } = await supabase.auth.getSession();
      return await loadRemoteState(data.session?.user ?? null);
    } catch (error) {
      console.error(`${label} failed.`, error);
      setStorageError(`${label} failed: ${getErrorMessage(error)}`);
      return false;
    }
  }, [loadRemoteState]);

  const api: StoreApi = useMemo(() => {
    const publishedPoems = state.poems.filter((poem) => poem.status === 'published');
    const reportUnavailable = (): false => {
      setStorageError('Supabase is not configured. Add the project URL and publishable key to .env.local before making changes.');
      return false;
    };
    const poemInput = (input: NewPoemInput) => ({
      author_id: input.authorId ?? '',
      author_name: input.author,
      source: input.authorType,
      category_slug: CATEGORY_SLUGS[input.category],
      title: input.title,
      description: input.description ?? null,
      content: input.content,
      cover_image_url: input.coverImage ?? null,
      status: input.status,
      featured: input.featured ?? false,
      collection: input.collection,
      rejection_note: input.rejectionNote ?? null,
      published_at: input.status === 'published' ? new Date(input.publishedAt).toISOString() : null,
    });

    return {
      ...state,
      storageError,
      publishedPoems,
      ownerPoems: publishedPoems.filter((poem) => poem.authorType === 'owner'),
      communityPoems: publishedPoems.filter((poem) => poem.authorType === 'community'),
      pendingPoems: state.poems.filter((poem) => poem.status === 'pending'),
      getPoem: (id) => state.poems.find((poem) => poem.id === id),
      likeCount: (poem) => poem.baseLikes,
      isLiked: (poemId) => state.likedIds.includes(poemId),
      isBookmarked: (poemId) => state.bookmarkIds.includes(poemId),
      toggleLike: (poemId) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        if (!state.currentUser) {
          setStorageError('Sign in to like poems.');
          return Promise.resolve(false);
        }
        return runMutation('Updating poem like', async () => {
          const query = state.likedIds.includes(poemId)
            ? supabase!.from('likes').delete().eq('user_id', state.currentUser!.id).eq('poem_id', poemId)
            : supabase!.from('likes').insert({ user_id: state.currentUser!.id, poem_id: poemId });
          const { error } = await query;
          if (error) throw error;
        });
      },
      toggleBookmark: (poemId) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        if (!state.currentUser) {
          setStorageError('Sign in to bookmark poems.');
          return Promise.resolve(false);
        }
        return runMutation('Updating bookmark', async () => {
          const query = state.bookmarkIds.includes(poemId)
            ? supabase!.from('bookmarks').delete().eq('user_id', state.currentUser!.id).eq('poem_id', poemId)
            : supabase!.from('bookmarks').upsert(
                { user_id: state.currentUser!.id, poem_id: poemId },
                { onConflict: 'user_id,poem_id', ignoreDuplicates: true },
              );
          const { error } = await query;
          if (error) throw error;
        });
      },
      createPoem: (input) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        if (!state.currentUser) {
          setStorageError('Sign in before saving a poem.');
          return Promise.resolve(false);
        }
        return runMutation('Saving poem', async () => {
          if (input.authorType === 'community' && input.status === 'pending') {
            const { error } = await supabase!.rpc('submit_community_poem', {
              p_title: input.title,
              p_description: input.description ?? null,
              p_content: input.content,
              p_author_name: input.author,
              p_category_slug: CATEGORY_SLUGS[input.category],
              p_cover_image_url: input.coverImage ?? null,
              p_submitter_email: input.contributorEmail ?? null,
              p_consent_to_publish: input.consentToPublish ?? false,
            });
            if (error) throw error;
            return;
          }
          const { error } = await supabase!.from('poems').insert(poemInput(input));
          if (error) throw error;
        });
      },
      updatePoem: (id, patch) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        const currentPoem = state.poems.find((poem) => poem.id === id);
        if (patch.status === 'pending' && currentPoem?.authorType === 'community') {
          if (!state.currentUser) {
            setStorageError('Sign in before resubmitting a community poem.');
            return Promise.resolve(false);
          }
          return runMutation('Submitting community poem for review', async () => {
            const { error } = await supabase!.rpc('save_community_submission', {
              p_poem_id: id,
              p_title: patch.title ?? currentPoem.title,
              p_description: patch.description ?? currentPoem.description ?? null,
              p_content: patch.content ?? currentPoem.content,
              p_author_name: patch.author ?? currentPoem.author,
              p_category_slug: CATEGORY_SLUGS[patch.category ?? currentPoem.category],
              p_cover_image_url: patch.coverImage ?? currentPoem.coverImage ?? null,
              p_submitter_email: patch.contributorEmail ?? currentPoem.contributorEmail ?? null,
              p_consent_to_publish: patch.consentToPublish ?? currentPoem.consentToPublish ?? false,
            });
            if (error) throw error;
          });
        }
        const updates: Record<string, unknown> = {};
        if (patch.title !== undefined) updates.title = patch.title;
        if (patch.description !== undefined) updates.description = patch.description ?? null;
        if (patch.content !== undefined) updates.content = patch.content;
        if (patch.author !== undefined) updates.author_name = patch.author;
        if (patch.category !== undefined) updates.category_slug = CATEGORY_SLUGS[patch.category];
        if (patch.coverImage !== undefined) updates.cover_image_url = patch.coverImage ?? null;
        if (patch.status !== undefined) updates.status = patch.status;
        if (patch.featured !== undefined) updates.featured = patch.featured;
        if (patch.collection !== undefined) updates.collection = patch.collection;
        if (patch.rejectionNote !== undefined) updates.rejection_note = patch.rejectionNote ?? null;
        if (patch.status === 'published') updates.published_at = new Date().toISOString();
        if (patch.status && patch.status !== 'published') updates.published_at = null;
        return runMutation('Updating poem', async () => {
          const { error } = await supabase!.from('poems').update(updates).eq('id', id);
          if (error) throw error;
        });
      },
      deletePoem: (id) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        return runMutation('Deleting poem', async () => {
          const { error } = await supabase!.from('poems').delete().eq('id', id);
          if (error) throw error;
        });
      },
      featurePoem: (id, featured) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        return runMutation('Updating featured poem', async () => {
          const { error } = await supabase!.from('poems').update({ featured }).eq('id', id);
          if (error) throw error;
        });
      },
      setPoemStatus: (id, status, note) => {
        if (!supabase) return Promise.resolve(reportUnavailable());
        if (status !== 'published' && status !== 'rejected' && status !== 'pending') {
          setStorageError('Only approval, rejection, or reconsideration can be applied from the moderation inbox.');
          return Promise.resolve(false);
        }
        const submission = state.poems.find((poem) => poem.id === id);
        if (!submission) {
          setStorageError('This submission is no longer available. Refresh and try again.');
          return Promise.resolve(false);
        }
        return runMutation('Moderating community submission', async () => {
          const { data, error } = await supabase!
            .from('community_submissions')
            .select('id')
            .eq('poem_id', id)
            .maybeSingle();
          if (error) throw error;
          if (!data) throw new Error('Submission record not found.');
          const { error: moderationError } = await supabase!.rpc('moderate_community_submission', {
            p_submission_id: data.id,
            p_status: status === 'published' ? 'approved' : status,
            p_note: note ?? null,
          });
          if (moderationError) throw moderationError;
        });
      },
      signIn: async (email, password) => {
        if (!supabase) return { ok: false, error: 'Supabase is not configured. Add your project URL and publishable key to .env.local.' };
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        return error ? { ok: false, error: error.message } : { ok: true };
      },
      signUp: async (name, email, password) => {
        if (!supabase) return { ok: false, error: 'Supabase is not configured. Add your project URL and publishable key to .env.local.' };
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { display_name: name.trim() } },
        });
        if (error) return { ok: false, error: error.message };
        return { ok: true, needsConfirmation: !data.session };
      },
      signOut: async () => {
        if (!supabase) return;
        const { error } = await supabase.auth.signOut();
        if (error) {
          console.error('Sign out failed.', error);
          setStorageError(`Sign out failed: ${error.message}`);
        }
      },
      requestPasswordReset: async (email) => {
        if (!supabase) return { ok: false, error: 'Supabase is not configured. Add your project URL and publishable key to .env.local.' };
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        return error ? { ok: false, error: error.message } : { ok: true };
      },
      updatePassword: async (password) => {
        if (!supabase) return { ok: false, error: 'Supabase is not configured.' };
        const { error } = await supabase.auth.updateUser({ password });
        return error ? { ok: false, error: error.message } : { ok: true };
      },
      updateProfile: (patch) => {
        if (!supabase || !state.currentUser) return Promise.resolve(reportUnavailable());
        return runMutation('Updating profile', async () => {
          const updates: { display_name?: string; bio?: string; avatar_url?: string | null } = {};
          if (patch.name !== undefined) updates.display_name = patch.name.trim();
          if (patch.bio !== undefined) updates.bio = patch.bio.trim();
          if (patch.avatarUrl !== undefined) updates.avatar_url = patch.avatarUrl ?? null;
          const { error } = await supabase!.from('profiles').update(updates).eq('id', state.currentUser!.id);
          if (error) throw error;
        });
      },
      uploadImage: async (bucket, file) => {
        if (!supabase || !state.currentUser) {
          setStorageError('Sign in before uploading an image.');
          return null;
        }
        try {
          const url = await uploadUserImage(supabase, bucket, state.currentUser.id, file);
          setStorageError(null);
          return url;
        } catch (error) {
          console.error('Image upload failed.', error);
          setStorageError(`Image upload failed: ${getErrorMessage(error)}`);
          return null;
        }
      },
      addComment: (poemId, body) => {
        if (!supabase || !state.currentUser) {
          setStorageError('Sign in to leave a note for the poet.');
          return Promise.resolve(false);
        }
        return runMutation('Adding comment', async () => {
          const { error } = await supabase!.from('comments').insert({
            poem_id: poemId,
            author_id: state.currentUser!.id,
            author_name: state.currentUser!.name,
            body: body.trim(),
          });
          if (error) throw error;
        });
      },
      deleteComment: (commentId) => {
        if (!supabase || !state.currentUser) return Promise.resolve(reportUnavailable());
        return runMutation('Deleting comment', async () => {
          const { error } = await supabase!.from('comments').delete().eq('id', commentId);
          if (error) throw error;
        });
      },
      commentsForPoem: (poemId) => state.comments.filter((comment) => comment.poemId === poemId),
    };
  }, [runMutation, state, storageError]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}

