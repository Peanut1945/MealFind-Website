import type { Auth, User } from 'firebase/auth';

import { siteConfig } from '@/lib/site';

/* ---------------------------------------------------------------------------
   Deleting a MealFind account from the website (/delete-account).

   The site and the app share one Firebase project, vinapp-951d6, and this is
   the app's own web config (VinTest lib/firebase/FirebaseConfig.ts). None of it
   is a secret: it names the project, it doesn't grant access to anything.

   ⚠️ Only the SIGN-IN is deleted from here. Deleting it fires the
   `onAccountDeleted` Cloud Function (VinTest functions/src/account/), which
   removes users/<uid> and every other record keyed by the uid, exactly as it
   does when an account is deleted in the app or in the Firebase console. So
   nothing on this page touches the database, and the page's "What gets
   deleted" list is only as true as that function.

   The app signs in with email + password or as an anonymous guest, nothing
   else, so email + password is the only sign-in offered here.
--------------------------------------------------------------------------- */

const firebaseConfig = {
  apiKey: 'AIzaSyDxxvBxNBifkR607b2s6k9NydslNvggKSs',
  authDomain: 'vinapp-951d6.firebaseapp.com',
  projectId: 'vinapp-951d6',
  appId: '1:821018664339:web:90a71c4bd9c5bce1f4dc66',
};

/**
 * To try the form without deleting a real account, run the Auth emulator and
 * start the dev server against it:
 *
 *   firebase emulators:start --only auth --project vinapp-951d6
 *   NEXT_PUBLIC_AUTH_EMULATOR_HOST=127.0.0.1:9099 npm run dev
 *
 * Ignored in production builds, so a stray variable can never point the live
 * site at a laptop.
 */
const AUTH_EMULATOR_HOST =
  process.env.NODE_ENV === 'production' ? undefined : process.env.NEXT_PUBLIC_AUTH_EMULATOR_HOST;

type AuthSdk = typeof import('firebase/auth');

let firebase: Promise<{ auth: Auth; sdk: AuthSdk }> | null = null;

/**
 * The SDK is imported on first use, so nobody who only reads the page
 * downloads it. In-memory persistence: the session lives as long as the tab
 * and is never written to the browser's storage, so a shared computer keeps
 * no trace of it. A failed import is forgotten, so the next attempt retries.
 */
function loadFirebase() {
  firebase ??= Promise.all([import('firebase/app'), import('firebase/auth')])
    .then(([{ initializeApp }, sdk]) => {
      const auth = sdk.initializeAuth(initializeApp(firebaseConfig), {
        persistence: sdk.inMemoryPersistence,
      });
      if (AUTH_EMULATOR_HOST) {
        sdk.connectAuthEmulator(auth, `http://${AUTH_EMULATOR_HOST}`, { disableWarnings: true });
      }
      return { auth, sdk };
    })
    .catch((error: unknown) => {
      firebase = null;
      throw error;
    });
  return firebase;
}

/** Signs in, which is also the identity check: only the password's owner gets past it. */
export async function signInToDelete(email: string, password: string): Promise<User> {
  const { auth, sdk } = await loadFirebase();
  const { user } = await sdk.signInWithEmailAndPassword(auth, email.trim(), password);
  return user;
}

/** Deletes the signed-in account. Throws auth/requires-recent-login if the sign-in has gone stale. */
export async function deleteAccount(user: User): Promise<void> {
  const { sdk } = await loadFirebase();
  await sdk.deleteUser(user);
}

/** Backs out of the confirm step without deleting anything. */
export async function signOutOfDeletion(): Promise<void> {
  const { auth, sdk } = await loadFirebase();
  await sdk.signOut(auth);
}

/**
 * Sends Firebase's password-reset email. "No such account" counts as sent, so
 * the form can't be used to find out which addresses have accounts.
 */
export async function sendPasswordReset(email: string): Promise<void> {
  const { auth, sdk } = await loadFirebase();
  try {
    await sdk.sendPasswordResetEmail(auth, email.trim());
  } catch (error) {
    if (errorCode(error) !== 'auth/user-not-found') throw error;
  }
}

export function errorCode(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : undefined;
}

/**
 * What to tell the person when a step fails. A wrong password and an unknown
 * address read the same, for the same reason as sendPasswordReset.
 */
export function deletionErrorMessage(error: unknown): string {
  switch (errorCode(error)) {
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'That email and password don’t match a MealFind account.';
    case 'auth/invalid-email':
      return 'Enter the email address you signed up with.';
    case 'auth/missing-password':
      return 'Enter your password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a few minutes, then try again.';
    case 'auth/user-disabled':
      return `This account has been disabled. Email ${siteConfig.email} and we’ll delete it for you.`;
    case 'auth/network-request-failed':
      return 'We couldn’t reach MealFind. Check your connection and try again.';
    default:
      return `Something went wrong. Try again, or email ${siteConfig.email} and we’ll delete it for you.`;
  }
}
