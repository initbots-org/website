<h1 align="center">
  <img src="src/assets/initbots-wordmark-light.svg" alt="InitBots" width="320">
</h1>

<p align="center"><strong>The official InitBots website and documentation.</strong></p>

<p align="center">
  <a href="https://github.com/initbots-org/initbots">Framework</a>&nbsp;&middot;&nbsp;
  <a href="https://github.com/initbots-org/examples">Examples</a>&nbsp;&middot;&nbsp;
  <a href="https://github.com/initbots-org/skills">Skills</a>&nbsp;&middot;&nbsp;
  <a href="LICENSE">License</a>
</p>

---

A static [Astro](https://astro.build) landing page plus a
[Starlight](https://starlight.astro.build) documentation section, in English
and Spanish.

```bash
bun install
bun run dev      # http://localhost:4321/website
bun run build
bun run check    # types, links, and content schemas
```

English serves at the root and Spanish under `/es/`. The site is built for a
subpath, so internal links go through `src/lib/url.ts` rather than being
written as absolute paths — see `PLAN.md` for that and every other decision.

Translations follow `TRANSLATION.md`.
