import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Feather } from 'lucide-react';
import { useStore } from '@/lib/store';
import { IMAGES } from '@/lib/sampleData';

export default function SignupPage() {
  const { signUp } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Please choose a password with at least 6 characters.');
      return;
    }
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const res = await signUp(name, email, password);
      if (!res.ok) {
        setError(res.error ?? 'Something went wrong.');
      } else if (res.needsConfirmation) {
        setMessage('Check your email to confirm your account, then sign in.');
      } else {
        navigate('/profile');
      }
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
          src={IMAGES.bookTulips}
          alt="Open books and white tulips on linen"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-400/40" />
        <div className="absolute bottom-14 left-12 right-12 text-ivory-50">
          <p className="font-serif text-4xl leading-snug italic">
            Every poem begins with someone brave enough to write it.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 sm:px-10 py-20 bg-ivory-50 paper-texture">
        <div className="w-full max-w-md">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-mauve-500">
            <Feather className="h-5 w-5" />
          </span>
          <h1 className="mt-6 font-serif text-4xl font-semibold text-charcoal-300">
            Join Between the Lines
          </h1>
          <p className="mt-2 font-poem italic text-charcoal-50">
            Set up your writer profile. It takes less than a minute.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="name" className="font-sans text-xs font-medium text-charcoal-100">
                Pen name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="How should we sign your poems?"
                className={`mt-1.5 ${inputCls}`}
              />
            </div>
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
                placeholder="At least 6 characters"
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
              {busy ? 'Please wait…' : 'Create my account'}
            </button>
          </form>

          <p className="mt-6 font-sans text-sm text-charcoal-50 text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-mauve-600 font-medium underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
