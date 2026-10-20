'use client';

import type { User } from 'firebase/auth';
import { useState, type FormEvent } from 'react';

import { CTAButton } from '@/components/ui/CTAButton';
import { Check } from '@/components/ui/icons';
import {
  deleteAccount,
  deletionErrorMessage,
  errorCode,
  sendPasswordReset,
  signInToDelete,
  signOutOfDeletion,
} from '@/lib/accountDeletion';

/* ---------------------------------------------------------------------------
   The form on /delete-account: sign in, confirm, gone.

   Signing in is the proof of ownership, the same password check the app asks
   for before it deletes. Deleting then needs a second, deliberate press, so a
   stray Enter in the password field can't take the account with it.

   What actually happens to the data is in src/lib/accountDeletion.ts.
--------------------------------------------------------------------------- */

type Step = { kind: 'sign-in' } | { kind: 'confirm'; user: User } | { kind: 'deleted' };

const labelClass = 'block text-[0.875rem] font-medium text-ink';

const inputClass =
  'mt-1.5 block h-12 w-full rounded-xl border border-line bg-cream/40 px-4 text-[0.9375rem] text-ink ' +
  'transition-colors focus:border-forest focus:bg-paper';

const errorClass = 'text-[0.875rem] font-medium text-[#a8322a]';

export function DeleteAccountForm() {
  const [step, setStep] = useState<Step>({ kind: 'sign-in' });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function start() {
    setBusy(true);
    setError(null);
    setNotice(null);
  }

  async function onSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    start();
    try {
      const user = await signInToDelete(email, password);
      setPassword('');
      setStep({ kind: 'confirm', user });
    } catch (e) {
      setError(deletionErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function onForgotPassword() {
    if (!email.trim()) {
      setNotice(null);
      setError('Enter your email address first.');
      return;
    }
    start();
    try {
      await sendPasswordReset(email);
      setNotice(
        'If that address has a MealFind account, we’ve emailed it a link to reset the password. Check your junk folder if it doesn’t arrive.',
      );
    } catch (e) {
      setError(deletionErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(user: User) {
    start();
    try {
      await deleteAccount(user);
      setStep({ kind: 'deleted' });
    } catch (e) {
      if (errorCode(e) === 'auth/requires-recent-login') {
        // Firebase only deletes on a fresh sign-in, and this one sat too long.
        await signOutOfDeletion().catch(() => undefined);
        setStep({ kind: 'sign-in' });
        setError('For your security, sign in again to delete your account.');
      } else {
        setError(deletionErrorMessage(e));
      }
    } finally {
      setBusy(false);
    }
  }

  async function onCancel() {
    start();
    await signOutOfDeletion().catch(() => undefined);
    setStep({ kind: 'sign-in' });
    setBusy(false);
  }

  return (
    <div aria-live="polite" className="rounded-card border border-line bg-paper p-6 shadow-card">
      {step.kind === 'sign-in' && (
        <form onSubmit={onSignIn} className="space-y-4">
          <div>
            <label htmlFor="delete-email" className={labelClass}>
              Email
            </label>
            <input
              id="delete-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="delete-password" className={labelClass}>
              Password
            </label>
            <input
              id="delete-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className={errorClass}>
              {error}
            </p>
          )}
          {notice && <p className="text-[0.875rem] text-ink">{notice}</p>}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
            <CTAButton type="submit" disabled={busy}>
              {busy ? 'Checking…' : 'Continue'}
            </CTAButton>
            <button
              type="button"
              onClick={onForgotPassword}
              disabled={busy}
              className="rounded text-[0.875rem] font-medium text-forest underline underline-offset-2 transition-colors hover:text-forest-dark disabled:opacity-60"
            >
              Forgot your password?
            </button>
          </div>
        </form>
      )}

      {step.kind === 'confirm' && (
        <div className="space-y-4">
          <p>
            Signed in as <strong>{step.user.email ?? email}</strong>.
          </p>
          <p>
            Deleting your account removes it and everything listed under{' '}
            <a href="#what-gets-deleted">What gets deleted</a>. This can&rsquo;t be undone.
          </p>

          {error && (
            <p role="alert" className={errorClass}>
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <CTAButton variant="danger" onClick={() => onDelete(step.user)} disabled={busy}>
              {busy ? 'Deleting…' : 'Delete my account'}
            </CTAButton>
            <CTAButton variant="secondary" onClick={onCancel} disabled={busy}>
              Cancel
            </CTAButton>
          </div>
        </div>
      )}

      {step.kind === 'deleted' && (
        <div className="flex gap-3">
          <Check className="mt-0.5 size-5 shrink-0 text-forest" />
          <div className="space-y-2">
            <p>
              <strong>Your MealFind account has been deleted.</strong>
            </p>
            <p>
              The rest of its data is cleared from our servers within a few minutes. If
              MealFind is still on your phone, you can remove it now.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
