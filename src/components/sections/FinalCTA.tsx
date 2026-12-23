import { Reveal, RevealItem } from '@/components/motion/Reveal';
import { ScriptAccent } from '@/components/ui/ScriptAccent';
import { Section } from '@/components/ui/Section';
import { AppleLogo, GooglePlayLogo } from '@/components/ui/icons';
import { cn } from '@/lib/cn';
import { isLiveLink, siteConfig } from '@/lib/site';

/**
 * Closing call to action: the two store buttons.
 *
 * A store link is a `#` placeholder until that listing exists — see
 * `siteConfig.links`. Each button lights up on its own once its href is real;
 * until then it renders disabled-looking rather than hidden, so the layout is
 * final. While Google Play has no listing, a line under the buttons gives
 * Android owners something to do other than leave: an email that asks to be
 * told when it lands.
 *
 * The one entrance animation on the site. Every other section is simply there
 * when you reach it (the owners' call, December 2026), so this fading in is the
 * page's last beat and nothing queues up ahead of it.
 *
 * This was "Join the beta" until December 2026, a `mailto:` for early access.
 * The app has been on the App Store since September 2026, so the button is the
 * store's.
 */
export function FinalCTA() {
  const appStoreLive = isLiveLink(siteConfig.links.appStore);
  const googlePlayLive = isLiveLink(siteConfig.links.googlePlay);
  const storesLive = appStoreLive || googlePlayLive;

  return (
    <Section
      id="get-the-app"
      tone="cream"
      spacing="loose"
      aria-labelledby="get-the-app-heading"
    >
      {/* The section's old name. Links to `/#beta` are out in the world. */}
      <span id="beta" aria-hidden className="block" />

      <Reveal stagger>
        <RevealItem>
          <ScriptAccent centered>ready when you are</ScriptAccent>
        </RevealItem>

        <RevealItem>
          <h2
            id="get-the-app-heading"
            className="mt-3 text-center font-display text-[clamp(2.25rem,6.5vw,4.25rem)] leading-[0.98] font-bold tracking-[-0.045em] text-forest"
          >
            Get MealFind.
          </h2>
        </RevealItem>

        <RevealItem>
          <p className="mx-auto mt-5 max-w-md text-center text-[0.9375rem] leading-relaxed text-ink-muted">
            {storesLive
              ? 'Free to download. Plan a few dinners, see what they cost, and tell us what you cook: what people ask for is what we build next.'
              : 'MealFind is nearly ready. Email us and we’ll tell you the day it lands.'}
          </p>
        </RevealItem>

        <RevealItem>
          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-ink-muted/70 uppercase">
              {storesLive ? 'Download now' : 'Coming soon to'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <StoreButton
                href={siteConfig.links.appStore}
                live={appStoreLive}
                logo={<AppleLogo className="size-6" />}
                caption="Download on the"
                store="App Store"
              />
              <StoreButton
                href={siteConfig.links.googlePlay}
                live={googlePlayLive}
                logo={<GooglePlayLogo className="size-[1.35rem]" />}
                caption={googlePlayLive ? 'Get it on' : 'Coming soon to'}
                store="Google Play"
              />
            </div>
          </div>
        </RevealItem>

        <RevealItem>
          {/*
            The address in plain text as well as behind a link: a `mailto:` is
            useless to anyone on webmail without a registered handler, and this
            way it can be copied.
          */}
          <p className="mx-auto mt-9 max-w-xl text-center text-[0.8125rem] leading-relaxed text-ink-muted">
            {appStoreLive && !googlePlayLive && (
              <>
                On Android? MealFind isn&rsquo;t on Google Play yet, but you can{' '}
                <a href={siteConfig.links.webApp} className={LINK_CLASS}>
                  use it online
                </a>
                .{' '}
                <a href={siteConfig.links.notifyEmail} className={LINK_CLASS}>
                  Ask us to tell you
                </a>{' '}
                the day it arrives.
                <br />
              </>
            )}
            Anything else, email us at{' '}
            <a href={`mailto:${siteConfig.email}`} className={LINK_CLASS}>
              {siteConfig.email}
            </a>
          </p>
        </RevealItem>
      </Reveal>
    </Section>
  );
}

const LINK_CLASS =
  'rounded font-medium text-forest underline decoration-forest/25 underline-offset-4 transition-colors duration-200 hover:decoration-forest';

interface StoreButtonProps {
  href: string;
  live: boolean;
  logo: React.ReactNode;
  caption: string;
  store: string;
}

function StoreButton({ href, live, logo, caption, store }: StoreButtonProps) {
  const content = (
    <>
      <span className="shrink-0">{logo}</span>
      <span className="flex flex-col text-left leading-none">
        <span className="text-[0.5625rem] tracking-[0.06em] opacity-70">
          {caption}
        </span>
        <span className="mt-1 text-[0.875rem] font-semibold tracking-[-0.015em]">
          {store}
        </span>
      </span>
    </>
  );

  const className =
    'inline-flex items-center gap-3 rounded-2xl border px-5 py-3 transition-colors duration-200';

  // Until the listing exists there's nothing to link to. A real <a href="#">
  // would promise a destination it can't deliver, so render inert markup and
  // say so to assistive tech instead.
  if (!live) {
    return (
      <span
        className={cn(className, 'cursor-default border-forest/20 text-forest opacity-55')}
        aria-label={`${store}, coming soon`}
      >
        {content}
      </span>
    );
  }

  // Solid, where the placeholder beside it is an outline: a live store is the
  // page's last and main action.
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        className,
        'border-forest bg-forest text-cream shadow-[0_1px_2px_rgb(31_61_43/0.2)]',
        'hover:border-forest-dark hover:bg-forest-dark',
      )}
    >
      {content}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
