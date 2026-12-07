import type { Metadata } from 'next';
import Link from 'next/link';

import type { LegalAside, LegalSection } from '@/components/sections/LegalPage';
import { LegalPage } from '@/components/sections/LegalPage';
import { ogImage, siteConfig } from '@/lib/site';

const title = 'Terms of service';
const description =
  'The terms that apply when you use the MealFind app, website and related services.';
const url = `${siteConfig.url}/terms/`;

/**
 * `openGraph` and `twitter` are declared in full rather than partially.
 * Metadata merges *shallowly*, so naming either key here replaces the root
 * layout's object outright — listing only a title would silently drop the OG
 * image, site name and locale from this page's tags.
 */
export const metadata: Metadata = {
  title: 'Terms',
  description,
  alternates: { canonical: '/terms/' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url,
    siteName: siteConfig.name,
    title: `${title} - ${siteConfig.name}`,
    description,
    images: [ogImage(`${siteConfig.name}: good food, priced right.`)],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.twitter,
    creator: siteConfig.twitter,
    title: `${title} - ${siteConfig.name}`,
    description,
    images: ['/og.png'],
  },
};

const EFFECTIVE_DATE = '7 December 2026';

/** Who MealFind is, as the law asks a seller to say (the owners, 2026-12-07).
 *  The same in the privacy policy, which names it as the controller. A
 *  company's website must also show its registered number: add it beside the
 *  name when it is known. */
const TRADER = {
  company: 'MealFind Ltd',
  address: 'Jandacott, Scrubbets Lane, Tetbury, Gloucestershire, GL8 8YG, United Kingdom',
};

/** Unnumbered lead-in — the terms proper start at clause 1. */
const welcome: LegalAside = {
  id: 'welcome',
  heading: 'Welcome',
  body: (
    <>
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the MealFind
        mobile application, website, and related services (collectively, the
        &ldquo;Service&rdquo;).
      </p>
      <p>
        By creating an account or using MealFind, you agree to be bound by these
        Terms. If you do not agree, you should not use the Service.
      </p>
    </>
  ),
};

/**
 * The terms themselves.
 *
 * This is a legal document: edit the wording only with whoever handles your
 * legal obligations, and move `EFFECTIVE_DATE` when you do. Clause numbering
 * comes from array order, so reordering is safe — but these clauses cross-refer
 * to each other by number in the wild (support replies, app copy), and the `id`
 * values are public anchors, so treat both as stable once published.
 */
