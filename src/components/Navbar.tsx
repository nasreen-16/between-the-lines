import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { LogOut, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/my-poems', label: 'My Poems' },
  { to: '/#categories', label: 'Categories' },
  { to: '/about', label: 'About the Author' },
  { to: '/community', label: 'Community' },
  { to: '/write', label: 'Write a Poem' },
];

export default function Navbar() {
  const { currentUser, signOut } = useStore();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  const isSelected = (to: string, isActive: boolean) => {
    if (to === '/#categories') return isActive && location.hash === '#categories';
    if (to === '/') return isActive && location.hash !== '#categories';
    return isActive;
  };

  const linkCls = (isActive: boolean) =>
    cn(
      'relative whitespace-nowrap py-2 font-serif text-[13px] xl:text-sm tracking-[0.01em] transition-colors duration-200',
      isActive ? 'text-charcoal-300' : 'text-charcoal-50 hover:text-charcoal-300',
    );

  const underline = (isActive: boolean) => (
    <span
      aria-hidden="true"
      className={cn(
        'absolute bottom-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-mauve-400 transition-transform duration-300',
        isActive ? 'scale-x-100' : 'scale-x-0',
      )}
    />
  );

  const accountLink = currentUser ? (
    <Link
      to={currentUser.isAdmin ? '/dashboard' : '/profile'}
      onClick={() => setOpen(false)}
      className="flex items-center gap-2 rounded-full bg-charcoal-200 py-1 pl-1 pr-4 text-[13px] text-ivory-50 transition-colors hover:bg-charcoal-300"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mauve-300 font-serif text-base text-white">
        {currentUser.name.charAt(0)}
      </span>
      {currentUser.isAdmin ? 'Dashboard' : currentUser.name.split(' ')[0]}
    </Link>
  ) : (
    <Link
      to="/signup"
      onClick={() => setOpen(false)}
      className="rounded-full border border-mauve-400/80 px-5 py-2 font-serif text-[15px] text-charcoal-200 transition-colors duration-200 hover:border-charcoal-300 hover:bg-charcoal-200 hover:text-ivory-50"
    >
      Join
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal-200/10 bg-ivory-50/95 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-[1600px] items-center gap-4 px-5 sm:px-8 lg:h-20 lg:gap-3 lg:px-8 xl:gap-5 xl:px-10"
      >
        <Link
          to="/"
          className="shrink-0 whitespace-nowrap font-serif text-[1.55rem] font-medium tracking-[0.015em] text-charcoal-300 transition-colors hover:text-mauve-600 sm:text-[1.7rem]"
        >
          Between&nbsp;the&nbsp;Lines
        </Link>

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/' || link.to === '/#categories'}
              className={({ isActive }) => linkCls(isSelected(link.to, isActive))}
            >
              {({ isActive }) => {
                const selected = isSelected(link.to, isActive);
                return (
                  <>
                    {link.label}
                    {underline(selected)}
                  </>
                );
              }}
            </NavLink>
          ))}
          {!currentUser && (
            <NavLink to="/login" className={({ isActive }) => linkCls(isActive)}>
              {({ isActive }) => (
                <>
                  Login
                  {underline(isActive)}
                </>
              )}
            </NavLink>
          )}
        </div>

        <div className="ml-auto hidden shrink-0 items-center gap-3 lg:flex">
          {accountLink}
          {currentUser && (
            <button
              onClick={signOut}
              aria-label="Sign out"
              className="rounded-full p-2 text-charcoal-50 transition-colors hover:text-charcoal-300"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          className="ml-auto rounded-full p-2 text-charcoal-200 transition-colors hover:bg-ivory-200 lg:hidden"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-charcoal-200/10 bg-ivory-50 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="max-h-[calc(100dvh-4.75rem)] overflow-y-auto px-6 pb-5 pt-2">
              <div className="divide-y divide-blush-100/70">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    end={link.to === '/' || link.to === '/#categories'}
                    className={({ isActive }) =>
                      cn(
                        'block py-3 font-serif text-lg transition-colors',
                        isSelected(link.to, isActive) ? 'text-mauve-600' : 'text-charcoal-200 hover:text-mauve-600',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                {!currentUser && (
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      cn(
                        'block py-3 font-serif text-lg transition-colors',
                        isActive ? 'text-mauve-600' : 'text-charcoal-200 hover:text-mauve-600',
                      )
                    }
                  >
                    Login
                  </NavLink>
                )}
              </div>

              <div className="flex items-center gap-3 pt-5">
                <div className="flex-1">{accountLink}</div>
                {currentUser && (
                  <button
                    onClick={() => {
                      signOut();
                      setOpen(false);
                    }}
                    className="rounded-full border border-charcoal-200/25 px-4 py-2 text-sm text-charcoal-100 transition-colors hover:border-charcoal-200/50"
                  >
                    Sign out
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
