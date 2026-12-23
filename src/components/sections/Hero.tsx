'use client';

import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { PhoneMockup } from '@/components/phone/PhoneMockup';
import { PhoneScreenshot, SCREENS } from '@/components/phone/PhoneScreenshot';
import { CTAButton } from '@/components/ui/CTAButton';
import { FloatingLabel } from '@/components/ui/FloatingLabel';
import { ScriptAccent } from '@/components/ui/ScriptAccent';
import { AppleLogo, ArrowRight } from '@/components/ui/icons';
import { isLiveLink, siteConfig } from '@/lib/site';

/**
 * Above-the-fold hero.
 *
 * Nothing here fades in. The hero contains the LCP element, so it is simply
 * there on first paint; the one entrance animation on the site belongs to the
 * closing call to action (`FinalCTA`).
 *
 * Parallax is driven by raw page scroll (`source: 'page'`), not the elements'
 * own viewport intersection. These elements are already in view on load, so
 * element-relative progress would start mid-range and render them
 * pre-displaced. Page mode guarantees they sit exactly where the layout puts
 * them at scroll position 0, then drift apart as you leave.
 *
 * Depth ordering, nearest to furthest: floating labels (largest travel), then
 * the phone, then the headline block (smallest). That inversion, with the
 * foreground moving most, is what sells the sense of layers.
 *
 * The main button goes straight to the App Store, the one store with a listing.
 * Anyone it can't help (Android, a laptop) has "Use it online" beside it, which
 * opens MealFind in the browser.
 */
export function Hero() {
  const appStoreLive = isLiveLink(siteConfig.links.appStore);

  return (
    <section
      className="relative overflow-x-clip pt-32 pb-16 sm:pt-40 sm:pb-24"
      aria-labelledby="hero-heading"
    >
      {/* Soft radial wash behind the phone. Decorative. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[22rem] -z-10 mx-auto h-[34rem] max-w-3xl rounded-full bg-app-green/25 blur-[110px]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Copy block, drifting up gently as it leaves. */}
        <ParallaxLayer source="page" speed={-56} pageRange={[0, 700]}>
          <ScriptAccent centered>{siteConfig.slogan}</ScriptAccent>

          <h1
            id="hero-heading"
            className="text-balance-heading mt-4 text-center font-display text-[clamp(2.75rem,8.5vw,5.25rem)] leading-[0.94] font-bold tracking-[-0.045em] text-forest"
          >
            Good food,
            <br />
            priced right.
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-center text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            Plan your week, see what the whole shop costs at each
            supermarket, and cook it one step at a time with Basil, your
            sous chef. Free on the App Store and in your browser.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {appStoreLive ? (
              <CTAButton href={siteConfig.links.appStore} size="lg" external>
                <AppleLogo className="size-[1.05rem]" />
                Download on the App Store
              </CTAButton>
            ) : (
              <CTAButton href={siteConfig.links.getApp} size="lg">
                Get the app
              </CTAButton>
            )}
            <CTAButton href={siteConfig.links.webApp} variant="secondary" size="lg">
              Use it online
            </CTAButton>
            <CTAButton href="#how-it-works" variant="ghost" size="lg">
              See what it does
              <ArrowRight className="size-4" />
            </CTAButton>
          </div>
        </ParallaxLayer>

        {/* Phone + floating labels */}
        <div className="relative mt-12 flex justify-center sm:mt-14">
          <ParallaxLayer source="page" speed={-88} pageRange={[0, 900]}>
            <PhoneMockup
              className="w-[256px] sm:w-[296px]"
              label={SCREENS.home.label}
            >
              <PhoneScreenshot src={SCREENS.home.src} priority />
            </PhoneMockup>
          </ParallaxLayer>

          {/* Floating callouts. Nearest layer, so they travel furthest.
              Hidden below `sm`: at phone widths they would cover the screen. */}
          <ParallaxLayer
            source="page"
            speed={-150}
            drift={26}
            pageRange={[0, 900]}
            className="pointer-events-none absolute top-[14%] right-[calc(50%-13.5rem)] hidden sm:block lg:right-[calc(50%-17rem)]"
          >
            <FloatingLabel
              chrome
              leading={<span className="size-1.5 rounded-full bg-app-green-deep" />}
            >
              Basil, your sous chef
            </FloatingLabel>
          </ParallaxLayer>

          <ParallaxLayer
            source="page"
            speed={-118}
            drift={-22}
            pageRange={[0, 900]}
            className="pointer-events-none absolute bottom-[24%] left-[calc(50%-14rem)] hidden sm:block lg:left-[calc(50%-17.5rem)]"
          >
            <FloatingLabel chrome leading={<span aria-hidden>&pound;</span>}>
              Priced at {siteConfig.retailers.length} supermarkets
            </FloatingLabel>
          </ParallaxLayer>
        </div>

        {/* Retailer strip */}
        <div className="mt-14 flex flex-col items-center gap-3 sm:mt-16">
          <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-ink-muted/70 uppercase">
            Comparing prices across
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {siteConfig.retailers.map((retailer) => (
              <li
                key={retailer}
                className="font-display text-[0.9375rem] font-semibold tracking-[-0.02em] text-forest/35"
              >
                {retailer}
              </li>
            ))}
          </ul>
          <p className="text-[0.75rem] text-ink-muted/70">
            More supermarkets as we add them.
          </p>
        </div>
      </div>
    </section>
  );
}
