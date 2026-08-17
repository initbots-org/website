/**
 * Expressive Code themes built from the InitBots design tokens.
 *
 * These are not stock Shiki themes. Every colour here is one of the values in
 * `src/styles/tokens.css`, plus a single sand hue reserved for string literals
 * so that quoted text separates from identifiers without adding a third accent
 * to the interface itself.
 *
 * Keep the two objects structurally identical. If a scope is styled in one
 * theme it must be styled in the other, or code blocks change shape when the
 * docs theme is toggled.
 */

/** @typedef {{ scope: string[], settings: { foreground?: string, fontStyle?: string } }} TokenColor */

/** @param {Record<string, string>} c */
const tokenColors = (c) => [
  {
    scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
    settings: { foreground: c.comment },
  },
  {
    scope: [
      'keyword',
      'keyword.control',
      'keyword.operator.expression',
      'keyword.operator.logical',
      'storage',
      'storage.type',
      'storage.modifier',
      'entity.name.tag',
      'markup.heading',
    ],
    settings: { foreground: c.keyword },
  },
  {
    scope: ['string', 'string.quoted', 'string.template', 'markup.inserted'],
    settings: { foreground: c.string },
  },
  {
    scope: [
      'constant.numeric',
      'constant.language',
      'constant.character',
      'support.constant',
      'variable.other.constant',
    ],
    settings: { foreground: c.constant },
  },
  {
    scope: [
      'entity.name.function',
      'support.function',
      'meta.function-call.generic',
      'entity.name.class',
      'entity.name.type',
      'support.type',
      'support.class',
    ],
    settings: { foreground: c.strong },
  },
  {
    scope: [
      'punctuation',
      'meta.brace',
      'keyword.operator',
      'punctuation.separator',
      'punctuation.terminator',
    ],
    settings: { foreground: c.punctuation },
  },
  {
    scope: [
      'variable',
      'variable.other',
      'variable.parameter',
      'meta.object-literal.key',
      'entity.name.label',
      'support.variable',
    ],
    settings: { foreground: c.fg },
  },
  {
    scope: ['invalid', 'invalid.illegal'],
    settings: { foreground: c.fg, fontStyle: 'underline' },
  },
];

export const ecDark = {
  name: 'initbots-dark',
  type: 'dark',
  colors: {
    'editor.background': '#141A22',
    'editor.foreground': '#DDE2E8',
    'editorLineNumber.foreground': '#5A6472',
    'editor.selectionBackground': '#1E2630',
    'editorGutter.background': '#141A22',
  },
  tokenColors: tokenColors({
    fg: '#DDE2E8',
    strong: '#F2F5F8',
    comment: '#8A94A2',
    keyword: '#43B494',
    string: '#D8B98A',
    constant: '#F2F5F8',
    punctuation: '#96A1AF',
  }),
};

export const ecLight = {
  name: 'initbots-light',
  type: 'light',
  colors: {
    'editor.background': '#F4F4F1',
    'editor.foreground': '#263346',
    'editorLineNumber.foreground': '#8A93A0',
    'editor.selectionBackground': '#E4E5E1',
    'editorGutter.background': '#F4F4F1',
  },
  tokenColors: tokenColors({
    fg: '#263346',
    strong: '#0F1A2B',
    comment: '#5C6675',
    keyword: '#1E7A5C',
    string: '#8A5A2B',
    constant: '#0F1A2B',
    punctuation: '#5C6675',
  }),
};
