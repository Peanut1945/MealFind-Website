'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';

import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { PhoneMockup } from '@/components/phone/PhoneMockup';
import { PhoneScreenshot, SCREENS } from '@/components/phone/PhoneScreenshot';
import { ScriptAccent } from '@/components/ui/ScriptAccent';
import { cn } from '@/lib/cn';
import { motion as motionTokens } from '@/lib/tokens';

const STEPS = [
  {
    id: 'plan',
    title: 'Plan your week',
    body: 'Answer eight quick questions (how long, which meals, your budget, where you shop, what you don’t eat) and Basil builds the plan. Or do it by hand: put any recipe on the calendar yourself.',
    screen: SCREENS.buildPlan,
  },
  {
    id: 'portions',
    title: 'See the price before you commit',
    body: 'Pick how many you are cooking for and a chart shows what each serving comes to at the till, from one portion up to ten. You buy whole packs, so a serving usually gets cheaper as more of each pack is eaten.',
    screen: SCREENS.addToPlan,
  },
  {
    id: 'shop',
    title: 'Shop from one list',
    body: 'Everything you plan lands in one trolley, priced at Tesco, Sainsbury’s, ASDA and Aldi, with the cheapest named at the top. Sort it by recipe or by aisle; each line tells you which pack to pick up.',
    screen: SCREENS.shoppingList,
  },
  {
    id: 'cook',
    title: 'Cook it with Basil',
    body: 'Cook mode puts one step on the screen at a time, with a timer ready wherever the recipe calls for one. If you get stuck, ask Basil, your sous chef, without leaving the step you are on.',
    screen: SCREENS.cookMode,
  },
] as const;

/**
 * "How it works" — four steps beside a phone that stays pinned while they
 * scroll past, swapping its screen to match the step you're reading.
 *
 * The pinning is plain `position: sticky` rather than a scroll-jacking library:
 * it costs nothing, survives resize, and leaves the scrollbar honest. The
 * active step is derived from the step list's scroll progress, split into equal
 * bands, one a step.
 *
 * Below `lg` there is no pinned phone: a sticky element inside a short column
 * just judders on mobile. Each step carries its own screen under its text
 * instead, so a phone-sized visitor (most of them) still sees all four.
 */
export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    // The list of steps, not the whole section: its height is the steps' and
    // nothing else, so an equal band of progress is exactly one step. Measured
    // against the middle of the viewport, which makes the active step the one
    // lying across that line: the one being read. (Tracking the section from
    // 70% down swapped the phone to the next screen while the step it belonged
    // to was still below the fold.)
    target: listRef,
    offset: ['start 0.5', 'end 0.5'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const index = Math.min(STEPS.length - 1, Math.max(0, Math.floor(progress * STEPS.length)));
    setActiveStep(index);
  });

  const activeScreen = STEPS[activeStep].screen;

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="relative overflow-x-clip bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ScriptAccent>how it works</ScriptAccent>
        {/* The design has no visible h2 here — the script accent above plays
            that role visually. A real heading still belongs in the outline,
            so it's present and hidden rather than omitted. */}
        <h2 id="how-it-works-heading" className="sr-only">
          How MealFind works
        </h2>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
          {/*
            Steps.

            On `lg` each step claims ~68vh and centres its own content rather
            than sitting in a flow with gaps. That gives the column enough total
            height for the sticky phone to stay pinned across every step — with
            ordinary gaps the column was barely taller than the phone, so the
            phone un-pinned and scrolled away while the last step was still
            being read. A sticky element can only travel as far as its
            containing block is tall.
          */}
          <ol ref={listRef} className="flex flex-col gap-14 sm:gap-20 lg:gap-0">
            {STEPS.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <li
                  key={step.id}
                  className="lg:flex lg:min-h-[68vh] lg:flex-col lg:justify-center"
                >
                  {/* No per-step reveal: each step already announces itself by
                      going from muted to full colour as it becomes active, and
                      a fade on top of that read as a stutter. */}
                  <div>
                    <h3
                      className={cn(
                        'font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-bold tracking-[-0.035em]',
                        'transition-colors duration-500',
                        isActive ? 'text-forest' : 'text-forest/30',
                      )}
                    >
                      <span className="tabular-nums">{index + 1}</span>
                      <span aria-hidden className="mx-2 font-normal opacity-50">
                        ·
                      </span>
                      {step.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-4 max-w-md text-[0.9375rem] leading-relaxed transition-colors duration-500',
                        isActive ? 'text-ink-muted' : 'text-ink-muted/45',
                      )}
                    >
                      {step.body}
                    </p>

                    {/* Progress rail — fills as the step becomes active. */}
                    <span
                      aria-hidden
                      className="mt-6 block h-px w-full max-w-md overflow-hidden bg-line"
                    >
                      <motion.span
                        className="block h-full origin-left bg-forest"
                        initial={false}
                        animate={{ scaleX: isActive ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: motionTokens.ease }}
                      />
                    </span>
                  </div>

                  {/* The step's own screen, for narrow layouts only. */}
                  <div className="mt-10 flex justify-center lg:hidden">
                    <PhoneMockup className="w-[248px] sm:w-[280px]" label={step.screen.label}>
                      <PhoneScreenshot src={step.screen.src} />
                    </PhoneMockup>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Pinned phone. Offset to the right per the design. */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <ParallaxLayer track={sectionRef} speed={54} rotate={[2.5, -2.5]}>
                <PhoneMockup className="w-[300px]" label={activeScreen.label}>
                  {/* Crossfade between step screens. `mode="wait"` would leave a
                      blank frame mid-scroll, so both screens overlap briefly. */}
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={STEPS[activeStep].id}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: motionTokens.ease }}
                    >
                      <PhoneScreenshot src={activeScreen.src} />
                    </motion.div>
                  </AnimatePresence>
                </PhoneMockup>
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
