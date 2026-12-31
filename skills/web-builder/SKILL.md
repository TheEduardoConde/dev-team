---
name: web-builder
description: Builds and grows web apps and websites, from the choice of stack and hosting to going live. Use for "build a web app", "website for", "add an API", "add login", "add a database", "where should I host this", "deploy the site". Not for native mobile apps.
---

# Web builder

## 1. Choose the plainest thing that works

| Need | Start with |
|---|---|
| Pages, no login, no saved data | Static site on static hosting |
| Pages plus one form | Static site and one serverless function |
| Accounts, saved data, several screens | A full-stack framework the team knows, and a relational database |
| Internal tool for a few people | A small server with server-rendered pages |

Say which one you chose and why. A project's existing stack wins. Check current prices and limits on the host's own page before quoting them.

## 2. Build in thin slices

One slice goes through everything: screen, API, data, test. Finish it before starting the next. Order: the riskiest unknown first, then the main path,
then the edges, then polish.

## 3. Rules for each layer

**Data**
- Change the schema only through migrations kept in the repository. Test one on a copy with old data in it.
- Put the rules that must never break in the database too: unique, not null, foreign keys.
- Store money in whole cents or a decimal type, and times in UTC.

**Server**
- Check every input at the edge. Check permission on every request, for that record, on the server.
- Make it safe to send a write twice. People double-click, and networks retry.
- Outside calls need a time limit, and a plan for when they fail.
- Errors: details in the log, a plain sentence for the user, no private data in either.

**Browser**
- Nothing secret reaches the browser. Know which settings your framework makes public.
- Show loading, empty and error states. Keep what the user typed when a save fails.
- Never insert untrusted text as HTML.

**Rules shared by all of them** (prices, limits, who may do what) live in one place as plain functions, apart from the screen. That is what makes them
easy to test.

## 4. Go live

Check these, show the owner the results, and get their yes before you deploy:

1. The production build runs, and the main path works in it, not only in development.
2. Settings and secrets are in the host, not in the repository.
3. The data is backed up, and a restore into a separate copy was tried once. Never test a restore over live data.
4. Errors are recorded where someone will see them.
5. A check looks for something that proves it works, such as data on the page. A page can answer "OK" and show nothing.
6. The previous version can be put back, and you know the steps.
7. A spending alert is set if the host charges by use.

After deploying, open the live address and do the main task yourself. That is the proof.
