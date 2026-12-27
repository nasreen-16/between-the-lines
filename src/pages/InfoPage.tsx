import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CONTACT_EMAIL = 'nasreenshaik35888@gmail.com';

const CONTENT: Record<string, { title: string; body: string[] }> = {
  about: {
    title: 'About Between the Lines',
    body: [
      'Between the Lines began as a notebook passed between friends — poems written in margins, on train tickets, in the backs of old paperbacks.',
      'Today it is a small digital home for that same spirit: a place where the editor publishes original work, and where readers become writers by submitting poems of their own.',
      'Every submission is read by a human being. Every poem that appears here was chosen because it made someone pause.',
      'Some feelings are too deep for ordinary words. That is where we live.',
    ],
  },
  contact: {
    title: 'Contact',
    body: [
      'For submissions questions, collaborations, or just to say hello:',
      CONTACT_EMAIL,
      'We read everything, usually within a few days. If your letter is a poem, even better.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'When connected to Supabase, authentication and account data are handled by Supabase Auth and PostgreSQL. Published poems and comments are public; drafts, private profile data, and unapproved submissions are protected by database access policies.',
      'Community submission contact emails are available only to the submitter and authorized administrators. They are never shown on public poem pages.',
      'Profile pictures and poem cover images are stored in Supabase Storage. If this site has not been configured with its Supabase project yet, sample poems are shown in read-only preview mode and account actions are unavailable.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    body: [
      'By submitting a poem, you confirm it is your own original work and grant Between the Lines permission to publish it with credit.',
      'You retain full ownership of everything you write. Published poems may be shared on our pages with your name attached.',
      'Be kind in the margins. Unkind work is not published.',
    ],
  },
};

export default function InfoPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? CONTENT[slug] : undefined;

  if (!page) {
    return (
      <div className="mx-auto max-w-xl px-5 pt-40 pb-32 text-center">
        <p className="font-serif text-4xl text-charcoal-300">This page is still a blank page.</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal-200 text-ivory-50 px-6 py-3 font-sans text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 pt-36 pb-16">
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal-300">{page.title}</h1>
      <div className="mt-8 space-y-5">
        {page.body.map((p) => (
          <p key={p} className="font-poem text-lg leading-relaxed text-charcoal-100">
            {slug === 'contact' && p === CONTACT_EMAIL ? (
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline underline-offset-4 hover:text-mauve-600 transition-colors"
              >
                {p}
              </a>
            ) : (
              p
            )}
          </p>
        ))}
      </div>
      <Link
        to="/"
        className="mt-12 inline-flex items-center gap-2 font-sans text-sm text-mauve-600 hover:text-mauve-400 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back home
      </Link>
    </div>
  );
}
