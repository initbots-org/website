import type { Strings } from './en';

/**
 * Landing-page copy, Spanish. Typed against `Strings`, so this file cannot
 * drift out of shape with `en.ts` without failing `astro check`.
 *
 * Register: usted, technical Spanish. Product and API identifiers stay in
 * English — InitBots, initbots, init_bot(), initbots.toml, connector,
 * operation, tool, and every CLI command — because they are the names the
 * code and the docs use. See TRANSLATION.md.
 */
export const es: Strings = {
  meta: {
    title: 'InitBots — Simplificando el proceso de crear chatbots',
    description:
      'Un framework de Python con opiniones para crear y operar backends de chatbots. La configuración, el conocimiento y unos pocos hooks de Python se convierten en una API de chatbot compatible con OpenAI.',
    localeName: 'Español',
  },

  nav: {
    docs: 'Documentación',
    github: 'GitHub',
    skip: 'Saltar al contenido',
    language: 'Idioma',
    home: 'Inicio de InitBots',
  },

  hero: {
    h1: 'Simplificando el proceso de crear chatbots.',
    sub: 'InitBots es un framework de Python con opiniones para crear y operar backends de chatbots, sin tener que reconstruir la infraestructura que los rodea. La configuración, el conocimiento y unos pocos hooks de Python se convierten en una API de chatbot compatible con OpenAI.',
    installLabel: 'Instalación',
    ctaDocs: 'Leer la documentación',
    ctaGitHub: 'Ver en GitHub',
  },

  app: {
    label: 'La aplicación completa',
    lead: 'Un proyecto generado es un archivo de configuración, una carpeta de conocimiento y los hooks que usted realmente escribe.',
    body: 'init_bot() devuelve la aplicación FastAPI ya configurada, así que main.py se queda en tres líneas y nunca se convierte en un segundo framework envuelto alrededor del primero.',
    treeCaption: 'Proyecto generado',
    codeCaption: 'app/main.py',
  },

  extend: {
    eyebrow: 'Extensibilidad',
    label: 'Las lecturas son connectors. Las escrituras son operations.',
    lead: 'Tres conceptos de extensión cubren todo lo que un chatbot necesita de los sistemas que lo rodean.',
    body: 'Cada uno es una interfaz explícita en lugar de una integración fija en el código, y eso es lo que mantiene la lógica de ejecución independiente de cualquier proveedor concreto.',
    connectorTitle: 'Connector',
    connectorBody:
      'Lee contexto dinámico desde un sistema externo: consultar el estado de un pedido, buscar en Confluence, cargar el perfil de un usuario.',
    operationTitle: 'Operation',
    operationBody:
      'Ejecuta una escritura o acción controlada: abrir un ticket, cambiar un nombre de usuario, cancelar un pedido. Con permisos, registrada y acotada.',
    toolTitle: 'Tool',
    toolBody:
      'Expone al modelo un connector, una operation o una capacidad integrada: búsqueda en el contexto estático, una calculadora, la hora actual.',
    note: 'La configuración de connectors y operations se declara con modelos de Pydantic. El admin deriva sus formularios y su validación del JSON Schema resultante, así que una extensión nueva no necesita código de frontend propio.',
  },

  bounded: {
    eyebrow: 'El harness',
    label: 'Acotado, no autónomo',
    lead: 'El harness de agente es pequeño a propósito.',
    body: 'El uso de tools se ejecuta en un bucle con un techo configurable de rondas, cada permiso se declara en lugar de inferirse, y cada escritura queda en el registro de auditoría. Nada aquí decide por su cuenta cuánto tiempo seguir.',
    items: [
      'Un bucle de tools acotado',
      'Un número máximo configurable de rondas de tools',
      'Permisos explícitos',
      'Registro de auditoría',
      'Búsqueda web desactivada por defecto',
      'Requisitos opcionales de confirmación para operations de escritura',
    ],
  },

  api: {
    eyebrow: 'Interfaz',
    label: 'Compatible con OpenAI',
    lead: 'POST /v1/chat/completions es la interfaz principal para los clientes.',
    body: 'Cualquier cosa que ya hable la API de Chat Completions de OpenAI habla con su bot sin un SDK nuevo y sin reescribir el cliente. Los proveedores de modelos se quedan detrás de la configuración, así que cambiar uno es un cambio de ajustes y no una migración.',
    codeCaption: 'Petición',
  },

  local: {
    eyebrow: 'Almacenamiento',
    label: 'Local primero',
    lead: 'FastAPI, SQLite y Chroma son los valores por defecto, sobre archivos locales.',
    body: 'El almacenamiento relacional y el vectorial se configuran por separado y escalan de forma independiente. Mover el historial de conversaciones a Postgres no obliga a decidir nada sobre la base vectorial, y mover la base vectorial no toca sus conversaciones.',
    relationalTitle: 'Relacional',
    relationalBody:
      'SQLite por defecto, a través de SQLAlchemy y Alembic. Conversaciones, ajustes, permisos y registros de auditoría.',
    vectorTitle: 'Vectorial',
    vectorBody:
      'Una base de datos Chroma basada en archivos por defecto. Conocimiento estático, fragmentado e indexado por initbots ingest.',
  },

  admin: {
    eyebrow: 'Operación',
    label: 'Un admin cuando lo quiera',
    lead: 'El panel de administración viaja dentro de la distribución y solo se monta cuando usted lo pide.',
    body: 'Actívelo en la configuración, o por proceso con initbots run --admin. Está renderizado en el servidor con Jinja, HTMX y Tailwind, siempre exige un usuario autenticado, y cada mutación registra al actor junto con una representación redactada del antes y el después.',
    manages: 'Gestiona',
    managesList:
      'los ajustes de modelo y proveedor, la autenticación de la API y las credenciales de cliente, los usuarios y permisos del admin, los documentos y fragmentos de conocimiento, la ingesta en Chroma, los connectors, las operations y sus políticas de confirmación, las conversaciones, la memoria y los registros de auditoría.',
    notManages: 'No gestiona',
    notManagesList: 'su código fuente en Python.',
  },

  invariants: {
    eyebrow: 'Restricciones',
    label: 'Lo que InitBots no hace',
    lead: 'Algunas de estas decisiones costaron más dejarlas fuera que construirlas.',
    body: 'Son restricciones, no una hoja de ruta. Cada una es una decisión que se queda decidida.',
    items: [
      {
        title: 'Sin autonomía irrestricta.',
        body: 'El uso de tools se ejecuta en un bucle acotado con un límite configurable de rondas. No existe un modo en el que el modelo siga llamando a tools hasta que decida por su cuenta detenerse.',
      },
      {
        title: 'Sin búsqueda web por defecto.',
        body: 'La búsqueda web es un tool que usted activa deliberadamente, en cada despliegue, no una capacidad que llega encendida.',
      },
      {
        title: 'Sin escrituras sin permiso.',
        body: 'Cada operation lleva permisos explícitos y puede exigir confirmación antes de ejecutarse. Una escritura que nadie concedió no ocurre.',
      },
      {
        title: 'Sin código fuente en el admin.',
        body: 'El admin nunca expone ni edita Python. Los cambios de código pasan por su editor y su control de versiones, igual que el resto de su aplicación.',
      },
      {
        title: 'Sin administración anónima.',
        body: 'El admin está desactivado por defecto y siempre exige un usuario autenticado. No hay un estado abierto por defecto que se pueda olvidar de cerrar.',
      },
      {
        title: 'Sin credenciales en claro almacenadas.',
        body: 'initbots.toml y la base de datos de ajustes guardan referencias a variables de entorno y a proveedores externos de secretos. Nunca guardan el secreto en sí.',
      },
    ],
  },

  start: {
    eyebrow: 'Instalación',
    label: 'Empezar',
    lead: 'Instale el paquete, genere un proyecto y ejecútelo.',
    body: 'La guía rápida lo lleva desde un directorio vacío hasta una primera petición contra /v1/chat/completions.',
    uvNote: 'uv es el instalador recomendado.',
    pipNote: 'pip también funciona.',
    docsLinks: 'Documentación',
    linkInstall: 'Instalación',
    linkQuickstart: 'Guía rápida',
    linkConfiguration: 'Configuración',
    linkConcepts: 'Connectors, operations y tools',
    linkCli: 'Referencia de la CLI',
  },

  footer: {
    tagline: 'Simplificando el proceso de crear chatbots.',
    repos: 'Repositorios',
    framework: 'Framework',
    examples: 'Ejemplos',
    skills: 'Skills de agente',
    website: 'Este sitio',
    resources: 'Recursos',
    license: 'Apache 2.0',
    licenseNote: 'InitBots se publica bajo la Licencia Apache 2.0.',
    builtWith: 'Hecho con Astro y Starlight.',
  },
};
