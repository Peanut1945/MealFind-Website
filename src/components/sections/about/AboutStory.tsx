import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ScriptAccent } from '@/components/ui/ScriptAccent';
import { Section } from '@/components/ui/Section';

/**
 * "About MealFind" — the long-form founder narrative.
 *
 * Set at a wider measure and larger size than the rest of the page: this is the
 * only block on the site anyone reads straight through, so it gets editorial
 * body copy rather than marketing captions. The paragraphs are simply there:
 * the only thing on the site that fades in is the closing call to action.
 */
export function AboutStory() {
  return (
    <Section tone="creamDeep" width="narrow" aria-labelledby="story-heading">
      <ScriptAccent centered>our story</ScriptAccent>

      <h2
        id="story-heading"
        className="text-balance-heading mt-3 text-center font-display text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.06] font-bold tracking-[-0.04em] text-forest"
      >
        About MealFind
      </h2>

      <div className="mt-12 space-y-6 text-[1.0625rem] leading-[1.75] text-ink/85">
        <p>
          Created by two university students with a shared passion for food
          and a simple goal: to make healthy eating more accessible,
          affordable, and enjoyable.
        </p>

        <p>
          Born in university halls, seeing students struggle to find meals
          that fit their budget and knowing what to cook. Healthy eating is
          too often seen as expensive, complicated, or time-consuming, and we
          wanted to change that.
        </p>

        <p>
          Food has always mattered to us: one of us spent years cooking
          professionally before coming to university, the other grew up in a
          family where food, cooking, and hospitality were central. That is
          the standard we hold the recipes to: clear technique, timings that
          are actually realistic, and ingredient data you can trust.
        </p>
      </div>

      {/* The quote sits on its own plane — it drifts with the scroll while the
          paragraphs around it stay put. The drift is its entrance, so it has no
          reveal of its own; fading it in as well just made the drift look like
          the page had not finished loading. */}
      <ParallaxLayer speed={26}>
        <figure className="my-12">
          <blockquote className="border-l-[3px] border-app-green-deep pl-6 sm:pl-8">
            {/* `italic` is explicit: the accent face is loaded italic-only,
                but the Georgia fallback needs telling. */}
            <p className="font-accent text-[1.25rem] leading-[1.6] text-forest italic sm:text-[1.4375rem]">
              Growing up, my Nani would often tell me, &lsquo;healthy body,
              healthy mind.&rsquo; It&rsquo;s a simple phrase, but one that has
              stayed with me. We believe good food is about much more than
              calories or macros. It&rsquo;s about feeling your best, supporting
              your wellbeing, and building habits that help you live a
              healthier, happier life.
            </p>
          </blockquote>
        </figure>
      </ParallaxLayer>

      <div className="space-y-6 text-[1.0625rem] leading-[1.75] text-ink/85">
        <p>
          As the cost of living rises, this challenge extends beyond
          students. More people want to eat well without overspending.
        </p>

        <p>
          Whether the goal is saving money, more protein, more fibre, better
          meal prep, or discovering new meals, MealFind is designed to help,
          combining personalised recipe discovery, nutritional insights, and
          budget-conscious meal planning.
        </p>

        <p>
          We are building it in Lancaster, in the open, with students testing
          it as we go. It is on the App Store now, and what the people using
          it tell us decides what gets built next. The core app will stay free,
          because the people who most need help with a food budget are the
          last people who should be asked to pay for it.
        </p>

        <p>
          We&rsquo;re only getting started, with ambitious plans, but a simple
          mission: a community that makes healthy eating easier, more
          affordable, and more accessible for everyone.
        </p>
      </div>

      <p className="mt-12 text-center font-accent text-[1.375rem] text-forest italic sm:text-[1.625rem]">
        Welcome to MealFind.
      </p>
    </Section>
  );
}
