import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Heart, PenLine } from 'lucide-react';
import { useStore } from '@/lib/store';
import { formatPoemDate } from '@/lib/utils';
import PoemCard from '@/components/PoemCard';

export default function ProfilePage() {
  const { currentUser, poems, publishedPoems, bookmarkIds, likedIds, updateProfile, uploadImage } = useStore();
  const [name, setName] = useState(currentUser?.name ?? '');
  const [bio, setBio] = useState(currentUser?.bio ?? '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-40 pb-32 text-center">
        <p className="font-serif text-4xl text-charcoal-300">This is a private reading room.</p>
        <p className="mt-4 font-poem italic text-charcoal-50">
          Sign in to see your profile, poems and library.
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

  const myPoems = poems.filter((p) => p.authorId === currentUser.id);
  const publishedMine = myPoems.filter((p) => p.status === 'published');
  const pendingMine = myPoems.filter((p) => p.status === 'pending');
  const bookmarked = publishedPoems.filter((p) => bookmarkIds.includes(p.id));
  const liked = publishedPoems.filter((p) => likedIds.includes(p.id));

  const saveProfile = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter a display name.');
      setMessage('');
      return;
    }
    setSaving(true);
    setError('');
    setMessage('');
    const saved = await updateProfile({ name, bio });
    if (saved) setMessage('Your profile has been updated.');
    else setError('Your profile could not be updated. Check the message above and try again.');
    setSaving(false);
  };

  const uploadAvatar = async (file: File | undefined) => {
    if (!file) return;
    const url = await uploadImage('profile-avatars', file);
    if (!url) return;
    const saved = await updateProfile({ avatarUrl: url });
    if (saved) setMessage('Your profile picture has been updated.');
    else setError('The picture uploaded, but your profile could not be updated.');
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-8">
      {/* header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mauve-300 font-serif text-3xl text-white shadow-soft">
          {currentUser.avatarUrl
            ? <img src={currentUser.avatarUrl} alt={`${currentUser.name}'s profile`} className="h-full w-full object-cover" />
            : currentUser.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h1 className="font-serif text-4xl font-semibold text-charcoal-300">{currentUser.name}</h1>
          <p className="mt-1 font-sans text-sm text-charcoal-50">
            Writer since {formatPoemDate(currentUser.joinedAt)}
            {currentUser.isAdmin && ' · Editor of Between the Lines'}
          </p>
          {currentUser.bio && (
            <p className="mt-2 font-poem italic text-charcoal-100 max-w-lg">{currentUser.bio}</p>
          )}
        </div>
        <Link
          to="/write"
          className="inline-flex items-center gap-2 rounded-full bg-charcoal-200 text-ivory-50 px-6 py-3 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors"
        >
          <PenLine className="h-4 w-4" /> New poem
        </Link>
      </div>

      <form onSubmit={saveProfile} className="mt-8 rounded-2xl border border-blush-100 bg-white/80 p-6 shadow-soft">
        <h2 className="font-serif text-2xl text-charcoal-300">Edit your profile</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="font-sans text-xs font-medium text-charcoal-100">
            Display name
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} required className="mt-2 w-full rounded-xl border border-blush-200 bg-white px-4 py-3 font-sans text-sm text-charcoal-200 focus:outline-none focus:border-mauve-300" />
          </label>
          <label className="font-sans text-xs font-medium text-charcoal-100">
            About you
            <textarea value={bio} onChange={(event) => setBio(event.target.value)} maxLength={500} rows={3} className="mt-2 w-full rounded-xl border border-blush-200 bg-white px-4 py-3 font-sans text-sm text-charcoal-200 focus:outline-none focus:border-mauve-300" />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={saving} className="rounded-full bg-charcoal-200 px-6 py-2.5 font-sans text-sm text-ivory-50 hover:bg-charcoal-300 disabled:opacity-60">
            {saving ? 'Saving…' : 'Save profile'}
          </button>
          <label className="cursor-pointer rounded-full border border-blush-200 bg-white px-5 py-2.5 font-sans text-sm text-charcoal-100 hover:border-mauve-300">
            Change picture
            <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => void uploadAvatar(event.target.files?.[0])} />
          </label>
        </div>
        {error && <p role="alert" className="mt-4 font-sans text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="mt-4 font-sans text-sm text-green-700">{message}</p>}
      </form>

      {/* stats */}
      <div className="mt-10 grid grid-cols-3 gap-4">
        {[
          { label: 'Published', value: publishedMine.length },
          { label: 'Awaiting review', value: pendingMine.length },
          { label: 'Bookmarked', value: bookmarked.length },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-white border border-blush-100/70 p-5 text-center shadow-soft"
          >
            <p className="font-serif text-3xl text-charcoal-300">{s.value}</p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* submission status */}
      {myPoems.length > 0 && (
        <section className="mt-14">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-300">Your submissions</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-blush-100 bg-white shadow-soft">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-blush-100 bg-ivory-50/60">
                  <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium">Title</th>
                  <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium hidden sm:table-cell">Date</th>
                  <th className="px-5 py-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {myPoems.map((p) => (
                  <tr key={p.id} className="border-b border-blush-100/60 last:border-0">
                    <td className="px-5 py-4">
                      {p.status === 'published' ? (
                        <Link to={`/poem/${p.id}`} className="font-serif text-lg text-charcoal-300 hover:text-mauve-600">
                          {p.title}
                        </Link>
                      ) : (
                        <span className="font-serif text-lg text-charcoal-100">{p.title}</span>
                      )}
                      {p.status === 'rejected' && p.rejectionNote && (
                        <p className="mt-1 font-sans text-xs text-charcoal-50">{p.rejectionNote}</p>
                      )}
                    </td>
                    <td className="px-5 py-4 font-sans text-xs text-charcoal-50 hidden sm:table-cell">
                      {formatPoemDate(p.publishedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          'inline-block rounded-full px-3 py-1 font-sans text-[11px] ' +
                          (p.status === 'published'
                            ? 'bg-green-50 text-green-700'
                            : p.status === 'pending'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-red-50 text-red-600')
                        }
                      >
                        {p.status === 'published'
                          ? 'Published'
                          : p.status === 'pending'
                            ? 'Awaiting review'
                            : 'Not accepted'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* bookmarks */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-semibold text-charcoal-300 flex items-center gap-2">
          <Bookmark className="h-5 w-5 text-mauve-400" /> Your library
        </h2>
        {bookmarked.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-blush-200 bg-white/50 p-10 text-center font-poem italic text-charcoal-50">
            Nothing saved yet. When a poem stays with you, press the bookmark — it will wait here.
          </p>
        ) : (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarked.map((p, i) => (
              <PoemCard key={p.id} poem={p} layout="minimal" index={i} />
            ))}
          </div>
        )}
      </section>

      {/* liked */}
      {liked.length > 0 && (
        <section className="mt-16 pb-8">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-300 flex items-center gap-2">
            <Heart className="h-5 w-5 text-mauve-400" /> Poems you loved
          </h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {liked.map((p, i) => (
              <PoemCard key={p.id} poem={p} layout="minimal" index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
