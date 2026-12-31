---
name: project-starter
description: Starts a new software project, or brings an existing repository up to a basic standard with docs, tests, CI and secret handling. Use for "new app", "start a project", "scaffold", "set up a repo", "add CI", "clean up this repo". Not for feature work in an app that is already set up.
---

# Project starter

## 1. Three questions first

For a new product, ask them together, with your own guess for each:

1. What does it do better than what already exists?
2. Who will use it on day 100?
3. What upkeep will it need, and who does that?

"Just for me" is a full answer. It means simpler, not no. Search for something that already does the job, and say so if you find it.

## 2. Decide and write down

What it is, who it's for, the first release, what is left out, and the stack with one reason. Put it in `docs/REQUIREMENTS.md`. Prefer the plainest
stack that does the job and that the owner can keep running.

Check that the name is free in the owner's folders and on their Git host. Never overwrite an existing folder or repository.

## 3. Create

Use the stack's own generator when it has one. Then make sure these exist:

| File | Holds |
|---|---|
| `README.md` | What it is, how to run it, how to test it |
| `CLAUDE.md` | Only what an assistant can't find by looking: commands, traps, decisions. Keep it short |
| `CHANGELOG.md` | Changes a user would notice |
| `.gitignore` | Build output, dependencies, `.env`, keys, local databases |
| `.env.example` | Names of the settings, never their values |
| `docs/backlog/` | One card per change |
| `docs/TEST_PLAN.md` | What is covered and what isn't (`test-engineer`) |
| CI workflow | Install, lint, build, test on each pull request |

- One command runs every check on the developer's computer. CI runs the same one.
- Secrets live outside the repository. Commit nothing until `.gitignore` covers them.
- Don't keep a Git repository inside a file-sync folder. Sync tools can corrupt `.git`.

## 4. First commit

With the owner's yes, commit the scaffold on `main`, then branch. Creating a remote repository is visible outside this computer: ask first, and make it private unless told
otherwise.

## Existing repository

Look before changing: how it builds, whether the tests pass, what is uncommitted. List what is missing from the table above, get one yes, and work on a
branch. Don't delete documents or branches without asking.

End with **Proof:** the check command's output and the file list.
