import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useStore } from '@/lib/store';
import { CATEGORY_NAMES, type CategoryName } from '@/lib/types';
import { cn, sortPoems } from '@/lib/utils';
import PoemCard from '@/components/PoemCard';
import { SectionHeading } from '@/components/Reveal';

const CATEGORIES: (CategoryName | 'All')[] = ['All', ...CATEGORY_NAMES];

type Source = 'all' | 'owner' | 'community';
type Sort = 'newest' | 'popular';

export default function ExplorePage() {
  const { publishedPoems } = useStore();
  const [params, setParams] = useSearchParams();
  const requestedCategory = params.get('category');
  const category: CategoryName | 'All' =
    requestedCategory && CATEGORY_NAMES.includes(requestedCategory as CategoryName)
      ? requestedCategory as CategoryName
      : 'All';
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('newest');
  const [source, setSource] = useState<Source>('all');

  const results = useMemo(() => {
    let list = publishedPoems;
    if (category !== 'All') list = list.filter((p) => p.category === category);
    if (source !== 'all') list = list.filter((p) => p.authorType === source);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q),
      );
    }
    return sortPoems(list, sort);
  }, [publishedPoems, category, query, sort, source]);

  const setCategory = (c: string) => {
    if (c === 'All') params.delete('category');
    else params.set('category', c);
    setParams(params, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-8">
      <SectionHeading eyebrow="Browse the journal" title="Explore Poems" />

      {/* controls */}
      <div className="mt-12 space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-mauve-400" />
            <input
              aria-label="Search poems"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author or a line you remember…"
              className="w-full rounded-full border border-blush-200 bg-white/80 py-3 pl-11 pr-4 font-sans text-sm text-charcoal-200 placeholder:text-charcoal-50/70 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-blush-200 bg-white/80 px-5 py-3 font-sans text-sm text-charcoal-200 focus:outline-none focus:border-mauve-300 cursor-pointer"
            >
              <option value="newest">Newest first</option>
              <option value="popular">Most loved</option>
            </select>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as Source)}
              className="rounded-full border border-blush-200 bg-white/80 px-5 py-3 font-sans text-sm text-charcoal-200 focus:outline-none focus:border-mauve-300 cursor-pointer"
            >
              <option value="all">Everyone</option>
              <option value="owner">Nasreen&apos;s poems</option>
              <option value="community">Community</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-full px-4 py-1.5 font-sans text-xs transition-all duration-300 border',
                category === c
                  ? 'bg-charcoal-200 text-ivory-50 border-charcoal-200'
                  : 'bg-white/70 text-charcoal-100 border-blush-200 hover:border-mauve-300',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* results */}
      <p className="mt-8 font-sans text-xs text-charcoal-50/80">
        {results.length} poem{results.length === 1 ? '' : 's'}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-blush-200 bg-white/50 p-16 text-center">
          <p className="font-serif text-2xl text-charcoal-100 italic">
            No poems here yet — but the silence is listening.
          </p>
          <p className="mt-3 font-sans text-sm text-charcoal-50">
            Try a different feeling, or clear your search.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
          {results.map((p, i) => (
            <PoemCard key={p.id} poem={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
