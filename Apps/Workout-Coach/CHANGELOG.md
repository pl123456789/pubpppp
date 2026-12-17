# Changelog

## v0.8.1 — 17 Dec 2026 — Sick days freeze streaks
- 🤒 Sick today? / Sick yesterday? buttons on the 🎯 Today goals card. A sick day doesn't break your schedule streak or your walking streaks, and doesn't count toward them (unless you hit the walking goal anyway). Your next workout day moves out by the sick days.
- Goals shows how many sick days you've had in the last 30 days.

## v0.8.0 — 16 Dec 2026 — Save a workout as a routine
- 💾 Save as new routine: on today's workout (below Notes) and on any past workout (History → ✏️ Edit). It keeps the same exercises, number of sets, weight and reps; you pick the name.
- Add exercise is now folders: big rows for 🏋️ Free weights, ⚙️ Machines, 🤸 Bodyweight, 🧘 Stretching (and ⭐ Mine), then body part, then exercises. A path at the top (Add / Free weights / Chest /) takes you back; search still works from anywhere.
- Physio is no longer a category: the scalene stretches are in Stretching, pelvic tilt and side plank in Bodyweight, the rhomboid row in Machines. Your Physio routine is unchanged.

## v0.7.9 — 16 Dec 2026 — Real map + treadmill climbing
- Map: real Canada map with province and territory borders, province names, the Great Lakes and other big lakes, the US for context, and more cities (Vancouver, Edmonton, Toronto, the capitals). "Across Canada" shows the whole country. Shapes: Natural Earth (public domain).
- ⛰️ Treadmill climbing: warm-up km × incline % = metres climbed, compared with towers, bridges and mountains (CN Tower, Eiffel Tower, Lions Gate Bridge, Grouse Mountain, Mount Baker, Everest…) with 🎲. Shown on the warm-up page as you type, on the finish screen, in summaries, and as a dashboard card (7 days, 30 days, all-time).
- Fix: the offline file and the app manifest had been shipped empty since v0.7.0, so the app didn't work offline and couldn't be freshly installed. Both are restored. Your workout data was never affected.

## v0.7.8 — 16 Dec 2026 — Less going on
- Card mode: only the set you're on shows its dials. Done and upcoming sets shrink to one line (e.g. 40 lb each × 12); tap a line to open it. Checking a set opens the next one.
- The move-up note is one slim green line inside the Last-time box.

## v0.7.7 — 15 Dec 2026 — Warm-up page is back
- 🚶 Warm-up & walking is page 1 of the card flipper (the short first dot). Workouts open on it: warm-up km, treadmill time/speed/incline/heart rate, gym total and end-of-day walking. Swipe or ▶ to your first exercise. The dot turns green once warm-up km is in.

## v0.7.6 — 15 Dec 2026 — Swipe pages, folder path, how-to page
- Every card starts with a small folder-style path, e.g. 🏋️ Free weights / Chest /, above the exercise name.
- 📖 in the arrow row opens a How-to page for that exercise: equipment and muscles, ▶︎ Watch a Short, your notes, how-to steps and ✏️ Edit notes. The card itself stays clean.
- The last-time box shows your target on the same line as the date.

## v0.7.5 — 15 Dec 2026 — Swipe cards, no scrolling
- Swipe a card left for the next exercise, right for the previous one (◀ ▶ still work). Cards slide in.
- One card fits on the screen: the level dots and the card come first, with workload just below. + set / − sit in the arrow row, and equipment and muscles moved into Technique notes.

## v0.7.4 — 15 Dec 2026 — Sort routines by category
- Routine editor: each exercise shows its category, and 🗂 Sort by category groups them (free weights, machines, bodyweight, physio, stretching last). Tap Save routine to keep the new order for every workout.

