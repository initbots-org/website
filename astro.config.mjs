// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { ecDark, ecLight } from './src/styles/ec-themes.mjs';
import { rehypeBaseLinks } from './src/lib/rehype-base-links.mjs';

// GitHub Pages serves this repo at https://initbots-org.github.io/website.
// Moving to a real domain later is a two-line diff here and nothing else,
// because every path in the source is built through src/lib/url.ts and the
// rehype pass below.
const BASE = '/website';

export default defineConfig({
  site: 'https://initbots-org.github.io',
  base: BASE,
  trailingSlash: 'ignore',

  markdown: {
    processor: unified({ rehypePlugins: [[rehypeBaseLinks, { base: BASE }]] }),
  },

  integrations: [
    starlight({
      title: 'InitBots',
      description:
        'An opinionated Python framework for creating and operating chatbot backends.',
      favicon: '/favicon.svg',

      // English is the root locale and serves without a prefix.
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },

      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/initbots-org/initbots',
        },
      ],

      components: {
        ThemeProvider: './src/components/overrides/ThemeProvider.astro',
        SiteTitle: './src/components/overrides/SiteTitle.astro',
        Head: './src/components/overrides/Head.astro',
        // The docs and the landing share one language control. See the
        // override's own note.
        LanguageSelect: './src/components/overrides/LanguageSelect.astro',
      },

      customCss: [
        '@fontsource/ibm-plex-mono/400.css',
        '@fontsource/ibm-plex-mono/500.css',
        '@fontsource/ibm-plex-serif/400.css',
        '@fontsource/ibm-plex-serif/600.css',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],

      expressiveCode: {
        themes: [ecDark, ecLight],
        styleOverrides: {
          borderRadius: '2px',
          borderWidth: '1px',
          codeFontFamily: 'var(--ib-font-mono)',
          codeFontSize: '0.8125rem',
          uiFontFamily: 'var(--ib-font-mono)',
          frames: {
            // The frame stays — it carries the filename — but the fake macOS
            // traffic lights go. Skeuomorphic decoration has no place here.
            terminalTitlebarDotsForeground: 'transparent',
            terminalTitlebarDotsOpacity: '0',
            terminalBackground: 'var(--ib-surface)',
            terminalTitlebarBackground: 'var(--ib-surface)',
            terminalTitlebarForeground: 'var(--ib-ink-muted)',
            terminalTitlebarBorderBottomColor: 'var(--ib-rule)',
            editorBackground: 'var(--ib-surface)',
            editorTabBarBackground: 'var(--ib-surface)',
            editorTabBarBorderBottomColor: 'var(--ib-rule)',
            editorTabBarBorderColor: 'var(--ib-rule)',
            editorActiveTabBackground: 'var(--ib-surface)',
            editorActiveTabForeground: 'var(--ib-ink-muted)',
            editorActiveTabBorderColor: 'transparent',
            editorActiveTabIndicatorTopColor: 'var(--ib-accent)',
            editorActiveTabIndicatorBottomColor: 'transparent',
            editorTabBorderRadius: '0',
            shadowColor: 'transparent',
            frameBoxShadowCssValue: 'none',
          },
        },
      },

      sidebar: [
        { slug: 'docs' },
        { slug: 'docs/installation' },
        { slug: 'docs/quickstart' },
        { slug: 'docs/configuration' },
        { slug: 'docs/concepts' },
        { slug: 'docs/cli' },
      ],

      pagination: true,
      lastUpdated: false,
      credits: false,
    }),
  ],
});
