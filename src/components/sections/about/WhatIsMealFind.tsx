import { IconCard } from '@/components/ui/IconCard';
import { Section } from '@/components/ui/Section';
import { Heart } from '@/components/ui/icons';

/** "What is MealFind?" — the one-paragraph answer, as a heart-icon card. */
export function WhatIsMealFind() {
  return (
    <Section tone="cream" spacing="tight" width="narrow" aria-labelledby="what-is-heading">
      <IconCard icon={Heart} title="What is MealFind?" titleId="what-is-heading">
        <p>
          MealFind is a recipe app that knows what things cost. Plan your
          week, see the whole shop priced at each supermarket, cook step by
          step with Basil, your sous chef, and watch the nutrition and the
          savings add up, all in one place. It is free to download.
        </p>
      </IconCard>
    </Section>
  );
}
