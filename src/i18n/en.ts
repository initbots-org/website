/**
 * Landing-page copy, English. This file is the source of truth for the shape
 * of the dictionary: `es.ts` is typed as `Strings`, so a missing or misspelled
 * key there is a build-time type error rather than a silent English fallback.
 *
 * Deliberately not `as const` — widening the values to `string` is what lets
 * the Spanish file supply different text while still being checked for shape.
 *
 * Copy rules, both locales: present tense, shipped voice, and every claim
 * traceable to the product's own architecture notes. Banned words: supercharge,
 * effortlessly, unleash, seamless, revolutionize, blazing-fast, the future of.
 */
export const en = {
  meta: {
    title: 'InitBots — Simplifying the process of building chatbots',
    description:
      'An opinionated Python framework for creating and operating chatbot backends. Configuration, knowledge, and a few Python hooks become an OpenAI-compatible chatbot API.',
    localeName: 'English',
  },

  nav: {
    docs: 'Docs',
    github: 'GitHub',
    skip: 'Skip to content',
    language: 'Language',
    home: 'InitBots home',
  },

  hero: {
    h1: 'Simplifying the process of building chatbots.',
    sub: 'InitBots is an opinionated Python framework for creating and operating chatbot backends — without rebuilding the surrounding infrastructure. Configuration, knowledge, and a few Python hooks become an OpenAI-compatible chatbot API.',
    installLabel: 'Install',
    ctaDocs: 'Read the docs',
    ctaGitHub: 'View on GitHub',
  },

  app: {
    label: 'The whole application',
    lead: 'A generated project is a configuration file, a knowledge folder, and the hooks you actually write.',
    body: 'init_bot() returns the configured FastAPI application, so main.py stays three lines and never grows into a second framework wrapped around the first.',
    treeCaption: 'Generated project',
    codeCaption: 'app/main.py',
  },

  extend: {
    eyebrow: 'Extensibility',
    label: 'Reads are connectors. Writes are operations.',
    lead: 'Three extension concepts cover everything a chatbot needs from the systems around it.',
    body: 'Each one is an explicit interface rather than a hardcoded integration, which is what keeps the runtime logic independent of any single provider.',
    connectorTitle: 'Connector',
    connectorBody:
      'Reads dynamic context from an external system: fetching order status, querying Confluence, loading a user profile.',
    operationTitle: 'Operation',
    operationBody:
      'Performs a controlled write or action: opening a ticket, changing a username, canceling an order. Permissioned, logged, and bounded.',
    toolTitle: 'Tool',
    toolBody:
      'Exposes a connector, an operation, or a built-in capability to the model: static context search, a calculator, the current time.',
    note: 'Connector and operation configuration is declared with Pydantic models. The admin derives its forms and validation from the resulting JSON Schema, so a new extension needs no frontend code of its own.',
  },

  bounded: {
    eyebrow: 'The harness',
    label: 'Bounded, not autonomous',
    lead: 'The agent harness is small on purpose.',
    body: 'Tool use runs in a loop with a configurable ceiling on rounds, every permission is stated rather than inferred, and every write lands in the audit log. Nothing here decides on its own how long to keep going.',
    items: [
      'A bounded tool loop',
      'A configurable maximum number of tool rounds',
      'Explicit permissions',
      'Audit logging',
      'Web search disabled by default',
      'Optional confirmation requirements for write operations',
    ],
  },

  api: {
    eyebrow: 'Interface',
    label: 'OpenAI-compatible',
    lead: 'POST /v1/chat/completions is the primary client interface.',
    body: 'Anything that already speaks the OpenAI Chat Completions API speaks to your bot without a new SDK and without a client rewrite. Model providers stay behind configuration, so changing one is a settings change rather than a migration.',
    codeCaption: 'Request',
  },

  local: {
    eyebrow: 'Storage',
    label: 'Local-first',
    lead: 'FastAPI, SQLite, and Chroma are the defaults, on local files.',
    body: 'Relational and vector storage are configured separately and scale independently. Moving conversation history to Postgres does not force a decision about the vector store, and moving the vector store does not touch your conversations.',
    relationalTitle: 'Relational',
    relationalBody:
      'SQLite by default, through SQLAlchemy and Alembic. Conversations, settings, permissions, audit logs.',
    vectorTitle: 'Vector',
    vectorBody:
      'A file-based Chroma database by default. Static knowledge, chunked and indexed by initbots ingest.',
  },

  admin: {
    eyebrow: 'Operations',
    label: 'An admin when you want one',
    lead: 'The admin panel ships inside the distribution and mounts only when you ask for it.',
    body: 'Enable it in configuration, or per process with initbots run --admin. It is server-rendered Jinja with HTMX and Tailwind, it always requires an authenticated user, and every mutation records the actor together with a redacted before-and-after representation.',
    manages: 'It manages',
    managesList:
      'model and provider settings, API authentication and client credentials, admin users and permissions, knowledge documents and chunks, Chroma ingestion, connectors, operations and confirmation policies, conversations, memory, and audit logs.',
    notManages: 'It does not manage',
    notManagesList: 'your Python source code.',
  },

  invariants: {
    eyebrow: 'Constraints',
    label: "What InitBots doesn't do",
    lead: 'Some of these were harder to leave out than to build.',
    body: 'They are constraints rather than a roadmap. Each one is a decision that stays decided.',
    items: [
      {
        title: 'No unrestricted autonomy.',
        body: 'Tool use runs in a bounded loop with a configurable round limit. There is no mode in which the model keeps calling tools until it decides on its own to stop.',
      },
      {
        title: 'No web search by default.',
        body: 'Web search is a tool you turn on deliberately, per deployment, not a capability that arrives switched on.',
      },
      {
        title: 'No unpermissioned writes.',
        body: 'Every operation carries explicit permissions and may require confirmation before it runs. A write that nobody granted does not happen.',
      },
      {
        title: 'No source code in the admin.',
        body: 'The admin never exposes or edits Python. Code changes go through your editor and your version control, like every other part of your application.',
      },
      {
        title: 'No anonymous administration.',
        body: 'The admin is disabled by default, and it always requires an authenticated user. There is no open-by-default state to forget to close.',
      },
      {
        title: 'No raw credentials in storage.',
        body: 'initbots.toml and the settings database hold references to environment variables and external secret providers. They never hold the secret itself.',
      },
    ],
  },

  start: {
    eyebrow: 'Install',
    label: 'Get started',
    lead: 'Install the package, generate a project, and run it.',
    body: 'The quickstart takes you from an empty directory to a first request against /v1/chat/completions.',
    uvNote: 'uv is the recommended installer.',
    pipNote: 'pip works too.',
    docsLinks: 'Documentation',
    linkInstall: 'Installation',
    linkQuickstart: 'Quickstart',
    linkConfiguration: 'Configuration',
    linkConcepts: 'Connectors, operations & tools',
    linkCli: 'CLI reference',
  },

  footer: {
    tagline: 'Simplifying the process of building chatbots.',
    repos: 'Repositories',
    framework: 'Framework',
    examples: 'Examples',
    skills: 'Agent skills',
    website: 'This site',
    resources: 'Resources',
    license: 'Apache 2.0',
    licenseNote: 'InitBots is released under the Apache License 2.0.',
    builtWith: 'Built with Astro and Starlight.',
  },
} satisfies StringsShape;

