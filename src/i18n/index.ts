import type { Locale } from '~/lib/url';
import { en, type Strings } from './en';
import { es } from './es';

const dictionaries: Record<Locale, Strings> = { en, es };

export const strings = (locale: Locale): Strings => dictionaries[locale];

export const locales: { code: Locale; name: string; lang: string }[] = [
  { code: 'en', name: en.meta.localeName, lang: 'en' },
  { code: 'es', name: es.meta.localeName, lang: 'es' },
];

export type { Strings, Locale };
