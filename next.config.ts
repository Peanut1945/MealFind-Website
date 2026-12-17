import type { NextConfig } from 'next';

/**
 * The site is served from the root of its own domain (mealfind.co.uk), so
 * there is deliberately no `basePath` / `assetPrefix` here.
 *
 * ⚠️ Do not reintroduce them. They were added when the site lived at the
 * GitHub Pages project URL (`peanut1945.github.io/MealFind-Website/`), and
 * they are baked into the HTML at build time: with a base path set, every
 * stylesheet, script and image is emitted as `/MealFind-Website/...`, which
 * 404s at the domain root and leaves the page unstyled with broken images.
 * A sub-path build is only ever correct if the site is actually served from
 * that sub-path.
 */
/** True only inside App Hosting's build — the variable is set in apphosting.yaml. */
const FOR_APP_HOSTING = process.env.MEALFIND_BUILD_TARGET === 'apphosting';

/**
 * ─── The web app ────────────────────────────────────────────────────────────
 *
 * The MealFind app, built for a browser, is served from its own Firebase
 * Hosting site (APP_SITE) and deployed from the app's repository. People reach
 * it through THIS site: its path here is forwarded there, so it lives at
 * mealfind.co.uk/<path>/ without a line of it living in this repo, and an app
 * update never needs a website release.
 *
 * WHICH PATH IS NOT WRITTEN HERE, ON PURPOSE. This repository is public and
 * the app's address is not published, so the rule names a shape, not a path:
 * any address whose first part is eight lowercase letters and digits
 * (APP_PATH), and which is not a page of this site, is passed on to the same
 * address on the app's site. The app answers at its own path; anything else of
 * that shape gets that site's "not found". Knowing the shape (or APP_SITE)
 * tells nobody the path.
 *
 * No headers are set for it here: the app's site sends its own (noindex, so
 * search engines leave it out, and no-referrer), and a header rule of this
 * shape would also land on any eight-character page this site adds later.
 *
 * This site's own pages always win: these are ordinary rewrites, which Next.js
 * only tries once no page or public file matches. So a future page with an
 * eight-character address still works, with nothing to change here.
 */
const APP_SITE = 'https://mealfind-w-d9ddxz9m.web.app';
/** The first part of the app's address: eight lowercase letters and digits. */
const APP_PATH = '/:app([a-z0-9]{8})';

/**
 * The Storage bucket the app reads its price sheet and seasonal sheet from.
 * A browser may not read a file from another site unless that site allows it,
 * and the bucket allows nobody, so the app asks for those two files at its own
 * address (`<path>/__fs/<object>`) and this site passes the request on. The
 * file's download token travels with it; nothing is readable this way that was
 * not already.
 */
const APP_FILES = 'https://firebasestorage.googleapis.com/v0/b/vinapp-951d6.firebasestorage.app/o';
/**
 * WHICH files, and only these: one file in the price sheet's folder or in the
 * seasonal sheet's, as Storage names an object in an address (the folder, an
 * encoded slash, the file, and no second slash). Not the whole bucket.
 *
 * Whatever is passed on is served from THIS domain, with whatever type the
 * file was stored as, so it is kept to the two folders that hold nothing but
 * sheets uploaded by hand. A new folder the app needs to read is added here,
 * by name.
 */
const APP_FILE_NAMES = '(?:ingredientPrices|Seasonal)%2[Ff](?:(?!%2[Ff])[^/])+';

const nextConfig: NextConfig = {
  /**
   * Two build targets from one codebase:
   *
   * - Default: a fully static `out/`, for `firebase deploy --only hosting`
   *   (vinapp-951d6.web.app).
   * - App Hosting (backend `mealfindweb`, which is what mealfind.co.uk points
   *   at, auto-built from `main`): a `standalone` server, the only thing its
   *   adapter can package.
   *
   * ⚠️ `output` takes a single value, and App Hosting cannot take `'export'`.
   * It fails in a genuinely misleading way: the compile step reports success,
   * then the adapter dies on `ENOENT: .next/standalone/.next/routes-manifest.json`
   * and the domain silently stays on the last good build. That is what froze
   * mealfind.co.uk on the 8 Aug 2026 build until this switch existed.
   */
  output: FOR_APP_HOSTING ? 'standalone' : 'export',

  images: {
    // Required by `output: 'export'` — there is no server to optimise on.
    // Screenshots are served exactly as they ship in `public/screens/`, so
    // export them at 2x the size they render at.
    unoptimized: true,
  },

  // Canonical URLs carry a trailing slash (`/about/`), and `/about` 301s to it.
  // Kept from the static-export era so existing links and indexed URLs don't
  // move; changing it now would 301 every crawled URL to a new address.
  trailingSlash: true,

  reactStrictMode: true,

  experimental: {
    /*
     * `framer-motion` is a barrel: `import { motion } from 'framer-motion'`
     * pulls the package's whole entry graph into whichever chunk needs it, and
     * the bundler can only drop what it proves unreachable. This rewrites those
     * named imports to their individual modules first, so the parts the site
     * never touches (drag, layout projection, the SVG path helpers) aren't
     * dragged in behind the parts it does.
     *
     * Nothing about the import statements themselves changes — this is purely a
     * build-time rewrite.
     */
    optimizePackageImports: ['framer-motion'],
  },

  /*
   * Firebase Hosting does these two in firebase.json. A server build never sees
   * firebase.json, so they are repeated here — and only for that build, because
   * a static export doesn't support rewrites or headers.
   */
  ...(FOR_APP_HOSTING
    ? {
        async rewrites() {
          return [
            // One static page answers every shared recipe id — see src/app/r/page.tsx.
            // The trailing slash is required under `trailingSlash: true`.
            { source: '/r/:path+/', destination: '/r/' },
            // The web app's two data files, passed on to Storage (APP_FILES
            // above). First, so the rules below don't send it to the app.
            { source: `${APP_PATH}/__fs/:object(${APP_FILE_NAMES})`, destination: `${APP_FILES}/:object` },
            // The web app itself, passed on to its own site at the same path
            // (APP_SITE above). Three shapes of address, because of
            // `trailingSlash`: its front page, its pages (which this site gives
            // a trailing slash, as it does its own), and its files (which have
            // an extension, so are left without one).
            { source: `${APP_PATH}/`, destination: `${APP_SITE}/:app/` },
            { source: `${APP_PATH}/:rest*/`, destination: `${APP_SITE}/:app/:rest*/` },
            { source: `${APP_PATH}/:rest*`, destination: `${APP_SITE}/:app/:rest*` },
          ];
        },
        async headers() {
          // iOS ignores the association file unless it is served as JSON — see
          // the matching block in firebase.json.
          return [
            {
              // No page is meant to sit inside another site's frame, the
              // delete-account form least of all — as firebase.json says.
              source: '/:path*',
              headers: [
                { key: 'X-Frame-Options', value: 'DENY' },
                { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
              ],
            },
            {
              source: '/.well-known/apple-app-site-association',
              headers: [
                { key: 'Content-Type', value: 'application/json' },
                { key: 'Cache-Control', value: 'public, max-age=300' },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
