# InitBots Website — Build Plan

Static Astro landing page plus a Starlight documentation section for
[InitBots](https://github.com/initbots-org/initbots), bilingual (EN/ES), dark by default.

This document is the outcome of a design interview. It records decisions, the reasoning
behind them, and the execution order. Update it when a decision changes.

---

## 0. Locked decisions

| # | Decision | Consequence |
|---|---|---|
| Q1 | Present tense, shipped voice | Install command must actually work → §10 |
| Q2 | Landing + docs in one repo (`website`) | `initbots/AGENTS.md` line 19 is stale; not this repo's to fix |
| Q3 | Bespoke landing + Starlight docs | Two layout systems, one token set |
| Q4/Q7 | GitHub Pages later, `base: '/website'` | Zero hardcoded paths, ever → §9 |
| Q8 | uv-first install, pip secondary | `uv add initbots` fails today → §10 |
| Q9 | Align on *ideas*, not sentences; no edits to `initbots/` | Landing copy is adapted, not quoted |
| Q10/Q14 | **Dark** landing (fixed), docs **default dark** + toggle | Logo must be rebuilt as SVG |
| Q11/Q18 | Root = English, `/es/` Spanish, full parity at launch | I scaffold ES; a cheaper model fills it → §8 |
| Q12 | Terminal-editorial aesthetic | Mono-forward, numbered sections, no decoration |
| Q13 | 6-page docs spine | 12 docs files bilingual |
| Q17 | Dev mode, no CI workflow yet | No `deploy.yml`; no pushes |
| Q19 | bun as toolchain | `bun install` / `bunx` |

### Delegated calls

**Type (Q15).** IBM Plex Mono for headings, nav, labels, code and section numbers;
**IBM Plex Serif** for long-form prose. Drawn as one superfamily, so the two faces sit
together natively. A serif body over mono chrome is how technical books have always been
set, it is the least generic option available, and it is one CSS variable to swap to Plex
Sans if it doesn't survive contact with the browser. Dark-mode mitigation: body at 400
weight in `#DDE2E8` rather than pure white, so serif stems don't halo on a dark ground.

**Hero (Q16).** Static two-panel: the generated project tree beside the three-line
`app/main.py`. Both are verbatim from `initbots/AGENTS.md`, so the hero is concrete
without inventing CLI stdout that the eventual implementation would then be bound to.

### Facts established during the interview

- `initbots` repo is greenfield — no commits, no `src/`, no `pyproject.toml`.
- `pypi.org/project/initbots` → **404**. The name is unclaimed.
- `initbots.org` does not resolve. No domain is owned yet.
- Org `initbots-org` has 4 repos: `website`, `skills`, `examples`, `initbots`.
  There is no `initbots-org.github.io`, so Pages serves at `/website`.
- `initbots/public/initbots.png` is 1254×1254, PNG color type 2 (**no alpha**), 711 KB.
- Brand colors sampled from that PNG: ink `#263346`, accent `#43B494`, ground `#FDFCFC`.
- Toolchain present: Astro 7.2.2, Starlight 0.41.7, Node 26.3.1, bun 1.3.14, pnpm 11.9.0.
  No `gh` CLI.

---

## 1. Repository layout

```text
website/
  astro.config.mjs
  content.config.ts
  tsconfig.json
  package.json
  bun.lock
  .gitignore
  PLAN.md
  TRANSLATION.md              # handoff spec for the translation pass
  public/
    favicon.svg
    og/                       # generated OG images
  src/
    assets/
      initbots-mark.svg       # glyph only, currentColor
      initbots-wordmark-dark.svg
      initbots-wordmark-light.svg
    components/
      landing/
        Nav.astro
        Hero.astro
        Section.astro         # numbered section wrapper + hairline rule
        CodePanel.astro       # mono panel; no fabricated output
        FileTree.astro
        InstallBlock.astro    # uv | pip tabs
        Invariant.astro       # for section 07
        LangSwitch.astro      # mirrors Starlight's picker on the landing
        Footer.astro
      overrides/
        ThemeProvider.astro   # forces dark default
        SiteTitle.astro       # swaps wordmark by theme
        Head.astro            # OG tags + font preload
    content/
      docs/                   # EN (root locale, no prefix)
        index.mdx
        installation.mdx
        quickstart.mdx
        configuration.mdx
        concepts.mdx
        cli.mdx
        es/                   # ES mirror, same six filenames
    i18n/
      en.ts                   # landing strings
      es.ts
      ui.ts                   # Starlight UI string overrides
    lib/
      url.ts                  # base-path helper — the only way paths are built
    pages/
      index.astro
      es/index.astro
    styles/
      tokens.css
      fonts.css
      starlight.css
      landing.css
```

---

## 2. Toolchain

```bash
bun create astro@latest        # Astro 7.2.2
bunx astro add starlight       # 0.41.7
bun add @fontsource/ibm-plex-mono @fontsource/ibm-plex-serif
```

`astro check` for types. No CI and no Actions workflow while in dev mode (Q17).

---

## 3. Design tokens

Every color is a CSS custom property defined once and consumed everywhere, including
inside Starlight — which themes this way natively. This is what makes the fixed-dark
landing and the toggleable docs provably one system.

### Dark — landing (fixed) and docs (default)

| Token | Value | Notes |
|---|---|---|
| `--ib-ground` | `#0E1217` | derived from brand navy, not neutral black |
| `--ib-surface` | `#141A22` | code panels, cards |
| `--ib-sunken` | `#0A0D12` | inline code, terminal panes |
| `--ib-rule` | `#1E2630` | 1px hairlines — the primary structural device |
| `--ib-ink` | `#DDE2E8` | body prose — **15.7:1** |
| `--ib-ink-strong` | `#F2F5F8` | headings |
| `--ib-ink-muted` | `#96A1AF` | labels, meta — **7.25:1** |
| `--ib-accent` | `#43B494` | brand mint, unmodified — **7.4:1** |
| `--ib-accent-dim` | `#2C7F68` | rules and underlines only, never text |

### Light — docs toggle only

| Token | Value | Notes |
|---|---|---|
| `--ib-ground` | `#FDFCFC` | sampled from the logo's own ground |
| `--ib-surface` | `#F4F4F1` | |
| `--ib-rule` | `#E4E5E1` | |
| `--ib-ink` | `#263346` | brand navy, unmodified |
| `--ib-ink-muted` | `#5C6675` | |
| `--ib-accent` | `#1E7A5C` | mint darkened for AA — **5.18:1** |

> The raw mint `#43B494` fails on light at **2.5:1** and must never be used for text
> there. It passes comfortably on dark, so the brand accent ships unmodified in the
> theme that matters most.

### Type scale

| Role | Family | Size | Weight / tracking |
|---|---|---|---|
| Hero h1 | Mono | `clamp(2.5rem, 6vw, 4.25rem)` | 500 / `-0.03em` / lh 1.02 |
| h2 | Mono | `clamp(1.6rem, 3vw, 2.25rem)` | 500 / `-0.02em` |
| h3 | Mono | `1.125rem` | 500 |
| Section label | Mono | `0.6875rem` | 500 / `0.14em` / uppercase |
| Section number | Mono | `0.75rem` | 400 / muted / left margin |
| Body | **Serif** | `1.0625rem` / lh 1.7 | 400 |
| Docs body | **Serif** | `1rem` / lh 1.75 | 400 |
| Code | Mono | `0.875rem` / lh 1.6 | 400 |

### Structure and restraint

- 12-column grid, 1200px max width, 24px gutters.
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 / 192.
- Border radius: **2px on code panels, 0 everywhere else.**
- **No shadows. No gradients. No blurs.**
- Motion budget: 160ms color transitions, plus one blinking cursor in the hero.
  Nothing scroll-triggered — scroll-reveal animation is among the loudest
  generated-site tells.

---

## 4. Logo work

The source PNG is unusable in a header: no alpha channel, white ground baked into the
pixels, 711 KB. Deliverables:

1. `initbots-mark.svg` — speech-bubble-face glyph only, paths in `currentColor`, with the
   mint dot as a separately filled path.
2. `initbots-wordmark-dark.svg` — "init" in `--ib-ink-strong`, "bots" in `#43B494`.
3. `initbots-wordmark-light.svg` — "init" in `#263346`, "bots" in `#1E7A5C`.
4. `favicon.svg` — mark only, with a `prefers-color-scheme` query inside the SVG.

**Open risk:** the wordmark is set in a geometric sans that cannot be identified from a
bitmap. Tracing produces visually faithful outlines, not live text. If vector source or
the typeface name turns up, use it instead.

---

## 5. Landing page

Single column, hard left alignment, numbered sections divided by hairline rules — it
should read as a specification document. Every claim traces to `initbots/AGENTS.md`.
Nothing is invented.

| # | Section | Content |
|---|---|---|
| — | Nav | wordmark · Docs · GitHub · language · (no theme toggle) |
| 00 | Hero | H1, one-line thesis, `uv add initbots`, two CTAs |
| 01 | The whole application | file tree ‖ three-line `main.py`, side by side |
| 02 | Reads are connectors. Writes are operations. | the three extension concepts |
| 03 | Bounded, not autonomous | tool-round cap, permissions, audit log, web search off |
| 04 | OpenAI-compatible | `POST /v1/chat/completions`, swappable providers |
| 05 | Local-first | FastAPI · SQLite · Chroma; the two databases scale independently |
| 06 | An admin when you want one | optional, off by default, authenticated, never exposes source |
| 07 | What InitBots doesn't do | the deliberate omissions |
| 08 | Get started | install block, docs links |
| — | Footer | repos, license, language |

> **Superseded.** The numbering above is historical — the sections survive, the
> indices do not, and 00 and 01 are one section now. See §12, "The landing was
> rebuilt as a landing."

**Section 07 is the centerpiece.** It converts the product invariants into negative
space — no unrestricted autonomy, no web search by default, no source-code editing in the
admin, no unpermissioned writes. Nothing signals a real engineering opinion faster than a
list of things that were deliberately refused.

### Copy direction

Present tense, adapted from the product's ideas rather than quoted:

> **H1:** Simplifying the process of building chatbots.
>
> **Sub:** InitBots is an opinionated Python framework for creating and operating chatbot
> backends — without rebuilding the surrounding infrastructure. Configuration, knowledge,
> and a few Python hooks become an OpenAI-compatible chatbot API.

Banned from all copy, EN and ES alike: *supercharge, effortlessly, unleash, seamless,
revolutionize, blazing-fast, the future of.*

---

## 6. Documentation

Starlight, dark by default, six pages per locale:

1. **Introduction** — what it is, what it isn't, the invariants
2. **Installation** — uv primary, pip secondary, Python version, verification
3. **Quickstart** — `initbots init my-bot` → `initbots run` → first `/v1/chat/completions` call
4. **Configuration** — the two-layer model (`initbots.toml` + env vs. admin-managed DB
   settings), and the rule that raw credentials are never persisted
5. **Connectors, Operations & Tools** — the extension model on one page
6. **CLI reference** — all eight commands with flags

Deliberately excluded from v1: memory, admin internals, deployment, authentication,
per-connector guides. Twenty-two shallow pages read as hollow; six solid ones do not,
and the cut also quarters the translation burden.

---

## 7. Starlight overrides

- `ThemeProvider.astro` — force **dark** as the initial theme instead of following system
  preference (Starlight defaults to `auto`). User choice still persists to `localStorage`.
- `SiteTitle.astro` — swap wordmark SVG by active theme.
- `Head.astro` — font preload, OG tags, `og:locale:alternate`.
- `starlight.css` — remap Starlight's `--sl-color-*` onto the `--ib-*` tokens; restyle the
  Pagefind `Ctrl+K` modal to mono and hairlines so it doesn't read as stock Starlight.
- Expressive Code theme built from the same tokens, not a stock Shiki theme.

---

## 8. Internationalization

```js
defaultLocale: 'root',
locales: {
  root: { label: 'English', lang: 'en' },
  es:   { label: 'Español', lang: 'es' },
}
```

English serves prefix-free at `/`; Spanish at `/es/`. Starlight's built-in picker covers
docs routes; `LangSwitch.astro` replicates it on the landing so the control doesn't vanish
on the homepage.

Landing strings live in typed dictionaries (`src/i18n/en.ts`, `es.ts`) sharing an identical
key shape, so a missing translation is a **build-time type error**, not a silent English
fallback.

### Translation handoff

All six `es/` docs files and `es.ts` ship scaffolded with the English source verbatim.
`TRANSLATION.md` specifies what must **not** be translated —

`InitBots`, `initbots`, `init_bot()`, `initbots.toml`, `connector`, `operation`, `tool`,
every CLI command, every code block, every frontmatter key

— and the register: usted, technical Spanish, no localized code identifiers. The
translation model rewrites prose only. `astro check` catches structural drift afterward.

---

## 9. Base-path discipline

The single most likely way this project breaks silently. `src/lib/url.ts`:

```ts
export const href = (p: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
```

Rules, enforced from the first commit:

- No `href="/..."` anywhere in `.astro`.
- Images imported from `src/assets/` so Astro rewrites them.
- `public/` assets referenced only through `href()`.
- `site` and `base` set now, so dev and prod agree.

Moving to a real domain later then becomes: delete `base`, change `site`. Nothing else.

---

## 10. Open items

Not blockers for building, but they need closing before launch.

1. **`uv add initbots` fails today.** PyPI returns 404 for both `initbots` and `init-bots`.
   Publishing a `0.0.1` placeholder that exposes a stub `init_bot()` costs about twenty
   minutes, makes the install page true, and reserves the name against squatters — who do
   read GitHub orgs. This is the only claim on the site a visitor can falsify in a single
   paste.
2. **Vector logo source**, if it exists (§4).
3. **Domain choice** — not needed to build. Once picked, §9 makes the switch a two-line
   diff.
4. **Python version.** `docs/installation` states **3.11 or newer**. `AGENTS.md` names
   Python as a default but no version. The figure is a reasonable floor for Pydantic v2,
   SQLAlchemy 2, and Chroma, but it is asserted here rather than established. Confirm it.
5. **`initbots.toml` key names.** `docs/configuration` and `docs/quickstart` show a
   worked example — `[app]`, `[server]`, `[database]`, `[vector]`, `[model]`, `[admin]`.
   `AGENTS.md` fixes the *categories* of deployment-owned settings but not the schema. The
   example is illustrative and will need reconciling with the real one.
6. **Extension class API.** `docs/concepts` shows `Connector` and `Operation` subclasses
   with `config_model`, `requires_confirmation`, `fetch()`, and `run()`. The three
   concepts and their guarantees are from `AGENTS.md`; these specific member names are
   not. Same treatment as item 5.

---

## 11. Execution order

| Phase | Output | Status |
|---|---|---|
| 0 | Scaffold, bun, tokens, fonts, logo SVGs, `url.ts`, `.gitignore` | done |
| 1 | Landing EN — all nine sections, responsive, contrast-verified | done |
| 2 | Starlight wired, overrides, dark default, six EN docs pages | done |
| 3 | i18n config, `/es/`, `TRANSLATION.md`, `LangSwitch` | done |
| 4 | Favicon, OG image, Pagefind restyle, a11y pass | done |

No pushes and no CI while in dev mode (Q17).

---

## 12. Build notes

Where the implementation departs from §1–§9, and why. Each of these is a decision the
plan did not anticipate rather than a shortcut.

**Docs are nested one level.** Content lives at `src/content/docs/docs/*.mdx` and serves
at `/docs/`. The flat layout in §1 puts `src/content/docs/index.mdx` at `/`, where
`src/pages/index.astro` already is — Astro resolves `src/pages/` first, so the docs index
would have been shadowed and unreachable. Nesting is the documented way to mount Starlight
under a prefix, and `/docs/` is the URL the nav already promised.

**`content.config.ts` is at `src/content.config.ts`,** not the repository root. That is
where Astro looks for it.

**Spanish ships translated, not scaffolded.** §8 planned to ship `es/` with the English
source verbatim and hand it to a cheaper model. It is written instead. `TRANSLATION.md`
still exists — it is the spec for the next locale and for revisions to this one.

**Base-path discipline reaches Markdown too.** `src/lib/url.ts` covers `.astro`, but
Markdown links are the other half of §9 and rehype is the only place to catch them:
`src/lib/rehype-base-links.mjs` rewrites root-relative `href`/`src` at build time. MDX
component props are resolved after rehype runs, so those call `href()` directly. The
build output was audited — no internal path in `dist/` is missing the base prefix.

**One inline logo component instead of a theme swap.** §7 planned for `SiteTitle` to swap
between two wordmark SVGs by theme. `src/components/Logo.astro` inlines the geometry with
`currentColor` and `var(--ib-accent)` instead, so the theme toggle recolours it directly —
no swap, no second asset, no flash. The two static wordmark files still ship for contexts
that cannot inherit CSS (`<img>`, README, OG).

**Files the tree in §1 did not list:** `src/layouts/Landing.astro` (document shell),
`src/lib/links.ts` (external URLs in one place), `src/styles/ec-themes.mjs` (the
Expressive Code theme required by §7), `src/i18n/snippets.ts` (never-translated code),
`src/components/landing/Page.astro` (the landing body, shared by both locales so they
cannot drift structurally), `src/content/docs/404.md`, and `scripts/build-og.mjs`.

**TypeScript is pinned to 6.x.** `astro check` — the type gate §2 specifies, and what
makes the §8 promise real that a missing translation fails the build — relies on a
programmatic API that TypeScript 7's native compiler does not expose yet. Unpin when it
does; see withastro/roadmap#1321.

**The landing was rebuilt as a landing.** §5 specified numbered sections down
a left margin, reading as a specification document. In practice that is what it
read as — the docs, twice. The revision keeps the terminal-editorial identity
and changes five things:

1. *No section indices.* `00`–`08` are gone, along with the 4.5rem gutter they
   occupied. A short mono eyebrow (`extend.eyebrow` and siblings, new keys in
   both locales) names each section instead.
2. *Wider measures.* Headings were capped at 16ch (hero) and 22ch (sections)
   against a column the index gutter had already narrowed, so a single clause
   ran to three lines. They are 26ch and 32ch now — 32ch being what the longest
   Spanish heading needs to sit on two lines. Lead and body went 52→58ch and
   62→68ch.
3. *The hero absorbed section 01.* The generated tree beside the three-line
   entry point now sits directly under the headline as the page's product shot.
   Restating the claim and then showing it cost a section that said nothing new.
4. *Rhythm.* Sections alternate between the page ground and a full-bleed
   `--ib-sunken` band (`tone="band"`), and the page closes on a CTA panel rather
   than trailing off. The tick list and the admin scope are grids now, not
   stacks.
5. *§3's "no gradients" is relaxed, in one place.* The hero has a mint radial
   wash and a masked hairline grid behind it, both inert and decorative. No
   shadows, no blurs, and still nothing scroll-triggered — the motion budget is
   unchanged.

**One language switcher for both halves of the site.** §8 had Starlight's
`<select>` picker in the docs and `LangSwitch.astro` replicating it on the
landing, which is two controls in two shapes. There is now one component,
`src/components/LangSwitch.astro`, used directly by the landing nav and by a
`LanguageSelect` override in the docs. It is a segmented pair of drawn flags
rather than locale codes: `🇬🇧`/`🇪🇸` as emoji fall back to the letters "GB" and
"ES" on Windows, which is the label the flags replace. Locale mapping for
arbitrary paths comes from `alternatePaths()` in `src/lib/url.ts` — Starlight's
own `localizedUrl` is internal.

**The two navs are built to one spec.** Starlight owns its header and cannot be
handed the landing's, so `Nav.astro` and the `header.header` rules in
`starlight.css` agree explicitly: 3.75rem on a hairline, lockup at 1.6rem, mono
chrome, GitHub mark, a 1.5rem rule, then the flags. The docs additionally carry
search and the theme toggle; the landing is fixed dark and has neither.

**The `--depth` guide rules in the landing file tree were cut.** Drawn at `--ib-rule` they
were invisible; drawn heavier they read as noise. Indentation and the accent on directory
rows carry the hierarchy on their own.

### Verified

- `bun run check` — 0 errors, 0 warnings, 0 hints.
- `bun run build` — 16 pages, both locales, Pagefind index and sitemap generated.
- Removing one key from `src/i18n/es.ts` fails the check with `ts(2741)`, as §8 requires.
- No internal path in `dist/` is missing the `/website` prefix.
- Spanish heading anchors resolve across pages, accents included.
- Dark and light both render; the docs open dark on a light system, per §7.
