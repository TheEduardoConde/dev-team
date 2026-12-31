---
name: android-release
description: Prepares an Android app for Google Play - release build, signing, testing tracks, staged rollout, store listing and policy forms. Use for "publish to the Play Store", "release build", "AAB", "keystore", "staged rollout", "Data safety form", "store listing", "Play Console". Not for building app features.
---

# Android release

Google changes its rules often. Before relying on a number or a requirement here, check the current Play Console Help page, and say when you read it.

## Two hard rules

1. **Never open, print, copy or commit a keystore or its passwords.** Build files refer to them by path or environment variable. The owner creates the key;
   give them the command.
2. **The owner presses the buttons that reach users:** upload, promote, start or raise a rollout, change price or listing. You prepare all of it.

## Each release

1. The work is merged and the checks are green (`release-engineer`).
2. `versionCode` goes up for every upload, even a rejected one. `versionName` is for people.
3. Build the bundle (`./gradlew bundleRelease`). Record its path, size and version.
4. Get the **release** build onto a real device through internal testing and do the main task (a bundle can't be installed directly). Code shrinking breaks things that debug builds hide.
5. There too, upgrade from the version installed from Play, with realistic data in it. A failed database migration is the worst release bug.
6. Write the "What's new" text from the changelog.
7. Go from internal testing to closed testing to production. New accounts may have to run a closed test first; check the current rule.
8. For an update, roll out in steps, such as 10%, 50%, 100%. Look at crashes and freezes in Android vitals before each step. Stop if they are worse than the last version.

A release on Play can't be taken back, only halted and replaced by a higher version. Decide beforehand what would make you stop.

## First time only

- Upload key made by the owner, with two offline copies; Play App Signing on.
- Package name chosen with care. It is permanent.
- Target API level at what Google requires now.
- Data safety form that matches what the app **and its libraries** really collect.
- Content rating, privacy policy address, and account deletion if the app has accounts.
- A reason for every sensitive permission. Drop those you can't justify.

## Store listing

Say what the app does in the first line. The first screenshot shows the main benefit, not a menu. Claim only what the app does. Ask for a review with the
in-app review API after a success, never on first open, and never offer a reward for one.

## Keys inside the app

Anything shipped in the app can be extracted. A paid service's key belongs on your server, with a limit per user. If users bring their own key, keep it
encrypted with the Android Keystore, and never log it.

End with **Proof:** the version, the bundle, the devices tested, and what is still waiting for the owner.