/**
 * Structural constraint only. Declared after `en` so the literal object above
 * stays readable, and referenced by `satisfies` so English itself is checked
 * against the same shape Spanish is held to.
 */
interface StringsShape {
  meta: Record<'title' | 'description' | 'localeName', string>;
  nav: Record<'docs' | 'github' | 'skip' | 'language' | 'home', string>;
  hero: Record<'h1' | 'sub' | 'installLabel' | 'ctaDocs' | 'ctaGitHub', string>;
  app: Record<'label' | 'lead' | 'body' | 'treeCaption' | 'codeCaption', string>;
  extend: Record<
    | 'eyebrow'
    | 'label'
    | 'lead'
    | 'body'
    | 'connectorTitle'
    | 'connectorBody'
    | 'operationTitle'
    | 'operationBody'
    | 'toolTitle'
    | 'toolBody'
    | 'note',
    string
  >;
  bounded: Record<'eyebrow' | 'label' | 'lead' | 'body', string> & {
    items: string[];
  };
  api: Record<'eyebrow' | 'label' | 'lead' | 'body' | 'codeCaption', string>;
  local: Record<
    | 'eyebrow'
    | 'label'
    | 'lead'
    | 'body'
    | 'relationalTitle'
    | 'relationalBody'
    | 'vectorTitle'
    | 'vectorBody',
    string
  >;
  admin: Record<
    | 'eyebrow'
    | 'label'
    | 'lead'
    | 'body'
    | 'manages'
    | 'managesList'
    | 'notManages'
    | 'notManagesList',
    string
  >;
  invariants: Record<'eyebrow' | 'label' | 'lead' | 'body', string> & {
    items: { title: string; body: string }[];
  };
  start: Record<
    | 'eyebrow'
    | 'label'
    | 'lead'
    | 'body'
    | 'uvNote'
    | 'pipNote'
    | 'docsLinks'
    | 'linkInstall'
    | 'linkQuickstart'
    | 'linkConfiguration'
    | 'linkConcepts'
    | 'linkCli',
    string
  >;
  footer: Record<
    | 'tagline'
    | 'repos'
    | 'framework'
    | 'examples'
    | 'skills'
    | 'website'
    | 'resources'
    | 'license'
    | 'licenseNote'
    | 'builtWith',
    string
  >;
}

export type Strings = StringsShape;
