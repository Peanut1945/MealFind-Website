import { PhoneMockup } from '@/components/phone/PhoneMockup';
import { PhoneScreenshot, SCREENS } from '@/components/phone/PhoneScreenshot';
import { ScriptAccent } from '@/components/ui/ScriptAccent';
import { Section } from '@/components/ui/Section';
import { ValueCard } from '@/components/ui/ValueCard';
import {
  Check,
  GraduationCap,
  HeartPulse,
  LeafMark,
  People,
  Sparkle,
} from '@/components/ui/icons';

/**
 * The parts of the app that aren't the price comparison.
 *
 * The page above this sells one idea hard — see what a meal costs. This is the
 * "and it's a proper cooking app too" beat, which is what stops MealFind
 * reading as a price widget people open once a month.
 *
 * Every card names something a person can open in version 1.4.0, in the app's
 * own words for it. Basil's kitchen (the XP shop) is built but switched off, so
 * it isn't here.
 */
const FEATURES = [
  {
    icon: Sparkle,
    title: 'Basil, your sous chef',
    body: 'Ask Basil anything from the Home screen: what to cook tonight, a swap for something you are out of, how to rescue a split sauce. He is in cook mode too.',
    tint: 'lime' as const,
  },
  {
    icon: HeartPulse,
    title: 'Goals and nutrition',
    body: 'Set a goal, such as 15g of fibre a day, and Analytics tracks it from what you cook, beside your macros and what shopping at the cheapest supermarket saved you.',
    tint: 'sage' as const,
  },
  {
    icon: LeafMark,
    title: 'A fridge that fills itself',
    body: 'Photograph a supermarket receipt and the fridge puts the shopping away for you. The photo isn’t kept. Then ask for a recipe that uses what is in there.',
    tint: 'butter' as const,
  },
  {
    icon: GraduationCap,
    title: 'Learn to cook',
    body: 'Short quizzes and recipes to practise, one next step at a time, with levels to climb. Send Basil a photo of what you made for feedback on the dish.',
    tint: 'sky' as const,
  },
  {
    icon: People,
    title: 'Family mode',
    body: 'A household of up to five joins with a code and shares one calendar and one trolley. Everyone swipes through dinners, and the app finds the ones you all want.',
    tint: 'butter' as const,
  },
  {
    icon: Check,
    title: 'Something to play',
    body: 'A higher-or-lower chain, a guess-the-price round and a this-or-that poll on Home every day, with XP for playing.',
    tint: 'lime' as const,
  },
];

/**
 * A still band, with no entrance reveal: the only thing on the site that fades
 * in is the closing call to action.
 *
 * The two phones are still as well, where every other phone on the page moves
 * with the scroll. Side by side they lean a couple of degrees apart, so the
 * pair reads as two things put down on a table, not a grid of two.
 */
export function InTheApp() {
  return (
    <Section tone="creamDeep" aria-labelledby="in-the-app-heading">
      <ScriptAccent centered>in the app</ScriptAccent>

      <h2
        id="in-the-app-heading"
        className="text-balance-heading mx-auto mt-3 max-w-3xl text-center font-display text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.04] font-bold tracking-[-0.04em] text-forest"
      >
        Three apps&rsquo; worth, in one.
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-center text-[0.9375rem] leading-relaxed text-ink-muted">
        Recipe discovery, nutrition tracking and supermarket prices have always
        lived in separate apps that never talk to each other. That is the whole
        reason MealFind exists.
      </p>

      {/* Stacked below `sm`: the frame's bezel, corners and island are fixed
          sizes, so two phones squeezed side by side on a phone-width screen
          come out as two pills. */}
      <div className="mt-14 flex flex-col items-center gap-10 sm:flex-row sm:justify-center">
        <PhoneMockup
          className="w-[248px] sm:w-[264px] sm:translate-y-5 sm:-rotate-2"
          label={SCREENS.analytics.label}
        >
          <PhoneScreenshot src={SCREENS.analytics.src} />
        </PhoneMockup>
        <PhoneMockup
          className="w-[248px] sm:w-[264px] sm:-translate-y-5 sm:rotate-2"
          label={SCREENS.fridge.label}
        >
          <PhoneScreenshot src={SCREENS.fridge.src} />
        </PhoneMockup>
      </div>

      <ul className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="h-full">
            <ValueCard {...feature} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
