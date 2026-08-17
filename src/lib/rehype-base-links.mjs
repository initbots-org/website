/**
 * Rewrites root-relative links in Markdown and MDX content so they survive the
 * site's base path.
 *
 * `src/lib/url.ts` enforces this for `.astro` files, but Markdown prose is the
 * other half of the problem and rehype is the only place to catch it: an
 * author writing `[Quickstart](/docs/quickstart/)` gets a link that works in
 * dev and 404s in production, silently, on every page.
 *
 * With this plugin, `/docs/quickstart/` becomes `/website/docs/quickstart/` at
 * build time. Deleting `base` later makes it a no-op rather than a migration.
 *
 * Note that this only reaches Markdown link syntax. Component props — a
 * `<LinkCard href="…" />` in MDX — are resolved after rehype has run, so those
 * must call `href()` from `./url.ts` directly.
 *
 * @param {{ base: string }} options
 */
export function rehypeBaseLinks({ base }) {
  const prefix = base.replace(/\/$/, '');

  return (tree) => {
    if (!prefix) return;

    visit(tree, (node) => {
      if (node.type !== 'element') return;

      const attr = node.tagName === 'a' ? 'href' : node.tagName === 'img' ? 'src' : null;
      if (!attr) return;

      const value = node.properties?.[attr];
      if (typeof value !== 'string') return;

      // Root-relative only. Leave protocol-relative URLs, absolute URLs,
      // fragments, and anything already carrying the base prefix alone.
      if (!value.startsWith('/') || value.startsWith('//')) return;
      if (value === prefix || value.startsWith(`${prefix}/`)) return;

      node.properties[attr] = prefix + value;
    });
  };
}

/** Minimal depth-first walk, so this file needs no dependency on `unist-util-visit`. */
function visit(node, fn) {
  fn(node);
  for (const child of node.children ?? []) visit(child, fn);
}
