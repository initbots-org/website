/**
 * Base-path discipline.
 *
 * The site is served from a subpath today (`/website` on GitHub Pages) and
 * will move to a bare domain later. Every internal path must therefore be
 * built through `href()` — a literal `href="/docs"` works in dev and 404s in
 * production, silently, which is the most likely way this project breaks.
 *
 * Rules:
 *   - No `href="/..."` in any `.astro` file.
 *   - Images live in `src/assets/` so Astro rewrites their URLs itself.
 *   - Anything in `public/` is referenced only through `href()`.
 *
 * Moving to a real domain becomes: delete `base`, change `site`. Nothing else.
 */

const BASE = import.meta.env.BASE_URL;

/** Build an internal URL that survives the base path. */
export const href = (path: string): string => {
  const base = BASE.replace(/\/$/, '');
  const rest = path.replace(/^\//, '');
  return rest ? `${base}/${rest}` : `${base}/`;
};

/** Supported locales. `root` is English and serves without a prefix. */
export type Locale = 'en' | 'es';

/**
 * Build an internal URL for a given locale. English is prefix-free, Spanish
 * lives under `/es/`, matching the Starlight `defaultLocale: 'root'` config.
 */
export const localeHref = (locale: Locale, path: string): string =>
  href(locale === 'en' ? path : `es/${path.replace(/^\//, '')}`);

/**
 * Read the active locale off an Astro request URL. Used by the landing page
 * and its language switcher, which sit outside Starlight's own routing.
 */
export const localeFromPath = (pathname: string): Locale =>
  /(^|\/)es(\/|$)/.test(pathname.replace(BASE, '')) ? 'es' : 'en';

/**
 * The current page's URL in every locale, keyed by locale code.
 *
 * One language switcher serves the landing page and the docs, so it needs a
 * locale mapping that works for any path rather than only for `/`. Starlight
 * has `localizedUrl` for this, but it is internal; this reproduces the two
 * cases the site actually has — English prefix-free, Spanish under `/es/` —
 * against the base path.
 */
export const alternatePaths = (pathname: string): Record<Locale, string> => {
  const base = BASE.replace(/\/$/, '');
  const rest =
    (pathname.startsWith(base) ? pathname.slice(base.length) : pathname) || '/';
  const bare = rest.replace(/^\/es(?=\/|$)/, '') || '/';
  return { en: href(bare), es: href(`/es${bare}`) };
};

/** Absolute URL for canonical and Open Graph tags. */
export const absolute = (path: string, site: URL | undefined): string =>
  new URL(href(path), site ?? 'https://initbots-org.github.io').toString();
