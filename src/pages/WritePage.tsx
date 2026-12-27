import { useState, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Cloud, Info, PenLine, Send, Upload, X } from 'lucide-react';
import { useStore } from '@/lib/store';
import { CATEGORY_NAMES, type CategoryName, type Poem } from '@/lib/types';
import { cn } from '@/lib/utils';

const inputCls =
  'w-full rounded-xl border border-blush-200 bg-white/80 px-4 py-3 font-sans text-sm text-charcoal-200 placeholder:text-charcoal-50/60 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition';

const maxCoverSize = 512 * 1024;

export default function WritePage() {
  const { currentUser, createPoem, poems, updatePoem, deletePoem, uploadImage } = useStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<CategoryName>('Love');
  const [authorName, setAuthorName] = useState(currentUser?.name ?? '');
  const [authorEmail, setAuthorEmail] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [savedId, setSavedId] = useState<string | null>(null);

  const myDrafts = currentUser
    ? poems.filter(
        (poem) =>
          poem.authorId === currentUser.id &&
          (poem.status === 'draft' || poem.status === 'pending' || poem.status === 'rejected'),
      )
    : [];

  const reset = () => {
    setTitle('');
    setDescription('');
    setContent('');
    setCategory('Love');
    setAuthorName(currentUser?.name ?? '');
    setAuthorEmail('');
    setCoverImage('');
    setConsent(false);
    setSavedId(null);
  };

  const save = (status: Poem['status']) => async (event: SyntheticEvent) => {
    event.preventDefault();
    if (!currentUser) return;
    if (!title.trim() || !content.trim()) {
      setError('Your poem needs a title and at least a few lines.');
      setSuccess('');
      return;
    }
    if (title.trim().length > 120 || description.trim().length > 300) {
      setError('Keep the title under 120 characters and the description under 300.');
      setSuccess('');
      return;
    }
    if (!currentUser.isAdmin && !authorName.trim()) {
      setError('Please add the name you would like shown with your poem.');
      setSuccess('');
      return;
    }
    if (status === 'pending' && !consent) {
      setError('Please confirm that this is your original work and approve publication with your chosen name.');
      setSuccess('');
      return;
    }
    if (coverImage && !coverImage.startsWith('data:image/')) {
      try {
        const url = new URL(coverImage);
        if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Unsupported image URL protocol');
      } catch {
        setError('Enter a valid http(s) image URL or choose an image file.');
        setSuccess('');
        return;
      }
    }

    setError('');
    const poemData = {
      title: title.trim(),
      description: description.trim() || undefined,
      content,
      author: currentUser.isAdmin ? currentUser.name : authorName.trim(),
      authorId: currentUser.id,
      authorType: currentUser.isAdmin ? 'owner' as const : 'community' as const,
      category,
      publishedAt: new Date().toISOString().slice(0, 10),
      coverImage: coverImage || undefined,
      contributorEmail: currentUser.isAdmin ? undefined : authorEmail.trim() || undefined,
      consentToPublish: status === 'pending' ? consent : undefined,
      collection: null,
      status,
    };

    const saved = savedId
      ? await updatePoem(savedId, poemData)
      : await createPoem(poemData);
    if (!saved) {
      setError('Your poem could not be saved. Check the message above and try again.');
      setSuccess('');
      return;
    }

    setSuccess(
      status === 'pending'
        ? 'Your poem has been submitted and is awaiting review. It will appear in Community Poems only after approval.'
        : status === 'draft'
          ? 'Your draft has been saved to your account.'
          : 'Your poem has been published to your personal collection.',
    );
    reset();
  };

  const chooseCover = async (file: File | undefined) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('Choose a PNG, JPEG, or WebP image.');
      return;
    }
    if (file.size > maxCoverSize) {
      setError('The cover image must be 512 KB or smaller.');
      return;
    }
    setError('');
    const url = await uploadImage('poem-covers', file);
    if (url) setCoverImage(url);
  };

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">Writing invitation</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold text-charcoal-300 leading-tight">
              Have a poem you&apos;d like to share?
            </h1>
            <p className="mt-5 font-poem italic text-lg text-charcoal-100 max-w-md">
              Community poems are reviewed before they are published and always remain separate from Nasreen&apos;s personal collection.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/login" className="rounded-full bg-charcoal-200 text-ivory-50 px-7 py-3 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors">
                Sign in
              </Link>
              <Link to="/signup" className="rounded-full border border-charcoal-200/40 px-7 py-3 font-sans text-sm hover:bg-white/70 transition-colors">
                Create an account
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-white/80 border border-blush-100 p-10 shadow-soft">
            <ol className="space-y-6">
              {[
                ['Write your poem', 'Line breaks and stanza spacing are kept as you write them.'],
                ['Choose a category', 'Readers can browse by the feeling or theme.'],
                ['Confirm your rights', 'You keep ownership; publication permission is requested before review.'],
                ['Wait for review', 'A poem appears in the community only after it is approved.'],
              ].map(([heading, detail], index) => (
                <li key={heading} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush-100 font-serif text-mauve-600">{index + 1}</span>
                  <div>
                    <p className="font-sans text-sm font-medium text-charcoal-300">{heading}</p>
                    <p className="mt-1 font-sans text-xs text-charcoal-50">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-32 pb-16">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-mauve-500">
          <PenLine className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-serif text-4xl font-semibold text-charcoal-300">
            {currentUser.isAdmin ? 'Write as the author' : 'Share your poem'}
          </h1>
          <p className="font-poem italic text-charcoal-50">
            {currentUser.isAdmin
              ? 'Your writing is published to your personal collection.'
              : 'Community submissions are reviewed before publication.'}
          </p>
        </div>
      </div>

      {!currentUser.isAdmin && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-blush-50 border border-blush-200 p-4">
          <Info className="mt-0.5 h-4 w-4 text-mauve-500 shrink-0" />
          <p className="font-sans text-xs leading-relaxed text-charcoal-100">
            Community submissions are stored securely and reviewed before they appear publicly. Only an administrator can approve or reject them.
          </p>
        </div>
      )}

      {success && (
        <p role="status" className="mt-6 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 font-sans text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> {success}
        </p>
      )}

      <form
        onSubmit={save(currentUser.isAdmin ? 'published' : 'pending')}
        className="mt-8 space-y-6"
      >
        <div>
          <label htmlFor="title" className="font-sans text-xs font-medium text-charcoal-100">Title</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={120}
            required
            placeholder="Give your poem a name…"
            className={`mt-1.5 font-serif text-xl ${inputCls}`}
          />
        </div>

        {!currentUser.isAdmin && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="author-name" className="font-sans text-xs font-medium text-charcoal-100">Author name or pen name</label>
              <input id="author-name" value={authorName} onChange={(event) => setAuthorName(event.target.value)} required maxLength={80} className={`mt-1.5 ${inputCls}`} />
            </div>
            <div>
              <label htmlFor="author-email" className="font-sans text-xs font-medium text-charcoal-100">Email (optional, private)</label>
              <input id="author-email" type="email" value={authorEmail} onChange={(event) => setAuthorEmail(event.target.value)} autoComplete="email" className={`mt-1.5 ${inputCls}`} />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="description" className="font-sans text-xs font-medium text-charcoal-100">Short description (optional)</label>
          <input
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={300}
            placeholder="A line about what inspired it…"
            className={`mt-1.5 ${inputCls}`}
          />
          <p className="mt-1 text-right font-sans text-[11px] text-charcoal-50">{description.length}/300</p>
        </div>

        <div>
          <label htmlFor="content" className="font-sans text-xs font-medium text-charcoal-100">Your poem</label>
          <textarea
            id="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={16}
            required
            maxLength={12000}
            placeholder={'Line by line,\nwith the breaks exactly where you breathe…'}
            className="mt-1.5 w-full rounded-2xl border border-blush-200 bg-white/80 px-6 py-5 font-poem text-lg leading-relaxed text-charcoal-200 placeholder:text-charcoal-50/60 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition"
          />
          <p className="mt-1.5 font-sans text-[11px] text-charcoal-50/70">
            {content.split('\n').filter(Boolean).length} lines · {content.length}/12,000 characters
          </p>
        </div>

        <fieldset>
          <legend className="font-sans text-xs font-medium text-charcoal-100">Category</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORY_NAMES.map((name) => (
              <button
                type="button"
                key={name}
                onClick={() => setCategory(name)}
                aria-pressed={category === name}
                className={cn(
                  'rounded-full px-4 py-1.5 font-sans text-xs border transition-all duration-300',
                  category === name
                    ? 'bg-charcoal-200 text-ivory-50 border-charcoal-200'
                    : 'bg-white/70 text-charcoal-100 border-blush-200 hover:border-mauve-300',
                )}
              >
                {name}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="cover-url" className="font-sans text-xs font-medium text-charcoal-100">Cover image (optional)</label>
          <input
            id="cover-url"
            type="text"
            inputMode="url"
            value={coverImage.startsWith('data:image/') ? '' : coverImage}
            onChange={(event) => setCoverImage(event.target.value)}
            placeholder="Paste an https:// image URL"
            className={`mt-1.5 ${inputCls}`}
          />
          <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-blush-200 bg-white px-4 py-2 font-sans text-xs text-charcoal-100 hover:border-mauve-300">
            <Upload className="h-4 w-4" /> Upload an image (512 KB max)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              onChange={(event) => chooseCover(event.target.files?.[0])}
            />
          </label>
          {coverImage && (
            <div className="mt-4 flex items-start gap-3">
              <img src={coverImage} alt="Cover preview" className="h-24 w-36 rounded-xl object-cover" />
              <button type="button" onClick={() => setCoverImage('')} className="inline-flex items-center gap-1 font-sans text-xs text-red-600">
                <X className="h-3.5 w-3.5" /> Remove image
              </button>
            </div>
          )}
        </div>

        {!currentUser.isAdmin && (
          <label className="flex items-start gap-3 rounded-2xl border border-blush-200 bg-white/70 p-4">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 h-4 w-4 accent-mauve-500"
            />
            <span className="font-sans text-xs leading-relaxed text-charcoal-100">
              I confirm this is my original work, and I give Between the Lines permission to publish it in Community Poems with my chosen name if approved. I retain ownership of my poem.
            </span>
          </label>
        )}

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-sans text-xs text-red-700">{error}</p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal-200 text-ivory-50 px-7 py-3 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors"
          >
            <Send className="h-4 w-4" /> {currentUser.isAdmin ? 'Publish to My Poems' : 'Submit for Review'}
          </button>
          <button
            type="button"
            onClick={save('draft')}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal-200/40 px-7 py-3 font-sans text-sm hover:bg-white/70 transition-colors"
          >
            <Cloud className="h-4 w-4" /> Save as draft
          </button>
        </div>
      </form>

      {myDrafts.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-300">Your drafts &amp; submissions</h2>
          <div className="mt-5 space-y-3">
            {myDrafts.map((poem) => (
              <div key={poem.id} className="flex items-center justify-between gap-4 rounded-2xl bg-white border border-blush-100/70 px-5 py-4 shadow-soft">
                <div className="min-w-0">
                  <p className="font-serif text-lg text-charcoal-300 truncate">{poem.title}</p>
                  <p className="font-sans text-[11px] text-charcoal-50">
                    {poem.status === 'pending' ? 'Awaiting review' : poem.status === 'draft' ? 'Draft' : 'Needs revision'} · {poem.category}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setSavedId(poem.id);
                      setTitle(poem.title);
                      setDescription(poem.description ?? '');
                      setContent(poem.content);
                      setCategory(poem.category);
                      setAuthorName(poem.author);
                      setAuthorEmail(poem.contributorEmail ?? '');
                      setCoverImage(poem.coverImage ?? '');
                      setConsent(poem.consentToPublish ?? false);
                      setSuccess('');
                      setError('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="rounded-full border border-blush-200 px-4 py-1.5 font-sans text-xs hover:border-mauve-300 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deletePoem(poem.id);
                      if (savedId === poem.id) reset();
                    }}
                    className="rounded-full border border-red-100 px-4 py-1.5 font-sans text-xs text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          {savedId && (
            <p className="mt-4 inline-flex items-center gap-2 font-sans text-xs text-green-700">
              <CheckCircle2 className="h-4 w-4" /> Editing “{title}” — save when ready.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
