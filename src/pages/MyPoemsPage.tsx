import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { useStore } from '@/lib/store';
import { CATEGORY_NAMES, type CategoryName } from '@/lib/types';
import PoemCard from '@/components/PoemCard';
import Reveal, { SectionHeading } from '@/components/Reveal';
import { cn } from '@/lib/utils';

function isCategory(value: string | null): value is CategoryName {
  return value !== null && CATEGORY_NAMES.includes(value as CategoryName);
}

export default function MyPoemsPage() {
  const { ownerPoems } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const requestedCategory = searchParams.get('category');
  const category = isCategory(requestedCategory) ? requestedCategory : 'All';

  const filteredPoems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ownerPoems.filter((poem) => {
      const matchesCategory = category === 'All' || poem.category === category;
      const matchesQuery =
        !normalizedQuery ||
        [poem.title, poem.description ?? '', poem.content, poem.category]
          .some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });
  }, [ownerPoems, category, query]);

  const selectCategory = (nextCategory: 'All' | CategoryName) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextCategory === 'All') nextParams.delete('category');
    else nextParams.set('category', nextCategory);
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-16">
      <Reveal className="text-center">
        <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">Nasreen&apos;s personal collection</p>
        <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-semibold text-charcoal-300">My Poems</h1>
        <p className="mt-5 max-w-2xl mx-auto font-poem text-lg italic leading-relaxed text-charcoal-100">
          These are my own words, gathered in one place. Browse by feeling, or search for a title or line that stays with you.
        </p>
      </Reveal>

      <section className="mt-14 rounded-3xl border border-blush-100 bg-white/80 p-6 sm:p-8 shadow-soft">
        <label htmlFor="my-poems-search" className="sr-only">Search my poems</label>
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve-400" />
          <input
            id="my-poems-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, descriptions, or words…"
            className="w-full rounded-full border border-blush-200 bg-white py-3 pl-11 pr-4 font-sans text-sm text-charcoal-200 placeholder:text-charcoal-50/70 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20"
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter poems by category">
          {(['All', ...CATEGORY_NAMES] as const).map((name) => {
            const active = name === category;
            return (
              <button
                key={name}
                type="button"
                onClick={() => selectCategory(name)}
                aria-pressed={active}
                className={cn(
                  'rounded-full border px-4 py-2 font-sans text-xs transition-colors',
                  active
                    ? 'border-charcoal-200 bg-charcoal-200 text-ivory-50'
                    : 'border-blush-200 bg-white text-charcoal-100 hover:border-mauve-300',
                )}
              >
                {name}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-12 flex items-end justify-between gap-4">
        <SectionHeading
          eyebrow={category === 'All' ? 'Original writing by Nasreen' : category}
          title={category === 'All' ? 'Every poem, in one place' : `Poems about ${category.toLowerCase()}`}
          align="left"
        />
        <p className="shrink-0 font-sans text-xs text-charcoal-50">
          {filteredPoems.length} poem{filteredPoems.length === 1 ? '' : 's'}
        </p>
      </div>

      {filteredPoems.length ? (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPoems.map((poem, index) => <PoemCard key={poem.id} poem={poem} index={index} />)}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-blush-100 bg-white/70 px-6 py-16 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-mauve-300" />
          <h2 className="mt-4 font-serif text-2xl text-charcoal-300">No poems found just yet.</h2>
          <p className="mt-2 font-poem italic text-charcoal-50">
            {query ? 'Try another search, or choose a different category.' : 'There are no poems in this category yet.'}
          </p>
          {(query || category !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                selectCategory('All');
              }}
              className="mt-5 font-sans text-sm text-mauve-600 underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <Reveal className="mt-16 text-center">
        <p className="font-poem italic text-charcoal-50">A poem can make a home out of a feeling.</p>
        <Link to="/about" className="mt-4 inline-flex items-center gap-2 font-sans text-sm text-mauve-600 hover:text-mauve-400">
          Meet the author <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </div>
  );
}
