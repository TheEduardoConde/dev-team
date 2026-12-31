# Simulation testing: let the computer use the whole product

Hand-written tests check what you thought of. A simulator makes random **legal** moves from start to finish, hundreds of times, and after each one asks:
"is anything impossible true now?" You need both. Examples prove that a rule is right; simulation proves that the rules stay right together.

**Use it** when many small steps build on each other: games, money, bookings, multi-step forms, sync, imports, editors with undo.
**Skip it** for a static page or one formula.

## What the product needs

1. **Rules apart from the screen,** as pure functions: state + action gives a new state, or a refusal a person can read.
2. **No hidden chance or clock.** Pass in the seed and the time, so that any run can be repeated exactly.
3. **One list of facts that must always hold.** Run it in the real product after each action too, and refuse to save a broken state.
4. **History as a list of actions** that can be replayed.

If these are missing, building them is the first testing task.

## Layers

| Layer | Proves |
|---|---|
| 1. Examples | Each rule matches its source |
| 2. Simulated whole runs | The rules hold together |
| 3. Replay and saving | Nothing is lost; old saves still open; a damaged file is refused |
| 4. Server with several users | Two at once: exactly one wins |
| 5. Real browser | A person can do it |
| 6. People and real devices | It makes sense |

Test a bug in the lowest layer that can catch it.

## The simulator

Copy `../assets/simulator.mjs`. It has no dependencies.

- Use its seeded generator, never `Math.random()`.
- **Lean the random choices toward progress,** or runs never reach the late states where the rare rules are.
- Loop over sizes, options and seeds. Every failure in a run prints its seed and options.
- **Count that rare things happened.** A green run that never touched the new feature proves nothing about it.
- Cap the steps, and expect most runs to finish.

## Check after every step

- **Conservation:** what left one place arrived in another.
- **Nothing impossible:** negative, doubled, over the limit, in two places.
- **Secrecy:** search all that a user receives for what they must not know.
- **Input untouched:** applying an action never changes the previous state.
- At the end, replaying the history gives the same state.

## In the browser

- Write one function that reads the screen and makes one legal move, **using only what a person can see**. If it gets stuck, so would a person.
- Find controls by role and name. That tests accessibility at the same time.
- Reach a rare state by simulating in code, saving it, and loading the save.
- Measure the layout in the page: nothing cut, overlapping or off the edge.

## Break it on purpose

**Only on a local or test copy with made-up data. Never the live product, and put every protection back afterward.**

Kill the server in the middle of a save. Damage a file. Cut the connection. Send the same action twice. Open two windows. Try someone else's turn. Switch an
option off while the thing it controls is open. Turn off a protection and see its test fail: a test that never failed proves little.

## Honest limits

- Simulated users don't misunderstand, get bored or miss a button.
- The simulator knows the rules as you understood them. If that is wrong, everything passes. Check with the source.
- "Few bugs found" means few found in the use it has had. Say what no real person or device has tried yet.

## Other products

| Product | Random actions | Always true |
|---|---|---|
| Ledger | Add, transfer, edit, delete, import twice | Balances equal the sum of entries; the second import adds nothing |
| Bookings | Create, move, repeat, cancel, change time zone | No double booking; undo restores the state |
| Notes with sync | Edit on two devices, offline, late arrival | No text is lost; both devices end up equal |
| Data pipeline | Rows shuffled, missing, doubled | Counts add up; a second run gives the same output |
