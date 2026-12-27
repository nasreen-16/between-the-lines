import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-blush-100 bg-ivory-50/50">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <Link to="/" className="font-serif text-2xl text-charcoal-200 transition-colors hover:text-mauve-600">
            Between the Lines
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-[13px]">
            <Link to="/" className="text-charcoal-50 transition-colors hover:text-mauve-500">Home</Link>
            <Link to="/my-poems" className="text-charcoal-50 transition-colors hover:text-mauve-500">My Poems</Link>
            <Link to="/#categories" className="text-charcoal-50 transition-colors hover:text-mauve-500">Categories</Link>
            <Link to="/about" className="text-charcoal-50 transition-colors hover:text-mauve-500">About the Author</Link>
            <Link to="/community" className="text-charcoal-50 transition-colors hover:text-mauve-500">Community</Link>
            <Link to="/write" className="text-charcoal-50 transition-colors hover:text-mauve-500">Write a Poem</Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/nasreen_16_/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal-50 transition-colors hover:bg-blush-100 hover:text-mauve-500"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nasreenshaik35888%40gmail.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
              className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal-50 transition-colors hover:bg-blush-100 hover:text-mauve-500"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-blush-100/80 pt-4 font-sans text-[11px] leading-relaxed text-charcoal-50/80">
          <p>© 2025 Nasreen. All Rights Reserved. Nasreen&apos;s poems are original; community poems remain credited to their writers.</p>
        </div>
      </div>
    </footer>
  );
}
