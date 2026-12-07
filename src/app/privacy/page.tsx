import type { Metadata } from 'next';

import type { LegalSection } from '@/components/sections/LegalPage';
import { LegalPage } from '@/components/sections/LegalPage';
import { ogImage, siteConfig } from '@/lib/site';

const title = 'Privacy policy';
const description =
  'How MealFind collects, uses and protects your personal data, and the rights you have under UK GDPR.';
const url = `${siteConfig.url}/privacy/`;

/**
 * `openGraph` and `twitter` are declared in full rather than partially.
 * Metadata merges *shallowly*, so naming either key here replaces the root
 * layout's object outright — listing only a title would silently drop the OG
 * image, site name and locale from this page's tags.
 */
export const metadata: Metadata = {
  title: 'Privacy',
  description,
  alternates: { canonical: '/privacy/' },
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

/** Who MealFind is (the owners, 2026-12-07): the controller under UK GDPR.
 *  The same in the terms of service. */
const CONTROLLER = {
  company: 'MealFind Ltd',
  address: 'Jandacott, Scrubbets Lane, Tetbury, Gloucestershire, GL8 8YG, United Kingdom',
};

/**
 * The notice itself.
 *
 * This is a legal document: edit the wording only with whoever handles your
 * data protection obligations, and move `EFFECTIVE_DATE` when you do. Clause
 * numbering comes from array order, so reordering is safe, but the `id` values
 * are public anchors — changing one breaks any link pointing at it.
 */
const sections: LegalSection[] = [
  {
    id: 'introduction',
    heading: 'Introduction',
    body: (
      <>
        <p>
          Welcome to MealFind. We respect your privacy and process personal data in
          accordance with the UK GDPR, the Data Protection Act 2018 and, where
          applicable, the EU GDPR.
        </p>
        <p>
          MealFind is run by {CONTROLLER.company}, a company registered in England and
          Wales (&ldquo;MealFind&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), which is
          the controller of your personal data. Our registered office is{' '}
          {CONTROLLER.address}, and you
          can email us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    heading: 'Information we collect',
    body: (
      <>
        <p>We may collect:</p>
        <ul>
          <li>
            Account information: your email address, your password (held only in
            encrypted form by our sign-in provider), your name if you give one, and when
            you agreed to our Terms and this policy.
          </li>
          <li>
            Preferences, including dietary requirements, allergies, cooking level,
            goals, nutrition targets, favourite cuisines and supermarkets.
          </li>
          <li>
            What you do in MealFind: recipes you search for, view, save, rate and cook;
            your meal calendar, trolley and shopping log; the meals you log (your food
            diary); your cooking history and savings; your answers in daily games and
            polls; and the XP you earn.
          </li>
          <li>
            Photos you choose to take or pick: receipts, dishes, and photos you show
            Basil (see &ldquo;AI features and photos&rdquo;).
          </li>
          <li>
            Device and app information: app version, phone platform and model, time
            zone, when you last opened the app, and a notification token if you allow
            notifications.
          </li>
          <li>
            Usage information: how you use the app, such as the screens you open and
            the features you use, unless you switch this off (see &ldquo;Analytics&rdquo;
            below).
          </li>
          <li>Communications you send us, including support messages.</li>
          <li>
            Content you share, including recipes, ratings, a creator profile and anything
            you share with your MealFind family.
          </li>
          <li>
            Subscription and purchase information, if you buy a paid plan (see
            &ldquo;Subscriptions and payments&rdquo; below).
          </li>
          <li>
            Advertising information, such as your device&rsquo;s advertising
            identifier, approximate location and the adverts you see, collected by
            Google when MealFind shows adverts (see &ldquo;Advertising&rdquo;
            below).
          </li>
        </ul>
        <p>
          We do not ask for or collect your precise location, and MealFind does not use
          your microphone.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-your-information',
    heading: 'How we use your information',
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>Provide and improve MealFind.</li>
          <li>Personalise recommendations.</li>
          <li>Save your preferences.</li>
          <li>Provide customer support.</li>
          <li>Maintain security and prevent fraud.</li>
          <li>Analyse performance and develop new features.</li>
          <li>Send service communications.</li>
          <li>
            Send marketing communications only where permitted by law. You may
            unsubscribe at any time.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'legal-basis',
    heading: 'Legal basis',
    body: (
      <>
        <p>
          We process personal data to perform our contract with you (including providing
          a paid plan you have bought), to comply with legal obligations, and to pursue
          our legitimate interests in running, improving and securing MealFind,
          including measuring how the app is used (see &ldquo;Analytics&rdquo;). Where
          the law requires it, we rely on your consent, for example for personalised
          advertising and marketing.
        </p>
        <p>
          Allergies and some dietary requirements can reveal information about your
          health. We use them only to filter and tailor recipes and Basil&rsquo;s
          answers, and only because you chose to give them to us, which is your explicit
          consent. You can change or remove them at any time in the app&rsquo;s
          settings.
        </p>
      </>
    ),
  },
  {
    id: 'ai-features',
    heading: 'AI features and photos',
    body: (
      <>
        <p>
          MealFind uses AI models provided by OpenAI to write recipes, answer your
          questions as Basil, read receipts, give feedback on photos of your cooking,
          estimate what is in a meal you log, help build meal plans and help creators
          write recipes. To do this, our servers send OpenAI what each feature needs:
        </p>
        <ul>
          <li>
            <strong>Writing a recipe:</strong> what you searched for and how many
            servings you asked for.
          </li>
          <li>
            <strong>Chatting with Basil:</strong> your question, the last few messages
            of the conversation, any photo you add, the recipe you are cooking, and
            your dietary requirements and allergies, so that Basil&rsquo;s answers are
            safe for you. Each message is also checked automatically for safety.
          </li>
          <li>
            <strong>Scanning a receipt:</strong> the photo of the receipt.
          </li>
          <li>
            <strong>Feedback on your cooking, and estimating a meal:</strong> the photo,
            and the dish name or note you add.
          </li>
          <li>
            <strong>Building a meal plan:</strong> your budget, nutrition targets and
            which meals to plan. Not your name or account details.
          </li>
          <li>
            <strong>Creators:</strong> the text of a recipe you are listing, and its
            dish name and ingredients if you ask for a picture to be made.
          </li>
        </ul>
        <p>
          <strong>We do not keep your photos or your conversations with Basil.</strong>{' '}
          A photo is sent to OpenAI, read, and not stored by MealFind; a Basil
          conversation is kept only on your phone while it is open. What we keep is the
          result: for example the items from a receipt (held only on your phone, in your
          fridge), or the feedback on a dish (in your account, which you can delete).
          OpenAI processes this information as our service provider, under its own terms
          and privacy policy.
        </p>
        <p>
          Receipts can show details such as the last digits of a card, a name or an
          address. You may want to cover these before taking the photo. From each
          receipt we keep a record of the shop, the date and the items and prices on
          it, with no link to you or your account, to keep MealFind&rsquo;s prices up
          to date.
        </p>
        <p>
          AI-generated responses may be inaccurate and are provided for general
          information only. They should not be considered medical or nutritional
          advice.
        </p>
      </>
    ),
  },
  {
    id: 'recipes-you-create',
    heading: 'Recipes MealFind writes for you',
    body: (
      <p>
        When MealFind writes a new recipe from your search, it is added to
        MealFind&rsquo;s shared recipe library, where other users can find and cook it.
        It is linked to your account by an internal identifier, not your name. If you
        delete your account, the recipe stays in the library with that link removed.
      </p>
    ),
  },
  {
    id: 'families',
    heading: 'Families',
    body: (
      <>
        <p>
          If you start or join a MealFind family (up to five people), the other members
          can see:
        </p>
        <ul>
          <li>The name you type for the family (never your email or account name).</li>
          <li>The recipes you like (not the ones you pass on), and who liked what.</li>
          <li>The family&rsquo;s shared meal calendar, which any member can change.</li>
          <li>
            The family&rsquo;s invite code, and which member&rsquo;s subscription
            covers the family.
          </li>
        </ul>
        <p>
          When you leave or delete your account, your name and likes are removed from
          the family. Meals you added to the shared calendar stay there for the others.
        </p>
      </>
    ),
  },
  {
    id: 'creators',
    heading: 'Creators',
    body: (
      <>
        <p>
          If you apply to the creator programme, we keep your application: your full
          name, email address, phone number and social media accounts, so that we can
          review it and contact you.
        </p>
        <p>
          If you become a creator, your creator profile (your name, bio and social
          links) and the recipes you list, with their photos, are public to MealFind
          users. If you delete your account, your profile and application are deleted;
          recipes you listed stay in the library with your name removed.
        </p>
        <p>
          Creators can see how many people viewed their recipes, as totals that never
          say who.
        </p>
      </>
    ),
  },
  {
    id: 'prices-and-nutrition',
    heading: 'Prices and nutrition',
    body: (
      <p>
        Recipe costs, supermarket prices and nutritional values are estimates and may
        differ due to retailer pricing, promotions, availability and other factors.
        Please verify information before making purchasing or dietary decisions.
      </p>
    ),
  },
  {
    id: 'subscriptions-and-payments',
    heading: 'Subscriptions and payments',
    body: (
      <>
        <p>
          Paid plans are bought and paid for through the app store (currently
          Apple&rsquo;s App Store). The app store takes the payment: we never receive
          your card or bank details.
        </p>
        <p>When you buy or restore a subscription, we receive and keep:</p>
        <ul>
          <li>
            The app store&rsquo;s identifiers for the purchase, which plan it is for,
            when it started and when the current period ends.
          </li>
          <li>
            Whether it is set to renew, is in a free trial, has been cancelled or
            refunded, or has a payment problem.
          </li>
          <li>
            A random identifier we create for your MealFind account and pass to the
            app store with the purchase, so that the purchase can be matched to your
            account and cannot be used by someone else&rsquo;s.
          </li>
        </ul>
        <p>
          We check every purchase directly with the app store before your plan changes.
          The app store also tells our servers when a subscription renews, ends, is
          cancelled or is refunded, and we check once a day for anything we may have
          missed. We use this information only to give you the plan you have paid for,
          to prevent fraud, and to answer questions about your subscription.
        </p>
        <p>
          If you are on the Family plan, the people in your MealFind family can see
          that your subscription covers the family.
        </p>
        <p>
          If you delete your MealFind account, the purchase record is kept without any
          link to you, so that the same App Store account can restore the subscription
          to a new MealFind account. The app store keeps its own records of your
          payments under its own privacy policy.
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
          On the free Basic plan, MealFind may show adverts provided by Google through
          its AdMob service. When it does, Google&rsquo;s software in the app collects:
        </p>
        <ul>
          <li>
            A device identifier: your device&rsquo;s advertising identifier (on an
            iPhone, only if you allow tracking) or another identifier for the app or
            device.
          </li>
          <li>Information about the adverts you see and interact with.</li>
          <li>How you interact with the app, such as taps and video views.</li>
          <li>Your approximate location, worked out from your IP address.</li>
          <li>Diagnostic information, such as crash logs and performance data.</li>
        </ul>
        <p>
          Google and its advertising partners use this to show, measure and improve
          adverts, which may include using it together with information from other
          apps and websites to personalise adverts (&ldquo;tracking&rdquo;). Where the
          law requires it, including in the UK and EEA, we ask for your consent through
          Google&rsquo;s consent message before any advert is requested. On an iPhone,
          your advertising identifier is used only if you allow it when Apple asks
          &ldquo;Allow tracking?&rdquo;. If you do not consent, any adverts you see are
          not personalised.
        </p>
        <p>
          If you are on the Premium or Family plan, including as a member of someone
          else&rsquo;s Family plan, MealFind does not request adverts for you and does
          not show you Google&rsquo;s advertising consent message.
        </p>
        <p>
          You can change your choice at any time: in MealFind, under Settings, then
          &ldquo;Ad privacy&rdquo;; and on an iPhone, under Settings, then Privacy
          &amp; Security, then Tracking.
        </p>
        <p>
          If you choose to watch an advert for a reward, Google confirms to our servers
          that you watched it, and we record the reward against your account for that
          day. These records are deleted with your account.
        </p>
        <p>
          Google&rsquo;s use of this information is governed by its own policies. See{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noreferrer"
          >
            how Google uses information from apps that use its services
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: 'analytics',
    heading: 'Analytics',
    body: (
      <>
        <p>
          MealFind uses Google Analytics for Firebase to understand how the app is used,
          so that we can fix problems and make it better: for example, which features
          and recipes people use, where people get stuck, and how many people view the
          recipes our creators list. This applies to everyone who uses the app,
          including guests, unless they switch it off (see below). Nothing is recorded
          while you are signed out.
        </p>
        <p>
          It records events such as screens opened, recipes viewed, saved and cooked,
          searches (including the words searched for), ratings, and errors. With them
          it records information about your phone and the app, such as the phone&rsquo;s
          model, operating system and language, the app version, your approximate
          location (country and city, worked out from your IP address, which Google
          does not keep), a random identifier for the app on your phone and a random
          identifier for your account.
        </p>
        <p>
          We use this information only to produce statistics that help us run and
          improve MealFind. We do not use it for advertising: it is not used to choose
          or measure adverts, it is not linked to your phone&rsquo;s advertising
          identifier, and Google&rsquo;s advertising features are switched off for it.
          We do not sell it.
        </p>
        <p>
          <strong>Why we can do this.</strong> We rely on our legitimate interest in
          understanding and improving MealFind. Under UK law (the Privacy and Electronic
          Communications Regulations, as amended by the Data (Use and Access) Act 2025),
          storing and reading information on your phone only to produce statistics that
          help us improve our service does not need your consent, as long as we tell you
          about it and you can object simply and free of charge.
        </p>
        <p>
          <strong>How to switch it off.</strong> In MealFind, go to Account, then
          Settings, and turn off &ldquo;Share usage data&rdquo;. Analytics stops on that
          phone straight away, and what the analytics software keeps on the phone is
          cleared. The setting belongs to the phone you change it on, so if you use
          MealFind on more than one phone, turn it off on each. You can also object, or
          ask us to delete the analytics data linked to your account, by emailing us at{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <p>
          The analytics data, the ratings you give meals after cooking them, and
          records of the notifications we send are stored in Google BigQuery, in the
          EU. They are kept after you delete your account, but only with the random
          identifiers described above, which after deletion are no longer connected to
          your email or any other detail of yours.
        </p>
        <p>
          <strong>Recipe views.</strong> Separately from Google Analytics, MealFind
          counts how many people open each recipe each day, to rank recipes such as
          &ldquo;Top recipes&rdquo; and to show creators how many people viewed
          theirs. The app records which account opened which recipe that day; within
          about a day, our servers turn those records into totals and delete them. This
          is part of how the app works, so it is not affected by &ldquo;Share usage
          data&rdquo;.
        </p>
      </>
    ),
  },
  {
    id: 'notifications',
    heading: 'Notifications',
    body: (
      <p>
        If you allow notifications, we store your phone&rsquo;s notification token,
        platform, app version, time zone and when you last opened the app, so that we
        can send notifications at sensible times. Notifications are delivered through
        Expo&rsquo;s push service and Apple or Google. We keep a record of the
        notifications we send you. You can turn notifications off at any time in your
        phone&rsquo;s settings.
      </p>
    ),
  },
  {
    id: 'support-messages',
    heading: 'Support messages',
    body: (
      <p>
        When you contact us from the app, we keep your message, the email address to
        reply to and, only if you choose to include it, your phone&rsquo;s model and
        system version. We use them only to answer you and fix problems, and delete them
        when you delete your account.
      </p>
    ),
  },
  {
    id: 'sharing-your-information',
    heading: 'Sharing your information',
    body: (
      <>
        <p>
          We do not sell your personal information. If you allow personalised adverts,
          Google and its advertising partners receive the advertising information
          described above.
        </p>
        <p>We may share information with trusted service providers such as:</p>
        <ul>
          <li>
            Google (Firebase and Google Cloud), for hosting, our database, sign-in,
            sign-in emails, analytics and security checks
          </li>
          <li>OpenAI, for the AI features described above</li>
          <li>Expo, for delivering notifications</li>
          <li>Apple, for subscriptions and payments</li>
          <li>Google AdMob, for advertising on the Basic plan</li>
          <li>Email and customer support providers</li>
          <li>Where required by law</li>
        </ul>
        <p>
          Some information is also visible to other MealFind users, as described under
          &ldquo;Recipes MealFind writes for you&rdquo;, &ldquo;Families&rdquo; and
          &ldquo;Creators&rdquo;.
        </p>
      </>
    ),
  },
  {
    id: 'international-transfers',
    heading: 'International transfers',
    body: (
      <p>
        Our database and servers are in the EU (Belgium). Some providers, including
        OpenAI and Expo, process information in the United States. Where information
        is transferred outside the UK, we use appropriate safeguards where legally
        required.
      </p>
    ),
  },
  {
    id: 'security',
    heading: 'Security',
    body: (
      <p>
        We use appropriate technical and organisational measures including encryption,
        access controls and monitoring. The app uses Apple&rsquo;s and Google&rsquo;s
        device checks (App Attest, DeviceCheck and Play Integrity) to confirm that
        requests come from a genuine copy of MealFind. However, no system can be
        completely secure.
      </p>
    ),
  },
  {
    id: 'data-retention',
    heading: 'Data retention',
    body: (
      <>
        <p>
          We retain information only as long as necessary. When you delete your account,
          we will delete or anonymise your personal information within a reasonable
          period unless we are legally required to retain it.
        </p>
        <p>After you delete your account, we keep only:</p>
        <ul>
          <li>
            Recipes MealFind wrote for you, and recipes you listed as a creator, with
            the link to you removed.
          </li>
          <li>
            Totals that hold no identifier, such as poll results, like counts and how
            often recipes are opened or cooked.
          </li>
          <li>Prices read from receipts, which were never linked to you.</li>
          <li>
            Analytics, meal ratings and records of notifications sent, with only random
            identifiers (see &ldquo;Analytics&rdquo;).
          </li>
          <li>
            A subscription&rsquo;s purchase record, with the link to you removed (see
            &ldquo;Subscriptions and payments&rdquo;).
          </li>
        </ul>
        <p>
          Some information is kept only on your phone, such as your fridge and draft
          recipes. Deleting your account in the app clears it; deleting your account
          on our website does not, but deleting the app does.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    heading: 'Your rights',
    body: (
      <>
        <p>You may request:</p>
        <ul>
          <li>Access to your data</li>
          <li>Correction of inaccurate information</li>
          <li>Deletion of your data</li>
          <li>Restriction of processing</li>
          <li>
            Object to processing, including analytics, which you can also switch off
            yourself (see &ldquo;Analytics&rdquo; above)
          </li>
          <li>Data portability</li>
          <li>
            Withdrawal of consent where applicable, including for personalised
            advertising (see &ldquo;Advertising&rdquo; above)
          </li>
        </ul>
        <p>
          UK users may also complain to the{' '}
          <a href="https://ico.org.uk/" target="_blank" rel="noreferrer">
            Information Commissioner&rsquo;s Office (ICO)
          </a>{' '}
          if they believe their data protection rights have been infringed.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    heading: 'Children',
    body: (
      <p>
        MealFind is not intended for children under the age of 13 and we do not
        knowingly collect their personal information.
      </p>
    ),
  },
  {
    id: 'cookies',
    heading: 'Cookies',
    body: (
      <>
        <p>We use cookies and similar technologies (including device identifiers) to:</p>
        <ul>
          <li>Keep you signed in.</li>
          <li>Remember your preferences.</li>
          <li>
            Understand how MealFind is used and improve it, which you can switch off
            in the app (see &ldquo;Analytics&rdquo;).
          </li>
          <li>Show and measure adverts, where you have agreed.</li>
        </ul>
        <p>
          You can manage cookies through your browser or device settings where
          applicable.
        </p>
      </>
    ),
  },
  {
    id: 'changes-to-this-policy',
    heading: 'Changes to this policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time. Where appropriate, we
        will notify users of material changes through the app, website or email.
      </p>
    ),
  },
  {
    id: 'contact-us',
    heading: 'Contact us',
    body: (
      <>
        <p>
          If you have any questions or privacy concerns, or wish to exercise your data
          protection rights, please contact us at:
        </p>
        <p>
          <strong>Email:</strong>{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <br />
          <strong>Post:</strong> {CONTROLLER.company}, {CONTROLLER.address}
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title={`${siteConfig.name} privacy policy`}
      summary="What we collect, why we collect it, and what you can ask us to do with it."
      date={EFFECTIVE_DATE}
      appliesTo="the MealFind website and mobile application"
      sections={sections}
    />
  );
}