const sections: LegalSection[] = [
  {
    id: 'about-mealfind',
    heading: 'About MealFind',
    body: (
      <>
        <p>
          MealFind is a platform that helps users discover recipes, compare
          supermarket prices, receive recipe recommendations, and access related food
          and cooking features.
        </p>
        <p>
          MealFind is run by {TRADER.company}, a company registered in England and Wales
          (&ldquo;MealFind&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). Our registered
          office is {TRADER.address}, and you can email us at{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <p>We may update or improve the Service at any time.</p>
      </>
    ),
  },
  {
    id: 'eligibility',
    heading: 'Eligibility',
    body: (
      <>
        <p>
          You must be at least the minimum age required to enter into a legally
          binding agreement in your country of residence to use MealFind.
        </p>
        <p>
          If you are under that age, you may only use MealFind with the permission of
          a parent or legal guardian.
        </p>
      </>
    ),
  },
  {
    id: 'your-account',
    heading: 'Your account',
    body: (
      <>
        <p>You are responsible for:</p>
        <ul>
          <li>Keeping your login details secure.</li>
          <li>Providing accurate account information.</li>
          <li>Updating your information if it changes.</li>
          <li>All activity that occurs under your account.</li>
        </ul>
        <p>
          You must notify us immediately if you believe your account has been accessed
          without your permission.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use',
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Break any applicable laws.</li>
          <li>Attempt to gain unauthorised access to MealFind.</li>
          <li>Interfere with the operation or security of the Service.</li>
          <li>Upload viruses or malicious software.</li>
          <li>
            Use automated systems to scrape or copy data without our permission.
          </li>
          <li>Impersonate another person.</li>
          <li>
            Post content that is unlawful, abusive, threatening, defamatory,
            discriminatory, or infringes another person&rsquo;s rights.
          </li>
        </ul>
        <p>We may suspend or terminate accounts that violate these Terms.</p>
      </>
    ),
  },
  {
    id: 'user-content',
    heading: 'User content',
    body: (
      <>
        <p>
          If you submit recipes, reviews, comments, ratings, photographs, or other
          content to MealFind, you:
        </p>
        <ul>
          <li>Confirm that you own the content or have permission to share it.</li>
          <li>
            Grant MealFind a worldwide, non-exclusive, royalty-free licence to host,
            display, reproduce, adapt, and use that content for operating, improving,
            promoting, and developing the Service.
          </li>
          <li>Remain the owner of your content.</li>
        </ul>
        <p>
          When MealFind writes a recipe for you from your search, that recipe becomes
          part of MealFind&rsquo;s shared recipe library, where other users can find and
          cook it.
        </p>
        <p>
          We reserve the right to remove content that violates these Terms or
          applicable law.
        </p>
      </>
    ),
  },
  {
    id: 'recipe-and-nutritional-information',
    heading: 'Recipe and nutritional information',
    body: (
      <>
        <p>
          MealFind provides recipe suggestions, cooking guidance, nutritional
          estimates, and supermarket price comparisons for informational purposes
          only.
        </p>
        <p>Although we aim for accuracy, we cannot guarantee that:</p>
        <ul>
          <li>Recipes are error-free.</li>
          <li>Nutritional values are exact.</li>
          <li>Ingredient availability is accurate.</li>
          <li>Prices remain current.</li>
          <li>Allergy information is complete.</li>
        </ul>
        <p>
          You are responsible for checking ingredients, allergens, cooking
          instructions, and prices before purchasing or consuming food.
        </p>
      </>
    ),
  },
  {
    id: 'price-comparison',
    heading: 'Price comparison',
    body: (
      <>
        <p>Prices displayed within MealFind may change without notice.</p>
        <p>
          Supermarkets determine their own pricing, promotions, availability, and
          stock levels. MealFind cannot guarantee that displayed prices will match
          those available in-store or online at the time of purchase.
        </p>
      </>
    ),
  },
  {
    id: 'artificial-intelligence-features',
    heading: 'Artificial intelligence features',
    body: (
      <>
        <p>
          MealFind may use artificial intelligence to provide recipe recommendations,
          cooking advice, substitutions, and other features.
        </p>
        <p>
          AI-generated responses may occasionally be inaccurate or incomplete and
          should not be relied upon as professional dietary, nutritional, or medical
          advice.
        </p>
      </>
    ),
  },
  {
    id: 'subscriptions',
    heading: 'Subscriptions and payments',
    body: (
      <>
        <p>
          MealFind has a free plan (Basic) and two paid plans, which renew
          automatically each month until you cancel:
        </p>
        <ul>
          <li>
            <strong>Premium</strong>: &pound;6.99 per month.
          </li>
          <li>
            <strong>Family</strong>: &pound;12.99 per month, for up to five people in
            one MealFind family.
          </li>
        </ul>
        <p>Both paid plans are free of adverts (see &ldquo;Advertising&rdquo;).</p>
        <p>
          These are the UK prices, including VAT. In other countries the price is set
          in your local currency by the app store. The price that applies to you is the
          one shown in the app and by the app store before you confirm the purchase.
          The features each plan includes are listed on the Subscription plan page in
          the app.
        </p>
        <p>
          <strong>Buying through the app store.</strong> Subscriptions are sold and
          billed by the app store you buy through (currently Apple&rsquo;s App Store),
          under that store&rsquo;s own terms as well as these Terms. Payment is
          charged to your App Store account when you confirm the purchase. We never
          see or store your card details.
        </p>
        <p>
          <strong>Automatic renewal.</strong> Your subscription renews automatically
          for another month unless you turn off automatic renewal at least 24 hours
          before the end of the current period. Your account is charged for the
          renewal within the 24 hours before the current period ends. If a renewal
          payment fails, the app store may try again for a time, and you may keep
          access while it does.
        </p>
        <p>
          <strong>Free trial.</strong> Where a free trial is offered (currently
          7 days), it is shown before you confirm. Apple allows one free trial per Apple
          Account across both paid plans. Unless you cancel at least 24 hours before the
          trial ends, it turns into a paid subscription and you are charged the monthly
          price.
        </p>
        <p>
          <strong>Cancelling.</strong> You can cancel at any time in your App Store
          account settings (on iPhone: Settings, then your name, then Subscriptions),
          or through &ldquo;Manage subscription&rdquo; in the app. Cancelling stops
          the next renewal; you keep your plan until the end of the period you have
          paid for. <strong>Deleting the app, or deleting your MealFind account, does
          not cancel your subscription.</strong> Only the app store can do that.
        </p>
        <p>
          <strong>Refunds.</strong> Payments are taken by the app store, so refunds are
          handled by the app store under its own policies. For Apple, you can request
          one at{' '}
          <a href="https://reportaproblem.apple.com/" target="_blank" rel="noreferrer">
            reportaproblem.apple.com
          </a>
          . If a payment is refunded, the plan it paid for ends. Nothing in these Terms
          affects your statutory rights as a consumer.
        </p>
        <p>
          <strong>Your subscription and your MealFind account.</strong> A subscription
          belongs to the MealFind account you were signed in to when you bought it, and
          cannot be moved to a different MealFind account. If you delete your MealFind
          account, you can restore an active subscription to a new account with
          &ldquo;Restore&rdquo; on the Subscription plan page, while signed in to the
          same App Store account.
        </p>
        <p>
          <strong>Family plan.</strong> The Family plan is shared through
          MealFind&rsquo;s own family feature, not Apple&rsquo;s Family Sharing. Up to
          four other people can join the subscriber&rsquo;s MealFind family with an
          invite code. Everyone in the family has the Family plan&rsquo;s features
          while the subscriber&rsquo;s subscription is active and the subscriber stays
          in the family. If the subscription ends, or the subscriber leaves the family,
          the other members go back to whatever plan they have themselves (Basic,
          unless they pay for a plan of their own). The family&rsquo;s owner can
          remove members, and any member can leave.
        </p>
        <p>
          <strong>Changes to plans and prices.</strong> We may change the features
          included in each plan. If a change significantly reduces what a paid plan
          includes, we will tell you in advance so you can cancel before your next
          renewal. If we raise a price, the app store will tell you before it applies
          and, where its rules require, ask for your agreement.
        </p>
      </>
    ),
  },
  {
    id: 'advertising',
    heading: 'Advertising',
    body: (
      <>
        <p>
          MealFind may show advertising provided by Google on the free Basic plan.
          Adverts are labelled as adverts. We are not responsible for the products or
          services advertised, or for the advertisers&rsquo; websites.
        </p>
        <p>
          The Premium and Family plans are free of adverts, for everyone they cover,
          including every member of a Family plan. If your paid plan ends, you return to
          the Basic plan and may see adverts again.
        </p>
        <p>
          On the Basic plan, we may offer optional rewards, such as extra recipe
          generations or chat messages, for choosing to watch an advert. Rewards have no
          cash value, cannot be transferred, are subject to daily limits, and may be
          changed or withdrawn at any time.
        </p>
        <p>
          How advertising uses your information, and how to choose personalised or
          non-personalised adverts, is explained in our{' '}
          <Link href="/privacy#advertising">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'families',
    heading: 'Families',
    body: (
      <>
        <p>
          A MealFind family is up to five people who share a meal calendar and see each
          other&rsquo;s liked recipes. You join one with an invite code from a member.
          Codes expire after seven days, and stop working when anyone leaves the
          family.
        </p>
        <p>
          Everyone in a family can see the name you use in it and the recipes you like,
          and any member can add to or change the shared calendar. Only invite people
          you know. The family&rsquo;s owner can remove members, and you can leave a
          family at any time.
        </p>
      </>
    ),
  },
  {
    id: 'creator-programme',
    heading: 'Creator programme',
    body: (
      <>
        <p>
          If you are accepted as a creator, you can publish recipes in MealFind under
          your creator name, with a public profile. Your recipes, their photos and your
          profile can be seen by any MealFind user. The &ldquo;User content&rdquo;
          clause above applies to everything you publish.
        </p>
        <p>
          You are responsible for the accuracy of your recipes, including their
          ingredients and allergens. MealFind does not pay creators unless we have
          agreed otherwise in writing. We may decline an application, and we may remove
          a recipe or end a creator&rsquo;s access at any time, for example if a recipe
          is unsafe, inaccurate or breaks these Terms.
        </p>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual property',
    body: (
      <>
        <p>
          MealFind, including its name, branding, logos, software, design, graphics,
          databases, and original content, is owned by MealFind or its licensors and
          is protected by applicable intellectual property laws.
        </p>
        <p>
          You may not copy, distribute, modify, reverse engineer, or commercially
          exploit any part of the Service without our written permission.
        </p>
      </>
    ),
  },
  {
    id: 'third-party-services',
    heading: 'Third-party services',
    body: (
      <>
        <p>
          MealFind may include links to third-party websites, supermarkets, retailers,
          or services.
        </p>
        <p>
          We are not responsible for the content, products, pricing, or privacy
          practices of third parties.
        </p>
        <p>
          Your use of third-party services is governed by their own terms and
          policies.
        </p>
      </>
    ),
  },
  {
    id: 'availability',
    heading: 'Availability',
    body: (
      <>
        <p>
          We aim to keep MealFind available at all times but cannot guarantee
          uninterrupted access.
        </p>
        <p>We may:</p>
        <ul>
          <li>Update the Service.</li>
          <li>Modify features.</li>
          <li>Remove features.</li>
          <li>Perform maintenance.</li>
          <li>Temporarily suspend access where necessary.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'limitation-of-liability',
    heading: 'Limitation of liability',
    body: (
      <>
        <p>
          To the fullest extent permitted by law, MealFind shall not be liable for any
          indirect, incidental, consequential, special, or punitive damages arising
          from your use of the Service.
        </p>
        <p>
          Nothing in these Terms limits liability where such limitation is prohibited
          by law, including liability for fraud, fraudulent misrepresentation, or
          death or personal injury caused by negligence.
        </p>
      </>
    ),
  },
  {
    id: 'indemnity',
    heading: 'Indemnity',
    body: (
      <>
        <p>
          You agree to indemnify and hold MealFind harmless from claims, losses,
          damages, liabilities, and expenses arising from:
        </p>
        <ul>
          <li>Your misuse of the Service.</li>
          <li>Your violation of these Terms.</li>
          <li>Your infringement of another person&rsquo;s rights.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'suspension-and-termination',
    heading: 'Suspension and termination',
    body: (
      <>
        <p>We may suspend or terminate your account if:</p>
        <ul>
          <li>You breach these Terms.</li>
          <li>Your activity threatens the security or operation of MealFind.</li>
          <li>We are required to do so by law.</li>
        </ul>
        <p>You may stop using MealFind and delete your account at any time.</p>
      </>
    ),
  },
  {
    id: 'privacy',
    heading: 'Privacy',
    body: (
      <p>
        Your use of MealFind is also governed by our{' '}
        <Link href="/privacy">Privacy Policy</Link>, which explains how we collect,
        use, and protect your personal information.
      </p>
    ),
  },
  {
    id: 'changes-to-these-terms',
    heading: 'Changes to these terms',
    body: (
      <>
        <p>We may update these Terms from time to time.</p>
        <p>
          If we make significant changes, we will notify users through the app or by
          email where appropriate. Continued use of MealFind after the updated Terms
          take effect constitutes acceptance of the revised Terms.
        </p>
      </>
    ),
  },
  {
    id: 'governing-law',
    heading: 'Governing law',
    body: (
      <>
        <p>These Terms are governed by the laws of England and Wales.</p>
        <p>
          Any disputes arising from these Terms or your use of MealFind shall be
          subject to the exclusive jurisdiction of the courts of England and Wales,
          unless applicable consumer protection laws provide otherwise.
        </p>
      </>
    ),
  },
  {
    id: 'contact-us',
    heading: 'Contact us',
    body: (
      <>
        <p>
          If you have any questions regarding these Terms, please contact us:
        </p>
        <p>
          <strong>{TRADER.company}</strong>
          <br />
          <strong>Registered office:</strong> {TRADER.address}
          <br />
          <strong>Email:</strong>{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </>
    ),
  },
];

/** Plain-English recap. Unnumbered — the clauses above are what binds. */
const summary: LegalAside = {
  id: 'summary',
  heading: 'Summary',
  body: (
    <>
      <p>By using MealFind, you agree to:</p>
      <ul>
        <li>Use the app responsibly and lawfully.</li>
        <li>Keep your account secure.</li>
        <li>Respect the rights of other users.</li>
        <li>
          Understand that paid plans renew every month until you cancel them through
          the app store, and that deleting the app or your account does not cancel
          them.
        </li>
        <li>
          Understand that recipes, prices, nutritional information, and AI-generated
          content are provided for general information and may not always be
          completely accurate.
        </li>
        <li>
          Accept that MealFind may improve, modify, or discontinue features over time.
        </li>
      </ul>
    </>
  ),
};

export default function TermsPage() {
  return (
    <LegalPage
      title={`${siteConfig.name} terms of service`}
      summary="The agreement between you and MealFind when you use the app or this site."
      date={EFFECTIVE_DATE}
      appliesTo="the MealFind website, mobile application and related services"
      preamble={welcome}
      sections={sections}
      closing={summary}
    />
  );
}
