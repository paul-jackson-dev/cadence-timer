# Cadence Timer

A home-screen web app that plays evenly spaced beeps for workout sets.
Defaults: 15 seconds to get ready, then 15 beeps, 34 seconds apart.

There is nothing to build. `index.html` is the whole app, and `sw.js` saves it
on the phone so it works offline.

## Put it on GitHub Pages

1. Create a public repository and push these files to its `main` branch.
2. In the repository, open Settings, then Pages. Choose "Deploy from a branch",
   then `main` and `/ (root)`.
3. The app appears at `https://<username>.github.io/<repository>/`.

## Put it on an iPhone

1. Open the link in Safari, tap Share, then Add to Home Screen.
2. Open it once from the new icon while online, so it is saved for offline use.

After you push a change, the phone downloads it the next time the app is opened
online and shows it the time after that.

## How it works

The whole workout is made into one audio track, which is what lets the beeps
carry on when the phone locks. The track includes a very quiet 20 Hz tone that
stops Bluetooth speakers going to sleep between beeps. Resuming from pause steps
back up to 3 seconds if a beep is due, so the speaker has time to wake.

Playing the track pauses music from other apps.
