# Checks by stack

Read only the part you need. If the project's documentation says otherwise, it wins.

## Web app, TypeScript or JavaScript
- What runs on the server and what in the browser? No server-only module or secret in the browser bundle.
- API routes and server actions check input and permission themselves. Hiding a button isn't permission.
- No new `any`, forced casts or `!` to silence an error.
- Every promise is awaited or handled on purpose.
- Effects and subscriptions clean up after themselves.
- Caching is intended: could one user be shown another's data?
- Cookies are `HttpOnly`, `Secure` and `SameSite`. Changes to data are protected against cross-site requests.

## Browser extension (Manifest V3)
- The service worker can stop at any time: state is in storage, and listeners are registered at the top level.
- It asks for the fewest permissions and sites that work.
- No remote code or `eval`. Page content never goes in as HTML.
- Messages from pages and content scripts are checked before anything acts on them.

## Android, Kotlin
- No disk or network work on the main thread.
- Coroutines belong to a lifecycle, not to `GlobalScope`.
- No activity, view or context kept in a view model or singleton.
- State survives rotation and the process being stopped.
- Permissions are checked when used; exported components are deliberate.
- Database changes have a tested migration.
- No secrets in resources or `BuildConfig`: both can be read from the app file.

## Python, data pipelines
- Running it twice gives the same result. Output goes to a temporary file, then gets renamed.
- Rows in and rows out are counted. Dropping or merging rows is reported, never silent.
- Types, encodings and time zones are stated when files are read.
- Map data: the coordinate system is known and the same on both sides of a join.
- Large files are read in pieces.

## SQL and databases
- Values go in as parameters, never pasted into the query text.
- Several writes that belong together are in one transaction.
- New filters and joins on large tables have an index.
- Money is not stored as floating point.

## Features that call a language model
- Text from users, files or pages can carry instructions. What can the model reach if it obeys them?
- Output is checked before it is saved, shown as HTML or run.
- Time limits, spending limits, and a sensible result when the call fails.
- The provider's key stays on the server.
