# Slow Set

James's slow strength training log: weight and time under load, two programs, streaks, a body map and progress charts.

It runs as an iPhone Home Screen web app and works without signal.

## Where the data lives

- On the phone, saved the moment a set stops (two copies, plus a copy from the start of each of the last 14 days).
- In a backup file, saved from Settings to iCloud Drive.
- Optionally in a Google Sheet, copied automatically when there is signal (see `google-sheet-script.gs`).

None of the workout data is stored in this repository.

## Files

- `index.html`: the whole app.
- `sw.js`: keeps a copy of the app on the phone so it opens offline.
- `manifest.webmanifest`, `icons/`: Home Screen name and icon.
- `fonts/`: Big Shoulders Display and Atkinson Hyperlegible Next (SIL Open Font License, see the licence files).
- `google-sheet-script.gs`: the script to paste into the Google Sheet.

## Rules the app keeps

- No sound.
- The weight never changes by itself.
- The timer ring fills at the target time (default 120 s).
