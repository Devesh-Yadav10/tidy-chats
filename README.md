# tidy-chats

A Claude Code plugin for when you have a hundred chats called "continue" and "check this".

[O‘zbekcha](README.uz.md)

It reads your chats and then, step by step with you:

1. **Finds** which chats are full, finished or unclear.
2. **Names** them after the real work: `Shop: checkout page redesign`.
3. **Saves unfinished work** to a one-page handoff file, checked against the actual code, so a new chat can carry on.
4. **Archives** the ones you approve. Nothing is deleted.

It also tells you about work that exists only on your computer: changes never committed, commits never pushed, a damaged git folder.

## Install

In Claude Code:

```text
/plugin marketplace add behruzbuilds/tidy-chats
/plugin install tidy-chats@tidy-chats
```

Then open a new chat and say "tidy up my chats". You need [Node.js](https://nodejs.org) 18 or newer. Git is optional.

## Where it works

| | Desktop app | Terminal |
|---|---|---|
| Find full and unclear chats | Yes | Yes |
| Write handoff files | Yes | Yes |
| Rename and archive | Claude does it | You get a list and do it yourself |

## Privacy

- The script only reads the transcripts in `~/.claude/projects`. It writes nothing and does not use the network.
- What it prints goes into your chat with Claude, like any file Claude reads. That includes short excerpts from your other chats.
- Common kinds of keys, tokens and passwords are hidden in that output. The filter can miss some, so do not rely on it alone.

## Limits

- A transcript does not record its context window, so "full" is an estimate.
- The transcript format is internal to Claude Code and may change.
- Version 0.1. It has been tried on one Windows computer so far: finding and matching chats on 84 real ones. The archive step has not been run from start to finish through the plugin yet.

## Use the script on its own

```bash
node plugins/tidy-chats/scripts/chats.mjs scan --days 30
node plugins/tidy-chats/scripts/chats.mjs show <id>
```

Tests: `node --test tests/chats.test.mjs`

MIT license.
