import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

import { SCREEN_SIZE } from './PhoneScreenshot';

interface PhoneMockupProps {
  /**
   * What appears on the screen — a `<PhoneScreenshot>`, which pulls its source
   * and description from the `SCREENS` map:
   *
   * ```tsx
   * <PhoneMockup label={SCREENS.home.label}>
   *   <PhoneScreenshot src={SCREENS.home.src} />
   * </PhoneMockup>
   * ```
   */
  children: ReactNode;
  /** Sizing lives here — e.g. `w-[264px] sm:w-[300px]`. Height follows the screen. */
  className?: string;
  /** Screen-reader description of what the screen shows. Required — the phone
   *  is meaningful content, not decoration. */
  label: string;
  /** Adds the soft diagonal glass reflection. On by default. */
  glare?: boolean;
  /** Drops the drop-shadow, for phones that sit on an already-dark surface. */
  flat?: boolean;
}

/**
 * An iPhone-proportioned device frame with an arbitrary screen inside.
 *
 * The frame is pure CSS — no image asset — so it stays crisp at any size and
 * costs nothing to load. Callers only ever set a width: the screen takes the
 * shape of the screenshots (`SCREEN_SIZE`) and the frame wraps it, so a
 * screenshot always shows whole. The frame used to hold a ratio of its own,
 * which left the screen a little narrower than the shots at every width.
 */
export function PhoneMockup({
  children,
  className,
  label,
  glare = true,
  flat = false,
}: PhoneMockupProps) {
  return (
    <div
      className={cn(
        'relative w-[264px] shrink-0 rounded-phone',
        'bg-gradient-to-b from-[#2A2F2B] via-[#171C18] to-[#20261F]',
        'p-[0.55rem]',
        !flat && 'shadow-phone',
        className,
      )}
      role="img"
      aria-label={label}
    >
      {/* Bezel highlight — a 1px inner rim catches the light like real glass. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-phone ring-1 ring-white/12 ring-inset"
      />

      {/* Screen. The cream well shows through while the screenshot decodes,
          which is near enough the app's own page colour that the frame never
          flashes a different one. (It was the app's old green until the app
          went cream.) */}
      <div
        className="relative w-full overflow-hidden rounded-screen bg-cream"
        style={{ aspectRatio: `${SCREEN_SIZE.width} / ${SCREEN_SIZE.height}` }}
      >
        {/* Decorative for AT: the frame's aria-label already describes it. */}
        <div aria-hidden className="absolute inset-0">
          {children}
        </div>

        {/* Dynamic island */}
        <div
          aria-hidden
          className="absolute top-[0.5rem] left-1/2 h-[1.15rem] w-[4.6rem] -translate-x-1/2 rounded-full bg-[#12160F]"
        />

        {glare && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/22 via-transparent to-transparent"
          />
        )}
      </div>

      {/* Side buttons */}
      <span
        aria-hidden
        className="absolute top-[7rem] -left-[2px] h-12 w-[3px] rounded-l-sm bg-[#2E332E]"
      />
      <span
        aria-hidden
        className="absolute top-[5.4rem] -left-[2px] h-7 w-[3px] rounded-l-sm bg-[#2E332E]"
      />
      <span
        aria-hidden
        className="absolute top-[6.6rem] -right-[2px] h-16 w-[3px] rounded-r-sm bg-[#2E332E]"
      />
    </div>
  );
}