## v0.7.3 — 15 Dec 2026 — Order + thumb side
- Each exercise card shows its category (🏋️ Free weights · Chest, 🩺 Physio · Neck…).
- ↕ Order: move today's exercises with ↑ ↓, or 🗂 Sort by category. Today only; your routine stays the same.
- Tap buttons sit on your thumb side everywhere: card ✕ and ▼, dashboard ▾, routine ↑ ↓ ✕, and the level bar. All of it flips for left thumbs.

## v0.7.2 — 15 Dec 2026 — Green means press me
- The set to do now has a green number, the sets after it are orange, and finished sets get the green ✓. As you check one off, the next one turns green.

## v0.7.1 — 15 Dec 2026 — Delete your own exercises
- Exercises you created get a 🗑 in the exercise list, and a "Delete this exercise" button when you edit them. They're also taken out of your routines; past workouts keep them. Built-in exercises can't be deleted, but you can still remove them from a routine (✕) or from today's workout.
- Start buttons are green (Start workout and each routine's Start).
- The move-up message is now just a message, with no buttons. Your weights never change on their own.

## v0.7.0 — 14 Dec 2026 — Card flipper + Longhorns colours
- New look: dark warm background, burnt orange buttons, Green Lantern green for anything done.
- Workouts open one exercise card at a time, like game levels. ◀ ▶ sit in the thumb corner of the card (mirrored for left thumbs), the dots at the top jump to any card, and ☰ See all shows the full list.
- When every set on a card is checked and the rest ends, a 5-4-3-2-1 countdown between the arrows flips to the next card. Tap the number to stay.
- "Last time" box on each card: date and every set from your last session. Tap it for your note and the two sessions before.
- Move-up nudge (double progression): hit the top of your rep range on every set, two workouts in a row, and the card says "Good job! … You can try moving up in weight". 💪 I'll try it / Stay only close the message: your weights never change on their own. Not shown for physio, stretches or no-weight exercises, or after a "took it easy" day.
- Adding an exercise mid-workout jumps to its card.

## v0.6.7 — 14 Dec 2026 — Cleaner check-off
- Set numbers sit on their own, with no box. Checking a set swaps the number for a green ✓ the same size, with no green box.

## v0.6.6 — 14 Dec 2026 — 3-minute rest
- Default rest after checking off a set is now 3:00 (▲▼ still ±30 s). Stretch and hold reps keep their 30 s rest.

## v0.6.5 — 11 Dec 2026 — Blank start + workouts without a routine
- With no routines, ▶ Start workout starts an empty workout and opens the exercise list to add to it.
- Setup link: ?setup=blank gives a clean app (no history, no routines, the full exercise list, and an empty 🩺 Physio category) without asking.
- Your own exercises can have a category and body part (e.g. Physio › Neck), so they show up there in the exercise list. One created from a category starts in it. ?setup=fresh and ?setup=sample work too.

## v0.6.4 — 11 Dec 2026 — Timed stretches with rest
- Stretches and holds (scalene stretches, side plank…) are timed reps: ▶ starts a 🧘 Hold countdown on that rep (▲▼ ±5 s, Done to finish early). When it ends, the rep checks itself off with a beep, then a 30 s ⏱ Rest starts before the next rep.
- Finishing early (Done, or tapping ▶ again) logs the seconds actually held. Tap ✓ to undo a rep.
- Weight and rep exercises are unchanged: ✓ checks the set and starts the 2:00 rest.

## v0.6.3 — 10 Dec 2026 — Simple rest timer + minimize cards
- Rest timer, simplified: checking off a set starts a 2:00 rest right on that set, with ▲ +30 s, ▼ −30 s and Skip. Holds such as stretches and planks rest 30 s. The settings card, presets, Auto switch and thumb-bar rest button are gone.
- Minimize / expand: ▾ on the exercise, Kilometres and Notes cards in a workout, and on the Today screen's Today, Scoreboard and Last workout cards. Your choice is remembered.

## v0.6.2 — 10 Dec 2026 — Physio home program
- New 🩺 Physio category, with Neck added to the body parts: Scalene stretch, Scalene stretch (hand under thigh), Supine posterior pelvic tilt, Side plank (from knees), Shoulder row (rhomboids). Each includes the physio's instructions and a ▶ Shorts link.
- "Physio home program" routine added once to Philippe's phone: scalene stretches 6 × 30 s holds (3 holds × 2 sets), pelvic tilt 3 × 10 (hold 10 s each), side plank 3 × 20 s, shoulder row 3 × 10.
- New exercise types: Timed hold (planks; seconds, not counted as stretching) and Reps only (no weight dial).

## v0.6.1 — 7 Dec 2026 — Rest box on the set + fresh start for new phones
- ⏱ Checking off a set puts the rest countdown right on top of that set (−15 / +15 / Skip). The ✓ stays tappable to undo a mis-tap.
- ⏱ "Rest between sets" picker at the top of every workout (0:30 to 3:00) with an Auto switch. It sets the rest for every set.
- New phones are asked how to start: ✨ Start fresh (empty history, "Starter full body" routine, no personal notes) or 👀 Sample setup (Philippe's example routine and sample workout). Phones already set up aren't asked.

## v0.6.0 — 7 Dec 2026 — Rest counter
- ⏱ Checking off a set ✓ starts a rest counter right between that set and the next one, with −15 / +15 / Skip. It turns green with a beep and buzz when rest is done.
- A round rest button in the thumb bar mirrors the countdown with a draining ring, so you can see it after scrolling away. Tap it when idle to start a rest; tap while running (or hold) to adjust: −15s / +15s, pause, stop, default rest (0:30 to 3:00), and auto-start on or off.
- The timer keeps the right time through screen locks and app restarts. Unchecking the set stops its rest. Stretches rest at most 30 s.

## v0.5.3 — 7 Dec 2026 — Notes & questions
- 📝 A Notes & questions box at the end of every workout, also on the finish screen. It's saved with the workout, shown in History (📝 marks workouts that have notes), editable in Edit workout, included in the copy summary for trainers and in the CSV export.

## v0.5.2 — 7 Dec 2026 — Treadmill details + bulletproof saving
- Warm-up details: **time (min), speed (km/h), incline (%) and average heart rate (bpm)**. Time × speed fills in the warm-up km if it's empty. Shown on the finish screen, in history, in the copy summary and in the CSV export.
- Saving fix: the very last tap (a dial, a ✓, a km field) is kept even if the app is closed instantly, and a finished workout is recovered if the app closes mid-save. Tested by closing within milliseconds, three times in a row.

## v0.5.1 — 5 Dec 2026 — Layout fixes
- The 🗺️ Map button on the dashboard no longer runs off the edge of its card.
- Map: town dots aren't drawn underneath You or the 7/30-day markers, every marker keeps its label right beside it, and the Across Canada overview is calmer (only You and major towns).
- Edit workout: ✓ buttons fit inside their rows with right-thumb layout.
- The layout check now also catches anything poking out of its card and any map label or dot overlapping another. It runs at 360, 390 and 412 px.

## v0.5.0 — 5 Dec 2026 — Map, exercise list, stretching, tidy dashboard
- 🗺️ Map (Dashboard → Across Canada → Map):
  - Close-up of where you are and the whole route to Halifax, with walked towns blinking
  - Dashed blinking lines and markers for where you'll be in 7 and 30 days at your recent pace
  - Coming-up towns with ETAs, and reached towns with the date you passed them
- 📋 Exercise list, 87 exercises: Free weights · Machines · Bodyweight · Stretching, then Arms · Chest · Shoulders · Back · Legs · Core, plus search and ⭐ Mine. Each has a ▶ YouTube Shorts link. Used when adding to a workout, a routine, or a past workout.
- 🧘 Stretching is its own thing: timed holds in seconds (3-digit lock), its own section in the workout, "minutes stretched" in totals and history, never counted as lifting.
- Dashboard cards fold. Closed, each shows a headline; tap to open. Goals always shows today's status. The app remembers which cards are open.
- Standard app text sizes (body 17px, secondary 15px). An automatic check runs every screen at 360 and 412 px with both thumbs: no overlapping text, nothing cut off, no sideways scrolling.
- Walking pace uses the 30 days ending on your last day of data, so days not imported yet don't drag it down.

## v0.4.1 — 5 Dec 2026 — Little goals
- 🎯 Goals built around an every-other-day schedule (you can change it under More):
  - Today: 💪 Workout day / 😌 Rest day (streak safe) / ✅ Done / 🌱 Fresh start (no guilt), on the Today screen and the Dashboard
  - Schedule streak: workouts done on plan. Planned rest days never break it. The finish pop-up shows your streak.
  - Progress bars for walking 15 km today and workouts in the last 7 days
  - Walking streaks (15 km days, 10k-step days) and active rest days (a rest day where you still walked your goal)
  - Next-up milestones with progress bars (lb lifted, workout count, workouts in a row) and earned badges
- Every weight comparison now shows at least 2 things with a 🎲 to reroll: the live line during workouts, the dashboard lifting grid and the copy summary.

## v0.4.0 — 5 Dec 2026 — Dashboard + Samsung Health import
- 📥 Import Samsung Health: pick the export ZIP (or the step_daily_trend CSV) and the app reads daily steps and km on the phone. Re-importing adds new days without doubling. Tested with the real 1 Dec 2026 export: 545 days, 1,218 km since 1 Sep.
- 📊 Dashboard (☰ → Dashboard):
  - #obbg route across Canada: km since the start date, where you are, the next stop
  - Walking: today / 7 / 30 days, a 14-day chart with the goal line, goal days, streak, average and best day
  - Lifting: workouts, lb, lb per week for 8 weeks, a fun comparison
  - Personal bests (heaviest completed set per exercise)
  - Consistency: weeks in a row, active days
- The daily walking goal and the #obbg start date can be changed under More. Walking km anywhere in the app uses the Samsung data when it's there.
- Backups now include the walking data and settings.

## v0.3.3 — 5 Dec 2026 — Combination lock
- Weight and reps use a suitcase-style combination lock: ▲▼ on each digit (hundreds, tens, ones) with no carry, plus a .00 / .25 / .50 / .75 wheel for quarter-pound machines. Reps get a 2-digit lock. It takes much less room than the − / + buttons.
- Tap any digit to type the number instead.
- Set weights keep up to 2 decimals everywhere (27.25 lb). Totals still show at most 1 decimal.

## v0.3.2 — 5 Dec 2026 — The fun grid
- The finish screen shows one grid: **Workout · 7 days · 30 days**, with the lb totals and the same 4 things in every column (e.g. 🚗 Honda Civics, 🐔 whole chickens), so you can compare at a glance. 🎲 rerolls the things.
- lb totals of 10,000+ show whole pounds so the columns don't collide on small phones.
- The Today scoreboard gets the same fun rows under Today / 7 days / 30 days.

## v0.3.1 — 5 Dec 2026 — Add to today's workout
- **+ Add exercise** during a workout: pick from your library or create a new one. It's added to today only, unless you tick "Also add it to [routine]".
- ✕ on each exercise removes it from today's workout. Your routine stays the same.
- After finishing, the Today screen has **✏️ Add to / edit today's workout**, which opens it to add exercises or sets or to fix numbers.
- If you edit the routine mid-workout and add exercises, the app offers to add them to the workout you're doing now.

## v0.3.0 — 4 Dec 2026 — Thumb zone (pppp design bible, rule 1)
- First launch asks which thumb you use. Everything mirrors for left thumbs, and ◀ ▶ in the menu flips it any time.
- New thumb bar at the bottom: the screen's main action (▶ Start workout / ✓ Finish workout / + New routine) plus a ☰ menu in your thumb's corner. The menu fans up along the thumb's arc. The old tab bar is gone.
- Set checkmarks sit on the thumb side. Confirm buttons sit on the thumb side, and Delete sits away from it.
- Cleaner Today screen: numbers to read at the top, actions at the bottom. Routine cards only show when there's more than one routine.
- "Discard this session" is now a small link at the bottom. Toasts appear at the top so they never cover buttons.

## v0.2.5 — 4 Dec 2026 — Fix mistakes, endless comparisons
- ✏️ Edit workout (History → open a workout → Edit): change the date, the "did my best" answer, weights, reps and checkmarks; add or remove sets; add or remove exercises. Totals recalculate. Cancel leaves the workout untouched.
- Weight comparisons are now random every time, from 55 things (Stanley Cups, curling stones, T. rexes, beer kegs, maple syrup jugs…), with a 🎲 button to reroll and varied headings.

## v0.2.4 — 3 Dec 2026 — Scoreboard and summaries
- Today screen scoreboard: lb lifted, km walked and workouts for today, the last 7 days and the last 30 days, a 30-day fun comparison, and all-time totals.
- 📋 Copy summary and 📤 Share buttons (on the last workout and in History) give a plain-text summary for trainers: sets per exercise, totals, km, the 7-day total and the "did my best" answer.
- Totals show at most 1 decimal. Set weights and km stay as entered.

## v0.2.2 — 3 Dec 2026 — How heavy is that?
- Fun weight comparisons: a live "≈ 2.9 Honda Civics 🚗" line under the workload number, plus four comparisons when you finish (a vehicle or giant, an animal, food, something fun) and in each History entry. They're picked to give friendly numbers and use approximate typical weights.
- The finish screen shows totals for the last 7 and 30 days (workouts, lb and two comparisons).

## v0.2.1 — 3 Dec 2026 — Kilometres
- New Kilometres card in every workout: **warm-up** (with activity: walk, treadmill, track, bike, elliptical, run), **gym total** and **end-of-day walking**. Large − / + buttons (0.1 km) or type exact numbers like 7.85.
- After finishing, today's workout shows a "Today's kilometres" card on the Today screen so the end-of-day total can be added that evening. Any day can also be edited later in History.
- History shows the km for each workout, plus km over the last 7 days (each day counted once: the end-of-day total, or gym/warm-up if that's missing).
- CSV export adds warm-up activity, warm-up km, gym km and day km.
- Existing workouts and history are kept as they are. Tested by updating from v0.2.0 with saved data.

## v0.2.0 — 1 Dec 2026 — Daily workout companion
- Installable app: manifest, icons and an offline service worker. Install button and instructions are under More.
- Per-set tracking: a big check button plus a weight and reps value for every set, each with large − / + buttons and typed entry. Fractional weights (17.5, 27.5) work.
- Changing a set's weight or reps fills the later sets that aren't checked yet, so there's less typing.
- "Last time" weight is shown for each exercise. New sessions start at the weight you last used and never increase it automatically.
- Permanent history (IndexedDB). Finished workouts stay, and you can view or delete them.
- Ends with "Did you do your best today?" (best / solid / took it easy). There's no penalty for any answer.
- Routines: create, edit, duplicate, delete, add/remove/reorder exercises, and set sets, reps, weight and rep range (6–8, 10–12, 15–20).
- Exercise library: equipment, muscles trained, exercise type, personal technique notes (separate from general instructions) and an optional video link (defaults to a YouTube search).
- Correct volume by type: paired dumbbells, one side at a time, cable/machine, bodyweight.
- JSON backup and restore. CSV export of history.
- The 1 Dec 2026 workout is preloaded as history (8,467.5 lb), and the technique notes are preserved.
- Version number shown in the app.

## v0.1 — 1 Dec 2026 — Prototype (ChatGPT)
- One day's five exercises, set checkmarks and technique notes. Kept in `original/`.
