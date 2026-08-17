# Translation spec

Rules for adding or revising a locale. English is the source of truth; every
other locale is a translation of it and must stay structurally identical.

## What is translated

| File | Contains |
|---|---|
| `src/i18n/es.ts` | Every string on the landing page |
| `src/content/docs/es/docs/*.mdx` | The six documentation pages |
| `src/content/i18n/es.json` | Starlight UI string overrides |

Prose only. Nothing else in the repository changes for a translation.

## What is never translated

Leave these exactly as they appear in English, in prose as well as in code:

- **Product and package names** — `InitBots` in prose, `initbots` for the
  package, commands, configuration, and URLs.
- **Public API** — `init_bot()`, `initbots.toml`, and every attribute,
  parameter, and class name.
- **The three extension concepts** — `connector`, `operation`, `tool`. These
  are the names the code uses. Translating them puts the documentation and the
  API permanently out of step, and a reader who searches the codebase for the
  translated word finds nothing.
- **CLI commands and flags** — `initbots init`, `initbots run --admin`, and the
  rest, in full.
- **Code blocks** — every line inside a fenced block, including comments and
  string literals. Only a natural-language example value inside a request body
  may be localised, such as the user's question in a chat completion.
- **Frontmatter keys** — `title`, `description`, `sidebar`, `label`, `order`.
  Their *values* are translated; the keys are not.
- **Component names and props** — `<Aside type="caution" title="…">`. The
  `title` value is translated; `type` and the tag name are not.
- **Third-party technology names** — FastAPI, Pydantic, SQLAlchemy, Alembic,
  SQLite, Chroma, Jinja, HTMX, Tailwind, OpenAI, JSON Schema, TOML.

## Register

Spanish uses **usted**, not tú, and technical Spanish throughout. Prefer the
term a Spanish-speaking engineer would actually use over a literal rendering:
*despliegue* rather than *deployment*, *hoja de ruta* rather than *roadmap*,
but *framework*, *backend*, *hook*, and *harness* stay in English because
translating them reads as stilted.

Match the English voice: present tense, direct, no hedging. The same words are
banned in every locale — *supercharge, effortlessly, unleash, seamless,
revolutionize, blazing-fast, the future of*, and their equivalents.

## Structure must match

The Spanish files mirror the English ones one for one:

- **Same filenames.** `es/docs/quickstart.mdx` corresponds to
  `docs/quickstart.mdx`. Do not rename files to match a translated title —
  the `sidebar.label` carries the translation, the filename carries the route.
- **Same headings, in the same order.** Section-for-section, so a reader can
  follow a link between locales and land in the same place.
- **Same components, with the same props.** If the English page uses `<Steps>`,
  so does the Spanish one.

`src/i18n/es.ts` is typed as `Strings`, exported from `src/i18n/en.ts`, so a
missing or misspelled key there is a build-time type error rather than a
silent fallback to English. Run `bun run check` after translating.

## Links

Internal links are written root-relative and are rewritten for the site's base
path at build time. Point them at the target locale:

```md
<!-- In an English page -->
[Quickstart](/docs/quickstart/)

<!-- In the Spanish mirror -->
[Guía rápida](/es/docs/quickstart/)
```

Heading anchors are generated from the *translated* heading, so a cross-page
anchor link must use the Spanish slug. Build the site and follow the link
before considering the page done — a stale anchor fails silently.

## Adding a new locale

1. Add it to `locales` in `astro.config.mjs`.
2. Copy `src/i18n/en.ts` to `src/i18n/<code>.ts`, type it as `Strings`, and
   translate the values.
3. Register it in the `dictionaries` map and the `locales` array in
   `src/i18n/index.ts`, and add the code to the `Locale` union in
   `src/lib/url.ts`.
4. Add `src/pages/<code>/index.astro`, mirroring `src/pages/es/index.astro`.
5. Mirror the six documentation pages under
   `src/content/docs/<code>/docs/`.
6. Add `src/content/i18n/<code>.json` if Starlight has no built-in UI
   translation for the language.
7. Run `bun run check` and `bun run build`.
