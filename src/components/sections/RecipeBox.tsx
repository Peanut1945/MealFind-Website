'use client';

import { useRef } from 'react';

import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { PhoneMockup } from '@/components/phone/PhoneMockup';
import { PhoneScreenshot, SCREENS } from '@/components/phone/PhoneScreenshot';
import { ScriptAccent } from '@/components/ui/ScriptAccent';

/** Rows on the app's Home screen, under their own names. */
const FEATURE_TAGS = [
  'Under £3',
  '30 minute meals',
  'Easy recipes',
  'One pot wonders',
  'Seasonal recipes',
  'Vegetarian',
  'Blue Zone inspired',
  'Long shelf life',
];

/**
 * "A recipe box that knows your budget."
 *
 * The phone enters the viewport tilted and un-tilts toward upright as it
 * crosses the middle, then keeps drifting. Rotation and vertical drift are
 * driven by the section's own scroll progress, so the phone reaches upright at
 * roughly the moment the copy beside it is centred.
 */
export function RecipeBox() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="features"
      ref={sectionRef}
      aria-labelledby="recipe-box-heading"
      className="relative overflow-x-clip bg-cream-deep py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Angled phone. Tilted -9° on entry, upright as it passes the middle
              of the viewport, then a touch past as it leaves. */}
          <div className="relative flex justify-center lg:justify-start">
            <ParallaxLayer
              track={sectionRef}
              speed={70}
              rotate={[-9, 3]}
              className="origin-center"
            >
              <PhoneMockup
                className="w-[280px] sm:w-[320px] lg:w-[340px]"
                label={SCREENS.search.label}
              >
                <PhoneScreenshot src={SCREENS.search.src} />
              </PhoneMockup>
            </ParallaxLayer>
          </div>

          {/* Copy. Deliberately not revealed on scroll — the phone beside it is
              already moving, and having both arrive at once made the section
              read as busy rather than considered. */}
          <div>
            <ScriptAccent>discover</ScriptAccent>

            <h2
              id="recipe-box-heading"
              className="text-balance-heading mt-3 font-display text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.04em] text-forest"
            >
              A recipe box that knows your budget.
            </h2>

            <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-ink-muted">
              Home lines up rows picked for you. Search has the whole library,
              with filters for price at checkout, protein, fibre, calories, diet
              and meal type. Every recipe shows its time, its difficulty and its
              nutrition up front, so you know what you are committing to before
              you start.
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {FEATURE_TAGS.map((tagLabel) => (
                <li
                  key={tagLabel}
                  className="text-[0.8125rem] font-medium text-forest/80"
                >
                  {tagLabel}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
