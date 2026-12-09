import Image from 'next/image';

/**
 * The size of every file in `/public/screens/`: iPhone screenshots (1206x2622)
 * scaled to 780 wide, a little over 2x the widest frame on the site.
 *
 * `<PhoneMockup>` cuts its screen to this same shape, so a screenshot fills it
 * edge to edge with nothing cropped. Change the two together: when the screen
 * was a different shape from the shots, they were scaled up to cover it and
 * lost a strip down each side.
 */
export const SCREEN_SIZE = { width: 780, height: 1696 } as const;

/**
 * A real screenshot of the app, sized to fill a `<PhoneMockup>` screen.
 *
 * The screenshots include iOS's own status bar, which is why the frame keeps
 * drawing its dynamic island on top: on a real device the island sits in the
 * gap the status bar leaves in the middle, so the two compose into the picture
 * of a phone rather than fighting each other.
 *
 * `alt=""` throughout — `<PhoneMockup>` carries the accessible description for
 * the whole device, and the screenshot inside it is a detail of that, not a
 * separate thing to announce.
 */
export function PhoneScreenshot({
  src,
  priority = false,
}: {
  /** Path under `/screens/`. */
  src: string;
  /** Set on the hero screenshot only — it's part of the LCP. */
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={SCREEN_SIZE.width}
      height={SCREEN_SIZE.height}
      // The frame is at most ~340px wide, and never more than half the viewport
      // on the layouts that show two.
      sizes="(max-width: 640px) 80vw, 340px"
      className="size-full object-cover"
      priority={priority}
    />
  );
}

/**
 * The screens the marketing pages show, in one place so a re-export only has to
 * be renamed once. Descriptions are the frame's accessible label — they say
 * what the screen shows, not "a screenshot of the app".
 *
 * Shot on version 1.4.0, December 2026. The Account tab was shot too and left
 * out on purpose: it shows the signed-in email address.
 */
export const SCREENS = {
  home: {
    src: '/screens/home.jpg',
    label:
      'The MealFind home screen: Spaghetti bolognaise as the meal of the week, an “Ask Basil anything” bar, buttons for the plan builder and the fridge, and a row of top recipes for you that starts with Boston Baked Beans at 28g of protein.',
  },
  search: {
    src: '/screens/search.jpg',
    label:
      'The MealFind search screen: a search bar with a filter button, over a list of recently cooked recipes that runs from Minestrone Soup to Chicken Chow Mein with Crispy Noodles.',
  },
  buildPlan: {
    src: '/screens/build-plan.jpg',
    label:
      'The first of the plan builder’s eight questions, “How long are you planning for?”, with 1 week chosen out of 3 days, 1 week and 2 weeks, starting tomorrow.',
  },
  addToPlan: {
    src: '/screens/add-to-plan.jpg',
    label:
      'Adding Chickpea curry to the MealFind calendar: a servings stepper set to 2, and a chart of the price of each serving at the till, £6.32 for two and falling as the servings go up to ten.',
  },
  shoppingList: {
    src: '/screens/shopping-list.jpg',
    label:
      'A MealFind shopping list priced by supermarket: tabs for Cheapest, Tesco, Aldi and ASDA, a note that Sainsbury’s is cheapest, £17.26 estimated at the till, and the list grouped by aisle with the pack to pick up for each ingredient of Creole Jambalaya.',
  },
  cookMode: {
    src: '/screens/cook-mode.jpg',
    label:
      'MealFind’s cook mode on step 1 of 5 of a salt cod recipe: one instruction on the screen, Basil the sous chef chopping vegetables beneath it, and a Next step button.',
  },
  analytics: {
    src: '/screens/analytics.jpg',
    label:
      'The MealFind Analytics screen: a fibre goal at 13g of 15g a day, a Learn to cook card at Level 1 with a seasonality quiz up next and a button to get Basil’s feedback on a dish, and a macros ring showing 406 kcal.',
  },
  fridge: {
    src: '/screens/fridge-receipt.jpg',
    label:
      'The MealFind fridge with its “Scan a receipt” sheet open: take a photo of a receipt, choose one, or enter the items by hand.',
  },
} as const;
