/**
 * Code shown on the landing page. Never translated, in any locale — these are
 * literal file contents, commands, and request bodies.
 *
 * The project tree and `app/main.py` are reproduced from the framework's own
 * architecture notes rather than invented, and nothing here shows command
 * output: fabricating CLI stdout would bind the eventual implementation to
 * whatever this page happened to print.
 */

export const projectTree = `my-bot/
  initbots.toml
  app/
    main.py
    connectors/
    operations/
    prompts/
      system.md
  knowledge/
  data/
    app.sqlite
    chroma/`;

export const mainPy = `from initbots import init_bot

app = init_bot()`;

export const chatRequest = `POST /v1/chat/completions
Content-Type: application/json

{
  "model": "my-bot",
  "messages": [
    { "role": "user", "content": "Where is my order?" }
  ]
}`;

export const installUv = 'uv add initbots';
export const installPip = 'pip install initbots';

export const quickstart = `initbots init my-bot
cd my-bot
initbots run`;
