# Dev Team

A full-stack development team for Claude Code, in nine skills. For one person, or a few, who build real products and want them finished: specified, designed, tested, reviewed and released.

You are the owner. You decide scope, look and release. The team does the rest and shows proof.

## Install

```sh
claude plugin marketplace add TheEduardoConde/dev-team
claude plugin install dev-team@dev-team
```

Then ask for something in your project: **"I want users to be able to export their list."**

## The team

| Skill | Does |
|---|---|
| `product-lead` | Runs a change from request to verified release, and holds the gates |
| `requirements-analyst` | Turns a request into a card with criteria you can test |
| `product-designer` | Specifies the screen, every state included, and gets your yes before the build |
| `project-starter` | Sets up a new project, or brings an old one up to standard |
| `web-builder` | Chooses the stack, builds in thin slices, goes live safely |
| `test-engineer` | Decides how each criterion is proven, and writes and runs the tests |
| `code-reviewer` | Finds bugs and security problems, with a concrete failure for each |
| `release-engineer` | Branches, commits, pull requests, versions, releases, in plain words |
| `android-release` | Gets an Android app through Google Play |

Use one alone ("review this branch") or let the lead run them all.

## What makes it different

- **Nothing is done without proof.** The lead and the test engineer end with what was checked, how, and what wasn't.
- **Simulation testing.** For products where many steps build on each other, a small simulator plays hundreds of random legal runs and checks after each step that nothing impossible happened.
- **You approve what matters.** Merging, publishing, spending and deleting wait for you.
- **Short files.** A skill loads when it is needed, and details load only when read.

Try the simulator:

```sh
node skills/test-engineer/assets/simulator.mjs
node skills/test-engineer/assets/simulator.mjs --bug
```

The second one plants a bug, and the simulator finds it and prints the seed that repeats it.

## Limits

- Skills are instructions, not enforcement. Use branch protection, permissions and hooks for rules that must never be broken.
- There is no iOS release skill.
- Store and hosting rules change. The skills tell Claude to check the current page; you should too.
- A review by an AI does not replace a security audit.

## Develop

```sh
node --test
claude plugin validate --strict .
```

The tests and the simulator need Node 20 or later. The skills need nothing.

MIT license. Not affiliated with Anthropic or Google.
