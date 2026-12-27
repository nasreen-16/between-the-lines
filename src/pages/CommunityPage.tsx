import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PenLine, Search } from 'lucide-react';
import { useStore } from '@/lib/store';
import { CATEGORY_NAMES, type CategoryName } from '@/lib/types';
import { cn } from '@/lib/utils';

type WriterFilter = string | 'all';

function SubmitInvite() {
  const { currentUser } = useStore();
  return (
    <Link
      to={currentUser ? '/write' : '/signup'}
      className="mt-7 inline-flex items-center gap-2 rounded-full bg-charcoal-200 text-ivory-50 px-7 py-3 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors"
    >
      <PenLine className="h-4 w-4" /> Submit your poem
    </Link>
  );
}
import PoemCard from '@/components/PoemCard';
import Reveal from '@/components/Reveal';

export default function CommunityPage() {
  const { communityPoems, users, likeCount } = useStore();
  const [activeWriter, setActiveWriter] = useState<WriterFilter>('all');
  const [query, setQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const activeCategory: CategoryName | 'All' =
    requestedCategory && CATEGORY_NAMES.includes(requestedCategory as CategoryName)
      ? requestedCategory as CategoryName
      : 'All';

  const setCategory = (category: CategoryName | 'All') => {
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'All') nextParams.delete('category');
    else nextParams.set('category', category);
    setSearchParams(nextParams, { replace: true });
  };

  const writers = useMemo(
    () =>
      users
        .filter((u) => !u.isAdmin && communityPoems.some((p) => p.authorId === u.id))
        .map((u) => ({
          ...u,
          poemCount: communityPoems.filter((p) => p.authorId === u.id).length,
          totalLikes: communityPoems
            .filter((p) => p.authorId === u.id)
            .reduce((sum, p) => sum + likeCount(p), 0),
        })),
    [users, communityPoems, likeCount],
  );

  const visible = communityPoems.filter((poem) => {
    const matchesWriter = activeWriter === 'all' || poem.authorId === activeWriter;
    const matchesCategory = activeCategory === 'All' || poem.category === activeCategory;
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      [poem.title, poem.description ?? '', poem.content, poem.author, poem.category]
        .some((value) => value.toLowerCase().includes(normalizedQuery));
    return matchesWriter && matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-8">
      <header className="text-center">
        <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">Reader writing, kept separate</p>
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-semibold text-charcoal-300">Community Poems</h1>
      </header>
      <Reveal className="mt-6 text-center">
        <p className="font-poem italic text-charcoal-50 max-w-xl mx-auto">
          A separate space for poems shared by readers. Each writer keeps their own voice, chosen name, and credit.
        </p>
      </Reveal>

      {/* writers */}
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
        {writers.map((w, i) => (
          <Reveal key={w.id} delay={i * 0.05}>
            <button
              onClick={() => setActiveWriter((a) => (a === w.id ? 'all' : w.id))}
              className={cn(
                'w-full rounded-2xl border p-5 text-center transition-all duration-300',
                activeWriter === w.id
                  ? 'border-mauve-400 bg-blush-100/70 shadow-lift'
                  : 'bg-white border-blush-100 shadow-soft hover:shadow-lift',
              )}
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mauve-300 font-serif text-xl text-white">
                {w.avatarUrl
                  ? <img src={w.avatarUrl} alt="" className="h-full w-full rounded-full object-cover" />
                  : w.name.charAt(0)}
              </span>
              <p className="mt-3 font-sans text-sm font-medium text-charcoal-300">{w.name}</p>
              <p className="mt-1 font-sans text-[11px] text-charcoal-50">
                {w.poemCount} poem{w.poemCount === 1 ? '' : 's'} · {w.totalLikes} loves
              </p>
            </button>
          </Reveal>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-blush-100 bg-white/80 p-6 sm:p-8 shadow-soft">
        <label htmlFor="community-search" className="sr-only">Search community poems</label>
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve-400" />
          <input
            id="community-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search poems, writers, or words…"
            className="w-full rounded-full border border-blush-200 bg-white py-3 pl-11 pr-4 font-sans text-sm text-charcoal-200 placeholder:text-charcoal-50/70 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20"
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter community poems by category">
          {(['All', ...CATEGORY_NAMES] as const).map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                'rounded-full border px-4 py-2 font-sans text-xs transition-colors',
                activeCategory === category
                  ? 'border-charcoal-200 bg-charcoal-200 text-ivory-50'
                  : 'border-blush-200 bg-white text-charcoal-100 hover:border-mauve-300',
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <div className="mt-14">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-300">
            {activeWriter === 'all'
              ? 'Words from the community'
              : `Poems by ${writers.find((w) => w.id === activeWriter)?.name}`}
          </h2>
          {(activeWriter !== 'all' || activeCategory !== 'All' || query) && (
            <button
              onClick={() => {
                setActiveWriter('all');
                setCategory('All');
                setQuery('');
              }}
              className="font-sans text-xs text-mauve-600 underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>
        <p className="mt-2 font-sans text-xs text-charcoal-50">
          {visible.length} poem{visible.length === 1 ? '' : 's'}
        </p>
        {visible.length ? (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((poem, index) => <PoemCard key={poem.id} poem={poem} index={index} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-blush-100 bg-white/70 px-6 py-14 text-center">
            <h3 className="font-serif text-2xl text-charcoal-300">No poems match those filters.</h3>
            <p className="mt-2 font-poem italic text-charcoal-50">Try another search or choose a different category.</p>
          </div>
        )}
      </div>

      {/* invite */}
      <Reveal className="mt-20">
        <div className="rounded-3xl bg-blush-50 border border-blush-200 px-8 py-14 text-center paper-texture">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal-300">
            Share a poem with the community
          </h2>
          <p className="mt-3 font-poem italic text-charcoal-100 max-w-md mx-auto">
            Submissions are kept private until an administrator has reviewed them.
          </p>
          <SubmitInvite />
        </div>
      </Reveal>

    </div>
  );
}
