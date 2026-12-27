import { Link } from 'react-router-dom';
import { ArrowRight, Feather } from 'lucide-react';
import { useStore } from '@/lib/store';
import PoemCard from '@/components/PoemCard';
import Reveal, { SectionHeading } from '@/components/Reveal';

export default function AboutPage() {
  const { ownerPoems } = useStore();
  const selectedPoems = ownerPoems.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-16">
      <section className="grid md:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 items-center">
        <Reveal className="mx-auto w-full max-w-sm">
          <div className="relative overflow-hidden rounded-[2rem] border border-blush-200 bg-gradient-to-br from-blush-100 via-ivory-50 to-mauve-100 aspect-[4/5] shadow-soft">
            <div className="absolute inset-6 rounded-[1.5rem] border border-white/60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-8xl text-mauve-500/80" aria-hidden="true">N</span>
              <span className="mt-2 font-sans text-[10px] uppercase tracking-widest2 text-mauve-600">Nasreen&apos;s journal</span>
            </div>
            <Feather className="absolute bottom-10 right-10 h-7 w-7 text-mauve-400/70" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">About the author</p>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-semibold leading-tight text-charcoal-300">
            Hello, I&apos;m <em className="text-mauve-500">Nasreen.</em>
          </h1>
          <div className="mt-7 space-y-5 font-poem text-lg leading-relaxed text-charcoal-100">
            <p>
              I&apos;ve always found it easier to understand my feelings when I write them down. Some
              of my poems begin with a small moment, a memory, or something I wish I had known how
              to say.
            </p>
            <p>
              Between the Lines is my personal poetry journal: a home for poems about love,
              loneliness, healing, friendship, growing up, and the many feelings that live between
              those words.
            </p>
            <p>
              I hope you find a line here that feels familiar, or a quiet reminder that you are not
              the only one who has felt this way.
            </p>
          </div>
          <p className="mt-7 font-serif text-xl italic text-mauve-600">
            “Words from the heart, stories between the lines.”
          </p>
          <Link
            to="/my-poems"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal-200 px-6 py-3 font-sans text-sm font-medium text-ivory-50 hover:bg-charcoal-300 transition-colors"
          >
            Read my poems <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      <section className="mt-24">
        <SectionHeading eyebrow="A few places to begin" title="From my notebook" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedPoems.map((poem, index) => <PoemCard key={poem.id} poem={poem} index={index} />)}
        </div>
      </section>

      <Reveal className="mt-20 rounded-3xl bg-white/70 border border-blush-100 px-8 py-12 text-center">
        <h2 className="font-serif text-3xl text-charcoal-300">A separate page for community voices</h2>
        <p className="mt-3 max-w-xl mx-auto font-poem italic text-charcoal-100">
          The poems readers share are kept apart from my own collection, with each writer credited by their chosen name.
        </p>
        <Link to="/community" className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-mauve-600 hover:text-mauve-400">
          Visit the community <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </div>
  );
}
