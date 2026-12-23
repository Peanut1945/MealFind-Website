'use client';

import type Lenis from 'lenis';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Site-wide momentum scrolling, and where every link on this site lands.
 *
 * Lenis drives the *real* window scroll position (it does not transform a
 * wrapper), which means `position: sticky`, scroll anchoring and Framer Motion's
 * `useScroll` all keep working normally on top of it.
 *
 * Under `prefers-reduced-motion: reduce` Lenis is never instantiated and the
 * browser's native scrolling takes over untouched. Reduced motion for the
 * *animations* is handled separately by `<MotionProvider>`, which wraps only
 * the pages that have any — this component wraps every route, so it stays free
 * of Framer Motion imports.
 *
 * Lenis is loaded with a dynamic `import()` rather than a top-level one.
 * `SmoothScroll` wraps the root layout, so a static import puts Lenis in the
 * chunk *every* route downloads before it can hydrate — including /privacy,
 * /terms and /cookies, which are pure text and never animate anything. It is
 * useless until the user scrolls, and it cannot run during SSR at all, so
 * nothing is lost by fetching it after hydration.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const router = useRouter();
  const pathname = usePathname();

  const lenisRef = useRef<Lenis | null>(null);
  /** Set by a click that leaves for another page: the section to glide to there, or '' for its top. */
  const arrivalRef = useRef<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      document.documentElement.classList.add('no-lenis');
      return;
    }

    document.documentElement.classList.remove('no-lenis');

    /*
     * The import resolves a tick or two after the effect runs, so the effect
     * may already have been cleaned up by the time it lands (reduced-motion
     * flipping, a fast unmount in dev's double-invoke). `disposed` makes the
     * late arrival a no-op instead of leaking a Lenis instance and an rAF loop
     * that nothing holds a handle to any more.
     */
    let disposed = false;
    let dispose: (() => void) | undefined;

    void import('lenis').then(({ default: LenisClass }) => {
      if (disposed) return;
      const lenis = createLenis(LenisClass);
      lenisRef.current = lenis;

      let frame = requestAnimationFrame(function raf(time) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      });

      dispose = () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => {
      disposed = true;
      dispose?.();
    };
  }, [prefersReducedMotion]);

  /*
   * Links within the site.
   *
   * Listens in the CAPTURE phase, which is load-bearing. The nav is made of
   * `next/link`s, whose own click handler navigates and cancels the event; a
   * listener that runs after it finds the click already dealt with, and the
   * page has jumped. Running first, `preventDefault` here is what tells
   * `next/link` to leave the click alone. The link's `onClick` still runs.
   */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest?.('a');
      if (!anchor || (anchor.target && anchor.target !== '_self')) return;
      if (!anchor.getAttribute('href')) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const id = decodeURIComponent(url.hash.slice(1));
      const samePage = trimSlash(url.pathname) === trimSlash(window.location.pathname);

      // The section is on this page. That includes "Get the app" on /about,
      // which closes with the same section the home page does.
      const target = id ? document.getElementById(id) : null;
      if (target) {
        event.preventDefault();
        window.history.replaceState(null, '', url.hash);
        glideTo(target, lenisRef.current);
        return;
      }

      // A link to the page you are on: back to its top.
      if (samePage) {
        event.preventDefault();
        window.history.replaceState(null, '', window.location.pathname);
        glideTo(null, lenisRef.current);
        return;
      }

      // Another page. With a section to reach, go there without the hash (which
      // would make the router jump) and glide once it is on screen.
      arrivalRef.current = id;
      if (id) {
        event.preventDefault();
        router.push(url.pathname);
      }
    };

    // Back and Forward restore their own position. Drop any glide still running
    // so it can't carry on over the restored page.
    const onPopState = () => {
      arrivalRef.current = null;
      lenisRef.current?.stop();
      lenisRef.current?.start();
    };

    document.addEventListener('click', onClick, { capture: true });
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick, { capture: true });
      window.removeEventListener('popstate', onPopState);
    };
  }, [router]);

  // Arriving on a page from a link on another one.
  useEffect(() => {
    const id = arrivalRef.current;
    if (id === null) return;
    arrivalRef.current = null;

    // Always from the top, even if the last page was still gliding.
    lenisRef.current?.resize();
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (!id) return;

    // A beat to see which page this is before it moves.
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      window.history.replaceState(null, '', `#${encodeURIComponent(id)}`);
      glideTo(target, lenisRef.current);
    }, 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}

function createLenis(LenisClass: typeof Lenis): Lenis {
  return new LenisClass({
    duration: 1.1,
    // Exponential ease-out: fast pickup, long soft tail.
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Touch devices already have native momentum; hijacking it feels worse.
    syncTouch: false,
    wheelMultiplier: 1,
    touchMultiplier: 1.6,
  });
}

const trimSlash = (path: string) => path.replace(/\/+$/, '');

/** The nav is 72px tall; this leaves a 24px gap between it and what you came for. */
const LANDING_LINE = 96;

/**
 * Where the page has to scroll to for `target` to be in place.
 *
 * Measured to the section's CONTENT, not its edge: sections open with anything
 * from 80px to 176px of padding, so lining up their edges left each one at a
 * different height, under a band of empty space.
 */
function landingFor(target: HTMLElement | null): number {
  if (!target) return 0;
  const padding = parseFloat(getComputedStyle(target).paddingTop) || 0;
  const top = target.getBoundingClientRect().top + window.scrollY + padding - LANDING_LINE;
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  return Math.round(Math.max(0, Math.min(top, limit)));
}

/** Slow at both ends, so the page is seen to set off and to settle. */
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Scrolls gently to `target` (or the top of the page, for null), then moves
 * focus there so keyboard and screen-reader users land in the right place too:
 * the part most smooth-scroll setups drop.
 *
 * Without Lenis (reduced motion, or it hasn't loaded yet) the browser does the
 * scrolling, to the same spot.
 */
function glideTo(target: HTMLElement | null, lenis: Lenis | null): void {
  const focusTarget = () => {
    if (!target) return;
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  const top = landingFor(target);
  if (!lenis) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: still ? 'instant' : 'smooth' });
    focusTarget();
    return;
  }

  // Lenis re-measures the page a moment after it changes; a glide that starts
  // sooner would be cut short at the old page's length.
  lenis.resize();
  const distance = Math.abs(top - window.scrollY);
  lenis.scrollTo(top, {
    duration: Math.min(2.2, 1 + distance / 4000),
    easing: easeInOut,
    onComplete: () => {
      // Something above may have changed height on the way (a late picture).
      const settled = landingFor(target);
      if (Math.abs(settled - window.scrollY) > 2) lenis.scrollTo(settled, { duration: 0.4 });
      focusTarget();
    },
  });
}
