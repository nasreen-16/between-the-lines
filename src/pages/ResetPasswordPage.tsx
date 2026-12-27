import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '@/lib/store';

const inputClass =
  'w-full rounded-xl border border-blush-200 bg-white/80 px-4 py-3 font-sans text-sm text-charcoal-200 focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20 transition';

export default function ResetPasswordPage() {
  const { updatePassword } = useStore();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 6) {
      setError('Choose a password with at least 6 characters.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      const result = await updatePassword(password);
      if (result.ok) navigate('/profile');
      else setError(result.error ?? 'The password could not be updated.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory-50 paper-texture px-5 py-20">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-4xl font-semibold text-charcoal-300">Choose a new password</h1>
        <p className="mt-2 font-poem italic text-charcoal-50">A fresh key for your reading room.</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <label htmlFor="new-password" className="font-sans text-xs font-medium text-charcoal-100">New password</label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-full bg-charcoal-200 py-3.5 font-sans text-sm font-medium text-ivory-50 hover:bg-charcoal-300 disabled:opacity-60">
            {busy ? 'Please wait…' : 'Update password'}
          </button>
        </form>
        <Link to="/login" className="mt-6 block text-center font-sans text-sm text-mauve-600 underline underline-offset-4">Back to sign in</Link>
      </div>
    </div>
  );
}
