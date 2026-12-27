import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Feather, Heart, PenLine } from 'lucide-react';
import { useStore } from '@/lib/store';
import { IMAGES } from '@/lib/sampleData';
import { CATEGORY_NAMES, type CategoryName } from '@/lib/types';
import PoemCard from '@/components/PoemCard';
import Reveal, { SectionHeading } from '@/components/Reveal';

const CATEGORY_DETAILS: Record<CategoryName, { blurb: string; image: string }> = {
  Love: { blurb: 'For tenderness, devotion, and everything left unsaid.', image: IMAGES.holdingHands },
  Heartbreak: { blurb: 'For the leaving, the longing, and what comes after.', image: IMAGES.rainWindow },
  Healing: { blurb: 'Small words for finding your way back to yourself.', image: IMAGES.pressedFlower },
  Loneliness: { blurb: 'Company for the quiet hours and unseen feelings.', image: IMAGES.rainReflect },
  Dreams: { blurb: 'For the futures and worlds we carry in our minds.', image: IMAGES.moonClouds },
  Friendship: { blurb: 'For the people who make every place feel like home.', image: IMAGES.friendsGolden },
  Life: { blurb: 'Little ceremonies of growing, changing, and being here.', image: IMAGES.journalWindow },
  'Unspoken Words': { blurb: 'For the words that stay with us after silence.', image: IMAGES.typewriterMessage },
};

