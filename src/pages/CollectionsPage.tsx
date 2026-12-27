import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '@/lib/sampleData';
import { useStore } from '@/lib/store';
import Reveal, { SectionHeading } from '@/components/Reveal';

export default function CollectionsPage() {
  const { ownerPoems } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-8">
      <SectionHeading
        eyebrow="Curated by the editor"
        title="Collections"
      />
      <Reveal className="mt-6 text-center">
        <p className="font-poem italic text-charcoal-50 max-w-xl mx-auto">
          Poems gathered the way one gathers pressed flowers — slowly, by theme, with intention.
        </p>
      </Reveal>

      <div className="mt-14 space-y-8 pb-8">
        {COLLECTIONS.map((col, i) => {
          const count = ownerPoems.filter((p) => p.collection === col.slug).length;
          return (
            <Reveal key={col.slug} delay={i * 0.08}>
              <Link
                to={`/my-poems?category=${encodeURIComponent(i === 0 ? 'Unspoken Words' : i === 1 ? 'Healing' : 'Life')}`}
                className="group grid md:grid-cols-5 gap-0 overflow-hidden rounded-3xl bg-white shadow-soft hover:shadow-lift transition-shadow duration-500 border border-blush-100/60"
              >
                <div className="md:col-span-2 aspect-[16/10] md:aspect-auto overflow-hidden">
                  <img
                    src={col.coverImage}
                    alt={col.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="md:col-span-3 p-8 sm:p-12 flex flex-col justify-center">
                  <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
                    Collection {String(i + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-300">
                    {col.title}
                  </h2>
                  <p className="mt-3 font-poem italic text-charcoal-100">
                    {col.subtitle}
                  </p>
                  <div className="mt-6 flex items-center gap-3 font-sans text-sm">
                    <span className="text-charcoal-50">{count} poem{count === 1 ? '' : 's'}</span>
                    <span className="inline-flex items-center gap-1 text-mauve-600 group-hover:gap-2 transition-all">
                      Read collection <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
