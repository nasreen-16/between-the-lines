import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useStore } from '@/lib/store';
import PoemCard from '@/components/PoemCard';
import { SectionHeading } from '@/components/Reveal';

export default function LibraryPage() {
  const { currentUser, publishedPoems, bookmarkIds, likedIds } = useStore();

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-40 pb-32 text-center">
        <p className="font-serif text-4xl text-charcoal-300">Your library is a private shelf.</p>
        <p className="mt-4 font-poem italic text-charcoal-50">
          Sign in to keep the poems that stayed with you.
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

  const bookmarked = publishedPoems.filter((p) => bookmarkIds.includes(p.id));
  const liked = publishedPoems.filter((p) => likedIds.includes(p.id));

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-8">
      <SectionHeading eyebrow="Saved for later" title="Your Library" />

      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-charcoal-300 flex items-center gap-2">
          <Bookmark className="h-5 w-5 text-mauve-400" /> Bookmarked poems
        </h2>
        {bookmarked.length === 0 ? (
          <p className="mt-5 rounded-2xl border border-dashed border-blush-200 bg-white/50 p-12 text-center">
            <span className="font-poem italic text-charcoal-50 block">
              No bookmarks yet — go find a poem that feels like home.
            </span>
            <Link
              to="/explore"
              className="mt-4 inline-block font-sans text-sm text-mauve-600 underline underline-offset-4"
            >
              Explore poems
            </Link>
          </p>
        ) : (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarked.map((p, i) => (
              <PoemCard key={p.id} poem={p} index={i} />
            ))}
          </div>
        )}
      </section>

      {liked.length > 0 && (
        <section className="mt-16 pb-8">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-300">
            Poems you loved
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