export default function HomePage() {
  const { ownerPoems, communityPoems } = useStore();
  const featured = ownerPoems.find((poem) => poem.featured) ?? ownerPoems[0];
  const recentPoems = ownerPoems.filter((poem) => poem.id !== featured?.id).slice(0, 3);
  const latestCommunityPoem = communityPoems[0];

  return (
    <div>
      <section className="relative min-h-screen flex items-center overflow-hidden bg-paper paper-texture">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 xl:pl-10 xl:pr-7 grid md:grid-cols-[0.96fr_1.04fr] gap-10 md:gap-8 xl:gap-12 items-center pt-24 sm:pt-28 xl:pt-12 pb-16 xl:pb-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-serif text-xs sm:text-sm xl:text-base font-bold uppercase tracking-[0.12em] text-mauve-600 sm:whitespace-nowrap">
              A PERSONAL POETRY JOURNAL, WRITTEN FROM THE HEART.
            </p>
            <h1 className="mt-6 xl:mt-[41px] font-serif text-5xl sm:text-6xl md:text-[clamp(2.3rem,5vw,4.4rem)] xl:whitespace-nowrap xl:text-[clamp(3.6rem,6.1vw,5.3rem)] leading-[1.02] font-medium text-charcoal-300">
              Between the <em className="text-mauve-500">Lines</em>
            </h1>
            <p className="mt-7 xl:mt-5 font-poem text-lg sm:text-xl md:text-[clamp(1rem,2vw,1.35rem)] xl:text-2xl text-charcoal-100 max-w-[600px] leading-relaxed">
              Welcome to my little corner of words. I&apos;m Nasreen, and this is where I turn
              feelings into poetry, collect the thoughts I cannot always express, and share little
              pieces of my world with you.
            </p>
            <div className="mt-8 xl:mt-10 flex flex-col items-start gap-5 xl:gap-6">
              <Link
                to="/my-poems"
                className="group inline-flex h-[58px] min-h-[58px] w-full max-w-[266px] items-center justify-start gap-3 whitespace-nowrap rounded-full bg-charcoal-200 px-9 py-0 font-serif text-lg font-medium text-ivory-50 shadow-soft hover:bg-charcoal-300 transition-colors duration-300"
              >
                <BookOpen className="h-5 w-5" />
                Read My Poems
                <ArrowRight className="ml-auto h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/write"
                className="inline-flex h-[58px] min-h-[58px] w-full max-w-[266px] items-center justify-start gap-3 whitespace-nowrap rounded-full border border-mauve-400/70 px-9 py-0 font-serif text-lg font-medium text-charcoal-200 hover:bg-white/70 hover:border-mauve-300 transition-colors duration-300"
              >
                <PenLine className="h-5 w-5" />
                Share Your Words
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-3xl xl:max-w-none xl:left-2"
          >
            <div className="relative overflow-hidden rounded-[2rem] shadow-lift aspect-[16/10] md:aspect-[1.15/1] xl:aspect-auto xl:h-[560px]">
              <img
                src={IMAGES.heroBook}
                alt="An open book beside pink roses in soft morning light"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-400/25 to-transparent" />
            </div>
            <div className="relative z-10 mx-auto -mt-3 mb-4 flex min-h-[92px] w-[min(18.75rem,calc(100%-1.5rem))] flex-col justify-center rounded-2xl border border-blush-100/80 bg-ivory-50/95 px-5 py-4 shadow-lift backdrop-blur lg:absolute lg:bottom-4 lg:right-4 lg:mx-0 lg:mt-0 lg:mb-0 lg:h-[100px] lg:min-h-[100px] lg:w-72 lg:px-6 lg:py-2 xl:-bottom-7 xl:-left-9 xl:right-auto">
              <p className="text-center font-poem text-base italic leading-relaxed text-mauve-600 sm:text-lg lg:text-[17px]">
                “Some stories are written
                <br className="hidden sm:block" /> without ever being spoken.”
              </p>
              <div className="mt-2 flex items-center justify-center gap-2 text-mauve-400" aria-hidden="true">
                <span className="h-px w-[4.25rem] bg-blush-300 lg:w-14" />
                <Heart className="h-3.5 w-3.5 fill-current" />
                <span className="h-px w-[4.25rem] bg-blush-300 lg:w-14" />
              </div>
            </div>
          </motion.div>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 176 120"
          fill="none"
          className="pointer-events-none absolute bottom-0 left-0 h-28 w-40 text-blush-300/80 sm:h-32 sm:w-48"
        >
          <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25">
            <path d="M-5 119C28 92 42 57 43 12M18 98C37 81 53 73 74 68M34 78C28 59 19 47 5 38M42 59C59 43 74 33 97 25M43 40C38 24 31 13 19 4M27 89C13 84 2 82-10 84M46 51C63 51 77 54 93 64M44 28C56 16 70 8 88 4" />
            <path d="M12 84C18 79 25 77 32 78C29 85 23 89 16 90M6 39C14 40 20 44 24 51C16 52 10 48 6 39ZM18 5C25 7 30 12 33 19C26 18 21 13 18 5ZM73 68C79 62 87 60 95 62C91 69 83 72 73 68ZM95 25C103 22 111 23 118 28C111 33 102 32 95 25ZM87 4C95 2 103 4 109 10C101 14 93 11 87 4Z" />
          </g>
        </svg>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-ivory-100" />
      </section>

      {featured && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid md:grid-cols-5 gap-8 md:gap-10 items-center bg-white rounded-3xl shadow-soft p-7 sm:p-10 lg:p-12 border border-blush-100/60">
            <div className="md:col-span-3">
              <Reveal>
                <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500 flex items-center gap-2">
                  <Feather className="h-3.5 w-3.5" /> A personal favorite
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-300">
                  A Little Piece of My Heart
                </h2>
                <p className="mt-3 font-poem italic text-charcoal-100">
                  Some words are simply too meaningful to keep to ourselves.
                </p>
                <h3 className="mt-6 font-serif text-2xl text-mauve-600">{featured.title}</h3>
                <p className="poem-text mt-4 text-[15px] text-charcoal-100 border-l-2 border-blush-200 pl-6">
                  {featured.content.split('\n').slice(0, 4).join('\n')}
                </p>
                <p className="mt-5 font-sans text-sm text-charcoal-50">Written by Nasreen</p>
                <Link
                  to={`/poem/${featured.id}`}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-charcoal-200 px-6 py-3 font-sans text-sm font-medium text-ivory-50 hover:bg-charcoal-300 transition-colors group"
                >
                  Read the Full Poem
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
            {featured.coverImage && (
              <div className="md:col-span-2">
                <Reveal delay={0.15}>
                  <div className="overflow-hidden rounded-2xl shadow-lift aspect-[4/3]">
                    <img
                      src={featured.coverImage}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              </div>
            )}
          </div>
        </section>
      )}

      <section id="categories" className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 scroll-mt-24">
        <SectionHeading eyebrow="Browse my writing" title="Explore My Pages" />
        <p className="mt-4 max-w-2xl mx-auto text-center font-poem italic leading-relaxed text-charcoal-50">
          Different feelings, different stories, all finding their way into words.
        </p>
        <div className="mt-9 sm:mt-12 grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORY_NAMES.map((name, index) => {
            const detail = CATEGORY_DETAILS[name];
            const count = ownerPoems.filter((poem) => poem.category === name).length;
            return (
              <Reveal key={name} delay={index * 0.04}>
                <Link
                  to={`/my-poems?category=${encodeURIComponent(name)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blush-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={detail.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl font-semibold text-charcoal-300 transition-colors group-hover:text-mauve-600">
                      {name}
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-charcoal-50/90">{detail.blurb}</p>
                    <p className="mt-auto pt-3 font-sans text-[11px] text-mauve-500">
                      {count} poem{count === 1 ? '' : 's'}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {recentPoems.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="From my notebook" title="From My Pages to Yours" align="left" />
            <Link
              to="/my-poems"
              className="hidden sm:inline-flex shrink-0 items-center gap-2 font-sans text-sm text-mauve-600 transition-colors hover:text-mauve-400"
            >
              Read all my poems <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPoems.map((poem, index) => <PoemCard key={poem.id} poem={poem} index={index} />)}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-14 sm:py-16 text-center">
        <Reveal>
          <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">A note from me</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-300">Behind These Words</h2>
          <p className="mt-5 mx-auto max-w-2xl font-poem text-lg italic leading-relaxed text-charcoal-100">
            Every poem here holds a little piece of me. Some are inspired by moments I&apos;ve lived,
            some by feelings I&apos;ve carried, and others by stories I&apos;ve imagined. Between the
            Lines is my way of giving those feelings a place to exist.
          </p>
          <p className="mt-5 font-serif text-lg text-charcoal-300">— Nasreen</p>
          <Link
            to="/about"
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-charcoal-200/40 px-6 py-3 font-sans text-sm font-medium text-charcoal-200 transition-colors hover:border-mauve-300 hover:bg-white/70"
          >
            More About Me <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-10 sm:py-14">
        <div className="grid gap-8 rounded-3xl border border-blush-100 bg-blush-50/70 p-7 sm:p-10 shadow-soft lg:grid-cols-3 lg:items-center">
          <div className={latestCommunityPoem ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">An open invitation</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-300">
              Your Words Belong Here Too
            </h2>
            <p className="mt-4 max-w-2xl font-poem text-lg italic leading-relaxed text-charcoal-100">
              This space may have started with my words, but poetry belongs to everyone. If you have
              a thought, a feeling, or a story waiting to be written, I&apos;d love to read it.
            </p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                to="/write"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-charcoal-200 px-6 py-3 font-sans text-sm font-medium text-ivory-50 transition-colors hover:bg-charcoal-300"
              >
                <Heart className="h-4 w-4" /> Share Your Poem
              </Link>
              <Link to="/community" className="inline-flex min-h-11 items-center justify-center gap-1 font-sans text-sm text-mauve-600 transition-colors hover:text-mauve-400">
                Visit Community Poems <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          {latestCommunityPoem && (
            <div className="lg:col-span-1">
              <p className="mb-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">From the community</p>
              <PoemCard poem={latestCommunityPoem} layout="minimal" />
            </div>
          )}
        </div>
      </section>

      <Reveal className="mx-auto max-w-3xl px-5 sm:px-8 pb-12 pt-6 text-center">
        <p className="font-poem text-2xl italic leading-relaxed text-charcoal-100 sm:text-3xl">Written with feeling, shared with love.</p>
        <p className="mt-3 font-serif text-lg text-mauve-500 sm:text-xl">— Nasreen</p>
      </Reveal>
    </div>
  );
}
