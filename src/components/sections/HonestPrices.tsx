import { ScriptAccent } from '@/components/ui/ScriptAccent';
import { Section } from '@/components/ui/Section';

/**
 * "The price you'd pay at the till" — the pricing methodology, explained on
 * the marketing site rather than buried in the app.
 *
 * This is the section that earns the rest of the page. A recipe needs 50g of
 * butter and the shop sells 250g, and a price list that charges you for a
 * fifth of a block is quoting a number nobody can pay. The app prices the
 * whole pack everywhere (the recipe page, the calendar's servings chart, the
 * shopping list), so the site says so, and says where the figures are soft.
 *
 * Until December 2026 this read "Two numbers, and both of them true": the app
 * then showed a second, share-of-the-pack price beside the till one. It no
 * longer does, so neither does this.
 *
 * Deliberately not a claim about being cheapest — it's a claim about being
 * straight with people, which is the one competitors can't copy by dropping a
 * price.
 */
export function HonestPrices() {
  return (
    <Section tone="cream" aria-labelledby="prices-heading">
      <ScriptAccent centered>no funny business</ScriptAccent>

      <h2
        id="prices-heading"
        className="text-balance-heading mx-auto mt-3 max-w-3xl text-center font-display text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.04] font-bold tracking-[-0.04em] text-forest"
      >
        The price you&rsquo;d pay at the till.
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-center text-[0.9375rem] leading-relaxed text-ink-muted">
        Your recipe needs 50g of butter. The shop sells it in 250g blocks.
        Nobody can buy a fifth of a block, so MealFind prices the whole
        one, at every supermarket it compares.
      </p>

      <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
        <li className="h-full">
          <PriceCard
            label="Estimated at the till"
            body="The total is for packs you can actually buy, and every line names the one to pick up, so the number on your list is the number to expect at the checkout."
          />
        </li>
        <li className="h-full">
          <PriceCard
            label="Each serving"
            body="Share that total between the plates it fills and you have the price of a serving. Cook for more and it usually falls, because less of each pack is left over."
          />
        </li>
      </ul>

      <p className="mx-auto mt-10 max-w-xl text-center text-[0.8125rem] leading-relaxed text-ink-muted/80">
        Shelf prices move and offers come and go, so every figure is an
        estimate. Your list says how much of the shop it could price, and
        marks the lines it had to estimate.
      </p>
    </Section>
  );
}

function PriceCard({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex h-full flex-col rounded-card border border-line/70 bg-paper p-7 shadow-card">
      <p className="font-display text-[1.0625rem] font-semibold tracking-[-0.015em] text-forest">
        {label}
      </p>
      <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-muted">{body}</p>
    </div>
  );
}
