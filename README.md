# Apex FTC Companion

A free helper app for any FTC team, made by **Apex Warriors | Team 30451**.

Live: https://apexwarriors.github.io/Apex-FTC-Companion/

It installs on iPads, phones and laptops and keeps working with **no signal**, which matters at events.
The first time it opens, each team types its team number and region, then picks its event from a list (FTCScout knows every event the team signed up for). **Automatic** picks today's event, or the next one, by itself. Settings stay on that device.

## Tabs

| Tab | What it does |
| --- | --- |
| Home | Your next match and your regional and world rankings (from FTCScout) |
| Matches | Live schedule for your event, with your team underlined, and the event picker |
| Scout | Scouting form, reports and a shared pick list |
| Robot | Pre-match checklist and battery tracker |
| Calibration | Calibration Lab: find a good setting (for example shooter speed) from your own test results |
| Learn | Free programming notes for FTC (Java, sensors, driving, testing) |

The gear button in the header changes your team settings at any time.

## Sharing with teammates

- **Team share (QR):** one device shows a QR code, another scans it. No internet or account needed.
- **Backup file:** save everything to a file and open it on another device.
- **Cloud sync (optional):** works only if a Firebase project is added (see [docs/SETUP_FIREBASE.md](docs/SETUP_FIREBASE.md)). Without it, the app works on each device by itself.

## Calibration Lab

Enter measured inputs (such as distance) and the settings that worked (such as motor RPM). The lab fits a curve through your points, recommends a starting setting for a new input, and gives a Java equation you can use in robot code.
Always test recommendations on the real robot.

## Where things are

```
src/
  config/team.js        Team settings (read from the Setup screen) and colours
  App.jsx               Header, update bar and tabs
  screens/              One file per tab, plus SetupScreen.jsx
  components/           Buttons, cards, QR code, Team share window
  lib/                  Sync, schedule, rankings, scoring, updates
public/
  notes/                Learn tab PDFs
  Calibration.html      Calibration Lab
```

## Publish a change

Commit and push in GitHub Desktop. GitHub Actions builds and publishes in about 2 minutes.
Devices get it the next time they open the app with signal (or tap **Update now** if it is open).

## Run on a laptop

```
npm install
npm run dev
```

## Built with

React, Vite, Tailwind CSS, vite-plugin-pwa (offline support), FTCScout API (schedule and rankings), optional Google Firestore, GitHub Actions and Pages.
