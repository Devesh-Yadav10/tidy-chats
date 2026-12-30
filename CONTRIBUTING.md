# Contributing

Small fixes and first pull requests are welcome.

## Try your change

1. Fork and clone the repository. There is nothing to install besides Node.js 18 or newer.
2. Run the tests: `node --test tests/chats.test.mjs`
3. Use your copy in Claude Code: `/plugin marketplace add <path to your clone>`, then `/plugin install tidy-chats@tidy-chats` and open a new chat.

## What is where

| File | What it is |
|---|---|
| `plugins/tidy-chats/skills/tidy-chats/SKILL.md` | The instructions Claude follows |
| `plugins/tidy-chats/scripts/chats.mjs` | Reads the transcripts and prints the report |
| `tests/chats.test.mjs` | Tests, with made-up chats |
| `assets/source/` | Source of the images |

## Rules

- The script stays read-only, without network access and without dependencies.
- Nothing is archived without the user's yes, and nothing is ever deleted.
- **Never put real chats into an issue, a test or a screenshot.** They often hold names, keys and private work. Make up an example.
- A bug fix comes with a test that fails without it.
