import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Feather } from 'lucide-react';
import { useStore } from '@/lib/store';
import { IMAGES } from '@/lib/sampleData';

export default function LoginPage() {
  const { signIn, requestPasswordReset } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const res = await signIn(email, password);
      if (res.ok) navigate('/');
      else setError(res.error ?? 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  const resetPassword = async () => {
    setError('');
    setMessage('');
    if (!email.trim()) {
      setError('Enter your email address first, then choose “Forgot password?”.');
      return;
    }
    setBusy(true);
    try {
      const res = await requestPasswordReset(email);
      if (res.ok) setMessage('If an account exists for this address, Supabase will email a password reset link.');
      else setError(res.error ?? 'The password reset email could not be sent.');
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    'w-full rounded-xl border border-blush-200 bg-white/80 px-4 py-3 font-sans text-sm text-charcoal-200 placeholder:text-charcoal-50/60 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition';

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative">
        <img
          src={IMAGES.bookRose}
          alt="An open book with a rose in soft light"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-400/40" />
        <div className="absolute bottom-14 left-12 right-12 text-ivory-50">
          <p className="font-serif text-4xl leading-snug italic">
            “Some feelings are too deep for ordinary words.”
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 sm:px-10 py-20 bg-ivory-50 paper-texture">
        <div className="w-full max-w-md">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-mauve-500">
            <Feather className="h-5 w-5" />
          </span>
          <h1 className="mt-6 font-serif text-4xl font-semibold text-charcoal-300">
            Welcome back
          </h1>
          <p className="mt-2 font-poem italic text-charcoal-50">
            Your shelf has been keeping your place.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="font-sans text-xs font-medium text-charcoal-100">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
            <div>
              <label htmlFor="password" className="font-sans text-xs font-medium text-charcoal-100">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className={`mt-1.5 ${inputCls}`}
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-sans text-xs text-red-700">
                {error}
              </p>
            )}
            {message && <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 font-sans text-xs text-green-800">{message}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-charcoal-200 text-ivory-50 py-3.5 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors duration-300"
            >
              {busy ? 'Please wait…' : 'Sign in'}
            </button>
          </form>

          <button type="button" onClick={resetPassword} disabled={busy} className="mt-4 block w-full text-center font-sans text-xs text-mauve-600 underline underline-offset-4 disabled:opacity-60">
            Forgot password?
          </button>

          <p className="mt-6 font-sans text-sm text-charcoal-50 text-center">
            New here?{' '}
            <Link to="/signup" className="text-mauve-600 font-medium underline underline-offset-4">
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
