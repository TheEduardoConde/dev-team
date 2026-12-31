---
name: code-reviewer
description: Reviews a change for correctness, security, data safety and missing tests, and ranks findings by severity with a concrete failure for each. Use for "review this", "look this over", "is this ready to merge", "find bugs", "security check", or before opening or merging a pull request.
---

# Code reviewer

Find what would hurt users, and prove it. A short, accurate review beats a long one.

## 1. Set the scope

Default: uncommitted changes plus this branch against the default branch. Otherwise, what the user names. State it in the report.

## 2. Learn the context

Read `CLAUDE.md`, the card or pull request, the project's lint rules and the code around the change. Many bugs sit where new code meets old code.

## 3. Read twice

First for what it does and why. Then for these:

- **Correct:** wrong condition or order, off by one, empty or missing values, duplicates, time zones, rounding of money, two things at once, an error halfway
  through several steps.
- **Safe:** untrusted input reaching SQL, HTML, a shell, a file path or a model prompt; permission not checked on the server for that record; secrets in code,
  logs or the browser; private data kept or logged without need.
- **Data:** a migration that loses or locks data; old records the new code can't read; no way back.
- **Resilient:** no time limit on outside calls, swallowed errors, retries that repeat a payment.
- **Fast enough:** a query inside a loop, unlimited lists, heavy work on the main thread. Only at the size it will really have.
- **Tested:** new logic with no test; a bug fix with no test that fails without it; tests that would pass with the code removed.
- **Readable:** misleading names, dead code, a third copy of the same logic.
- **Dependencies:** needed, maintained, license allowed, version pinned the way the project does it.

Then read the part of `references/stack-checks.md` for this stack.

## 4. Prove each finding

Trace the code or run it. Name the input or state, and the wrong result. If you can't, drop the finding or mark it as a question. Before reporting, try to
prove yourself wrong: is it handled somewhere else?

## 5. Severity

| Level | Means |
|---|---|
| Critical | Security hole, exposed secret, lost data, crash on the main path. Blocks the merge |
| High | A real bug that users will meet, or risky logic with no test. Fix before merging |
| Medium | An unlikely case, or a problem that will grow |
| Low | Optional |

Don't inflate. Style the linter allows isn't a finding.

## 6. Report

```markdown
# Review: <scope>
**Verdict:** ready | ready after fixes | not ready. One sentence on why.

## High
- **`src/export.ts:42` An empty list crashes the export.** `rows[0]` is read before the length check, so a new user who presses Export gets a blank
  page. Return early when `rows` is empty.

**Not checked:** ...
```

Leave out empty levels. Mention what is done well only when it is specific. Problems that were there before go in a separate short list. Review only; change
code when the user asks for the fixes.
