# Workout Coach v0.2.0

Duolingo for workouts: simple, rewarding, no chores. A pleeplaaplooplee project.

An installable web app (PWA). It goes on your phone's home screen or your computer's desktop with its own icon, opens full-screen and works offline at the gym. Free to host, and no app store needed.

## What's in the box

| File | What it is |
|---|---|
| `index.html` | The whole app (HTML, CSS and JS in one file, no frameworks) |
| `manifest.webmanifest` | Makes it installable (name, icon, full-screen) |
| `sw.js` | Service worker: offline support |
| `icons/` | App icons (Android, iPhone, desktop) |
| `original/workout-v0.1.html` | The original ChatGPT prototype, kept untouched |
| `CHANGELOG.md` | Version history |

## Your data

- Everything is saved **on your device only** (IndexedDB). There are no accounts and no servers.
- Exercises, routines and workout history are stored separately.
- Updating the app never touches your data.
- **Back up regularly:** More → Download backup. Clearing your browser's site data, or uninstalling the app, deletes everything that isn't backed up.

## How workload (volume) is counted

| Exercise type | You enter | Workload |
|---|---|---|
| Paired dumbbells | weight per dumbbell | weight × reps × 2 |
| One side at a time | weight per side, reps per side | weight × reps × 2 |
| Cable / machine / barbell | stack or bar weight | weight × reps |
| Bodyweight | added weight only | added weight × reps |

Workload is a tally of work done. It is not a strength score, and the numbers can't be compared across different machines.

## Publishing on GitHub Pages (free)

Only do this once Philippe says go.

1. On github.com, create a **public** repo (e.g. `workout-coach`). GitHub Pages on the free plan needs a public repo, or the app can live in a folder of the public `pleeplaaplooplee` site repo.
2. Upload everything in this folder to the repo root.
3. Go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, then **main** and **/ (root)**, then **Save**.
4. After about a minute, the app is live at `https://<username>.github.io/workout-coach/`. It's served over HTTPS, which installation requires.

The app uses relative paths, so it works in any subfolder (e.g. `pleeplaaplooplee.com/workout/`).

## Installing

- **Android (Chrome):** open the link, tap ⋮, then **Add to home screen**, then **Install**. Or use the **Install app** button under More.
- **iPhone (Safari):** tap Share, then **Add to Home Screen**.
- **Computer (Chrome/Edge):** click the install icon at the right of the address bar.

The first visit needs internet. After that, it works offline.

## Releasing an update

1. Change the code and bump `VERSION` in `index.html`.
2. Bump `CACHE` in `sw.js` to match (e.g. `workout-coach-v0.2.1`), and the `?v=` on `catalog.js` in both `index.html` and `sw.js`.
3. Add a CHANGELOG entry, then upload. Phones pick up the update the next time the app opens online.
