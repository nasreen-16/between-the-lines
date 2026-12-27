import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Check, CheckCircle2, Clock, Eye, Inbox, Star, Trash2, Upload, Users, X, XCircle,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { CATEGORY_NAMES, type CategoryName, type Poem } from '@/lib/types';
import { cn, formatPoemDate } from '@/lib/utils';
import { SectionHeading } from '@/components/Reveal';

type Tab = 'submissions' | 'poems' | 'new';
const maxCoverSize = 512 * 1024;

export default function DashboardPage() {
  const {
    currentUser, poems, ownerPoems, users, pendingPoems, publishedPoems,
    setPoemStatus, deletePoem, featurePoem, createPoem, updatePoem, likeCount, uploadImage,
  } = useStore();

  const [tab, setTab] = useState<Tab>('submissions');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [category, setCategory] = useState<CategoryName>('Love');
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  if (!currentUser?.isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-40 pb-32 text-center">
        <p className="font-serif text-4xl text-charcoal-300">A room for the editor only.</p>
        <p className="mt-4 font-poem italic text-charcoal-50">
          Sign in with an administrator account to manage the magazine.
        </p>
        <Link
          to="/login"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal-200 text-ivory-50 px-7 py-3 font-sans text-sm"
        >
          Sign in
        </Link>
      </div>
    );
  }

  const rejectedCount = poems.filter((p) => p.status === 'rejected').length;

  const stats = [
    { label: 'My poems', value: ownerPoems.length, icon: BookOpen },
    { label: 'Published', value: publishedPoems.length, icon: CheckCircle2 },
    { label: 'Pending submissions', value: pendingPoems.length, icon: Clock },
    { label: 'Registered users', value: users.length, icon: Users },
  ];

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setContent('');
    setCoverImage('');
    setCategory('Love');
    setEditingId(null);
    setError('');
  };

  const savePoem = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('A poem needs a title and words.');
      return;
    }
    if (title.trim().length > 120 || description.trim().length > 300) {
      setError('Keep the title under 120 characters and the description under 300.');
      return;
    }
    if (coverImage && !coverImage.startsWith('data:image/')) {
      try {
        const url = new URL(coverImage);
        if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Unsupported image URL protocol');
      } catch {
        setError('Enter a valid http(s) image URL or choose an image file.');
        return;
      }
    }
    setError('');
    if (editingId) {
      const saved = await updatePoem(editingId, {
        title: title.trim(),
        description: description.trim() || undefined,
        content,
        coverImage: coverImage || undefined,
        category,
      });
      if (saved) resetForm();
    } else {
      const saved = await createPoem({
        title: title.trim(),
        description: description.trim() || undefined,
        content,
        author: currentUser.name,
        authorId: currentUser.id,
        authorType: 'owner',
        category,
        publishedAt: new Date().toISOString().slice(0, 10),
        coverImage: coverImage || undefined,
        collection: null,
        status: 'published',
      });
      if (saved) resetForm();
    }
  };

  const startEdit = (p: Poem) => {
    setEditingId(p.id);
    setTitle(p.title);
    setDescription(p.description ?? '');
    setContent(p.content);
    setCoverImage(p.coverImage ?? '');
    setCategory(p.category);
    setTab('new');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabBtn = (t: Tab, label: string, count?: number) => (
    <button
      onClick={() => setTab(t)}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-5 py-2 font-sans text-sm transition-colors duration-300',
        tab === t ? 'bg-charcoal-200 text-ivory-50' : 'text-charcoal-100 hover:bg-white/70',
      )}
    >
      {label}
      {count !== undefined && count > 0 && (
        <span
          className={cn(
            'rounded-full px-1.5 py-0.5 text-[10px]',
            tab === t ? 'bg-ivory-50/20' : 'bg-blush-200 text-charcoal-300',
          )}
        >
          {count}
        </span>
      )}
    </button>
  );

  const inputCls =
    'w-full rounded-xl border border-blush-200 bg-white/80 px-4 py-3 font-sans text-sm text-charcoal-200 placeholder:text-charcoal-50/60 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition';

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-8">
      <SectionHeading eyebrow="Editor's desk" title="Dashboard" align="left" />

      {/* stats */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white border border-blush-100/70 p-6 shadow-soft">
            <s.icon className="h-5 w-5 text-mauve-400" />
            <p className="mt-3 font-serif text-3xl text-charcoal-300">{s.value}</p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* tabs */}
      <div className="mt-10 flex flex-wrap gap-2 rounded-full bg-white/60 border border-blush-100 p-1.5 w-fit">
        {tabBtn('submissions', 'Submissions', pendingPoems.length)}
        {tabBtn('poems', 'Manage poems')}
        {tabBtn('new', editingId ? 'Edit poem' : 'New poem')}
      </div>

      {/* ---- submissions ---- */}
      {tab === 'submissions' && (
        <section className="mt-8 space-y-4">
          {pendingPoems.length === 0 && (
            <p className="rounded-2xl border border-dashed border-blush-200 bg-white/50 p-12 text-center font-poem italic text-charcoal-50">
              The inbox is empty. All poems have been read.
            </p>
          )}
          {pendingPoems.map((p) => (
            <div key={p.id} className="rounded-2xl bg-white border border-blush-100/70 p-6 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
                    {p.category} · submitted {formatPoemDate(p.publishedAt)}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-charcoal-300">{p.title}</h3>
                  <p className="font-sans text-xs text-charcoal-50">by {p.author}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => setPoemStatus(p.id, 'published')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-green-600/90 px-4 py-2 font-sans text-xs font-medium text-white hover:bg-green-700 transition-colors"
                  >
                    <Check className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => setPoemStatus(p.id, 'rejected', 'Thank you for sharing — this one is not quite right for us.')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-4 py-2 font-sans text-xs font-medium text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" /> Decline
                  </button>
                </div>
              </div>
              <pre className="mt-4 whitespace-pre-wrap font-poem text-sm leading-relaxed text-charcoal-100 bg-ivory-50/60 rounded-xl p-5">
                {p.content}
              </pre>
            </div>
          ))}

          {rejectedCount > 0 && (
            <div className="rounded-2xl border border-blush-100 bg-white/60 p-5">
              <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
                Recently declined
              </p>
              <div className="mt-3 space-y-2">
                {poems
                  .filter((p) => p.status === 'rejected')
                  .map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-4">
                      <p className="font-sans text-sm text-charcoal-100">
                        {p.title} <span className="text-charcoal-50/70">· by {p.author}</span>
                      </p>
                      <button
                        onClick={() => setPoemStatus(p.id, 'pending')}
                        className="font-sans text-[11px] text-mauve-600 underline underline-offset-4"
                      >
                        Reconsider
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ---- manage poems ---- */}
      {tab === 'poems' && (
        <section className="mt-8 overflow-hidden rounded-2xl border border-blush-100 bg-white shadow-soft">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-blush-100 bg-ivory-50/60">
                <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium">Poem</th>
                <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium hidden md:table-cell">Source</th>
                <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium">Status</th>
                <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {poems.map((p) => (
                <tr key={p.id} className="border-b border-blush-100/60 last:border-0 align-middle">
                  <td className="px-5 py-4">
                    <p className="font-serif text-lg text-charcoal-300">{p.title}</p>
                    <p className="font-sans text-[11px] text-charcoal-50">
                      {p.category} · {likeCount(p)} loves
                    </p>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 font-sans text-[11px]',
                        p.authorType === 'owner' ? 'bg-mauve-100 text-mauve-600' : 'bg-blush-100 text-mauve-600',
                      )}
                    >
                      {p.authorType === 'owner' ? 'Editor' : 'Community'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 font-sans text-[11px]',
                        p.status === 'published' && 'bg-green-50 text-green-700',
                        p.status === 'pending' && 'bg-amber-50 text-amber-700',
                        p.status === 'draft' && 'bg-blush-100 text-charcoal-100',
                        p.status === 'rejected' && 'bg-red-50 text-red-600',
                      )}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      {p.authorType === 'owner' && (
                        <button
                          onClick={() => featurePoem(p.id, !p.featured)}
                          title={p.featured ? 'Unfeature' : 'Feature on homepage'}
                          className={cn(
                            'rounded-full p-2 transition-colors',
                            p.featured
                              ? 'bg-blush-200 text-mauve-600'
                              : 'text-charcoal-50 hover:bg-ivory-200',
                          )}
                        >
                          <Star className={cn('h-4 w-4', p.featured && 'fill-mauve-500')} />
                        </button>
                      )}
                      {p.status === 'published' && (
                        <Link
                          to={`/poem/${p.id}`}
                          title="View"
                          className="rounded-full p-2 text-charcoal-50 hover:bg-ivory-200 transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      )}
                      <button
                        onClick={() => startEdit(p)}
                        title="Edit"
                        className="rounded-full p-2 text-charcoal-50 hover:bg-ivory-200 transition-colors font-sans text-[11px]"
                      >
                        Edit
                      </button>
                      {p.status === 'published' ? (
                        <button
                          onClick={() => {
                            if (p.authorType === 'community') void setPoemStatus(p.id, 'pending');
                            else void updatePoem(p.id, { status: 'draft' });
                          }}
                          title="Unpublish poem"
                          className="rounded-full px-2 py-2 font-sans text-[11px] text-charcoal-50 hover:bg-ivory-200 transition-colors"
                        >
                          Unpublish
                        </button>
                      ) : p.authorType === 'owner' && p.status === 'draft' ? (
                        <button
                          onClick={() => void updatePoem(p.id, { status: 'published' })}
                          title="Publish poem"
                          className="rounded-full px-2 py-2 font-sans text-[11px] text-green-700 hover:bg-green-50 transition-colors"
                        >
                          Publish
                        </button>
                      ) : null}
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete “${p.title}”? This cannot be undone.`)) {
                            deletePoem(p.id);
                          }
                        }}
                        title="Delete"
                        className="rounded-full p-2 text-red-400 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* ---- new / edit poem ---- */}
      {tab === 'new' && (
        <section className="mt-8">
          <form onSubmit={savePoem} className="rounded-3xl bg-white border border-blush-100/70 p-8 shadow-soft space-y-5 max-w-2xl">
            <div className="flex items-center gap-2">
              <Inbox className="h-4 w-4 text-mauve-400" />
              <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
                {editingId ? 'Editing existing poem' : 'New poem — publishes immediately'}
              </p>
            </div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              placeholder="Poem title"
              className={cn(inputCls, 'font-serif text-xl')}
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={300}
              placeholder="Short description (optional)"
              className={inputCls}
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={14}
              maxLength={12000}
              placeholder={'The poem,\nline by line…'}
              className="w-full rounded-2xl border border-blush-200 bg-ivory-50/60 px-6 py-5 font-poem text-lg leading-relaxed text-charcoal-200 placeholder:text-charcoal-50/60 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition"
            />
            <div>
              <label htmlFor="admin-cover-url" className="font-sans text-xs font-medium text-charcoal-100">Cover image (optional)</label>
              <input
                id="admin-cover-url"
                value={coverImage.startsWith('data:image/') ? '' : coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="Paste an https:// image URL"
                className={`mt-1.5 ${inputCls}`}
              />
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-blush-200 bg-white px-4 py-2 font-sans text-xs text-charcoal-100 hover:border-mauve-300">
                <Upload className="h-4 w-4" /> Upload an image (512 KB max)
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  onChange={async (event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
                      setError('Choose a PNG, JPEG, or WebP image.');
                      return;
                    }
                    if (file.size > maxCoverSize) {
                      setError('The cover image must be 512 KB or smaller.');
                      return;
                    }
                    const url = await uploadImage('poem-covers', file);
                    if (url) {
                      setError('');
                      setCoverImage(url);
                    }
                  }}
                />
              </label>
              {coverImage && (
                <div className="mt-3 flex items-start gap-3">
                  <img src={coverImage} alt="Cover preview" className="h-20 w-32 rounded-lg object-cover" />
                  <button type="button" onClick={() => setCoverImage('')} className="font-sans text-xs text-red-600">Remove image</button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_NAMES.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setCategory(c)}
                  className={cn(
                    'rounded-full px-4 py-1.5 font-sans text-xs border transition-all duration-300',
                    category === c
                      ? 'bg-charcoal-200 text-ivory-50 border-charcoal-200'
                      : 'bg-white/70 text-charcoal-100 border-blush-200 hover:border-mauve-300',
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-sans text-xs text-red-700">
                {error}
              </p>
            )}
            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-full bg-charcoal-200 text-ivory-50 px-7 py-3 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors"
              >
                {editingId ? 'Save changes' : 'Publish poem'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-full border border-charcoal-200/40 px-7 py-3 font-sans text-sm hover:bg-ivory-100 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {editingId && tab === 'new' && (
            <p className="mt-3 font-sans text-xs text-charcoal-50">
              <XCircle className="mr-1 inline h-3.5 w-3.5" />
              You are editing “{title}”. Changes appear on the site immediately after saving.
            </p>
          )}
        </section>
      )}

      {/* categories note */}
      <section className="mt-16 pb-8">
        <h2 className="font-serif text-2xl font-semibold text-charcoal-300">Categories in use</h2>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORY_NAMES.map((c) => {
            const n = poems.filter((p) => p.category === c).length;
            return (
              <div key={c} className="rounded-2xl bg-white/70 border border-blush-100/70 px-5 py-4">
                <p className="font-sans text-sm text-charcoal-300">{c}</p>
                <p className="font-sans text-[11px] text-charcoal-50">{n} poem{n === 1 ? '' : 's'}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
