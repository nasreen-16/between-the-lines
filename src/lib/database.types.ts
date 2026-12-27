export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      categories: Table<
        { slug: string; name: string; description: string; created_at: string },
        { slug: string; name: string; description?: string }
      >;
      profiles: Table<
        { id: string; display_name: string; bio: string; avatar_url: string | null; role: 'member' | 'admin'; created_at: string; updated_at: string },
        { id: string; display_name: string; bio?: string; avatar_url?: string | null; role?: 'member' | 'admin' }
      >;
      poems: Table<
        { id: string; author_id: string; author_name: string; source: 'owner' | 'community'; category_slug: string; title: string; description: string | null; content: string; cover_image_url: string | null; status: 'draft' | 'pending' | 'published' | 'rejected'; featured: boolean; collection: string | null; rejection_note: string | null; published_at: string | null; created_at: string; updated_at: string },
        { id?: string; author_id: string; author_name: string; source: 'owner' | 'community'; category_slug: string; title: string; description?: string | null; content: string; cover_image_url?: string | null; status?: 'draft' | 'pending' | 'published' | 'rejected'; featured?: boolean; collection?: string | null; rejection_note?: string | null; published_at?: string | null }
      >;
      community_submissions: Table<
        { id: string; poem_id: string; submitter_id: string; submitter_email: string | null; consent_to_publish: boolean; status: 'pending' | 'approved' | 'rejected'; moderator_id: string | null; moderation_note: string | null; created_at: string; reviewed_at: string | null },
        { id?: string; poem_id: string; submitter_id: string; submitter_email?: string | null; consent_to_publish: true; status?: 'pending' | 'approved' | 'rejected'; moderator_id?: string | null; moderation_note?: string | null; reviewed_at?: string | null }
      >;
      likes: Table<{ user_id: string; poem_id: string; created_at: string }, { user_id: string; poem_id: string }>;
      bookmarks: Table<{ user_id: string; poem_id: string; created_at: string }, { user_id: string; poem_id: string }>;
      comments: Table<{ id: string; poem_id: string; author_id: string; author_name: string; body: string; created_at: string }, { id?: string; poem_id: string; author_id: string; author_name: string; body: string }>;
    };
    Views: {
      poem_stats: { Row: { poem_id: string; like_count: number }; Relationships: [] };
      public_profiles: { Row: { id: string; display_name: string; avatar_url: string | null; created_at: string }; Relationships: [] };
    };
    Functions: {
      is_admin: { Args: Record<string, never>; Returns: boolean };
      submit_community_poem: { Args: { p_title: string; p_description: string | null; p_content: string; p_author_name: string; p_category_slug: string; p_cover_image_url: string | null; p_submitter_email: string | null; p_consent_to_publish: boolean }; Returns: string };
      save_community_submission: { Args: { p_poem_id: string; p_title: string; p_description: string | null; p_content: string; p_author_name: string; p_category_slug: string; p_cover_image_url: string | null; p_submitter_email: string | null; p_consent_to_publish: boolean }; Returns: undefined };
      moderate_community_submission: { Args: { p_submission_id: string; p_status: string; p_note?: string | null }; Returns: undefined };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
