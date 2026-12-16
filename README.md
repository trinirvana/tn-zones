# Tri Nirvana Zones

Daily training zones adjusted for heat, humidity, sun, wind, air quality and how the athlete feels, built on the Tri Nirvana Mastery Matrix (Reality · Time · Elements · Heart).

## What happens automatically

| Step | Source | Athlete does |
|---|---|---|
| Location | Phone GPS (asked once), then remembered | Taps "Allow" the first time |
| Temperature, humidity, sun or cloud, wind | Open-Meteo current conditions | Nothing |
| Air quality (PM2.5) | Open-Meteo air-quality API | Nothing |
| Zones, HR cap, effort, fluids | Calculated in the app | Picks session and feel (2 taps) |

- On reopen, zones load by themselves once the app knows where the athlete is.
- Location blocked → the athlete types a town (found with Open-Meteo geocoding).
- Offline → the athlete can type temperature and humidity by hand.
- Zone systems: Tri Nirvana (5 zones) or 80/20 Endurance (7 zones: 1, 2, X, 3, Y, 4, 5), chosen in Settings. 80/20 boundaries follow the table published at 8020endurance.com (pace as % of threshold speed, HR as % of LTHR).
- Race targets: predicted 5K, 10K, half and marathon pace and finish time (Riegel formula from threshold pace), adjusted for today's weather and route, with an even-pace or negative-split plan for each race.
- No typing except your name: every number (paces, heart rates, weather, rep distance, heat coefficient) is set on a scroll wheel.
- Today's target: set your plan pace (cool-weather pace from your plan) and rep distance on the wheels, and the card shows one target pace adjusted for today's conditions, the time for each rep, the zone it falls in and an HR limit. Plan pace and rep reset each day.
- Thai and English: picks the phone's language automatically; the ไทย / EN button in the header switches. Running terms (Zone 2, Tempo, Threshold, pace, HR) stay in English in both.
- All data stays on the athlete's phone. Settings has **Copy backup** and **Restore backup** for changing phones.

## Files

```
index.html            the app
manifest.webmanifest  makes it installable ("Add to Home Screen")
sw.js                 offline support for the app itself
icons/                app icons (Mastery Matrix emblem)
.nojekyll             tells GitHub Pages to serve files as they are
```

## Deploy on GitHub Pages (about 5 minutes)

1. Sign in at github.com → **New repository** → name it `tn-zones` → **Public** → Create.
2. On the new repo page: **Add file → Upload files** → drag in everything from this folder (including the `icons` folder and `.nojekyll`) → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → **Save**.
4. Wait 1–2 minutes. Your app is live at `https://YOUR-USERNAME.github.io/tn-zones/`.
5. Open that link on your phone → share menu → **Add to Home Screen**.

The site must be on `https://` (GitHub Pages is), or phones won't share location.

## Optional: your own address, e.g. zones.trinirvana.com

1. Repo **Settings → Pages → Custom domain** → enter `zones.trinirvana.com` → Save.
2. In GoDaddy DNS for trinirvana.com add: Type `CNAME`, Name `zones`, Value `YOUR-USERNAME.github.io`.
3. Back in Pages settings, tick **Enforce HTTPS** once it becomes available.

## Updating the app

Upload the changed `index.html` over the old one. Phones pick up the new version the next time the app is opened online. If you change `sw.js`, raise the version in `const CACHE='tn-zones-v1'`.

## Before using it in paid coaching

Open-Meteo is free without a key for non-commercial use. If the app becomes part of a paid Tri Nirvana package, check Open-Meteo's licence and pricing pages and get an API key.

## Not yet included

- Garmin, Strava or TrainingPeaks sync (needs partner approval)
- Data shared between coach and athlete (everything is per phone)
- Terrain from the athlete's route (set "usual route" in Settings)

Zone percentages, heat adjustments and readiness scoring are starting estimates to be tuned with real athlete data.

## Stage 2 (branch `stage-2`)

- Best time to run: hourly forecast for the rest of today and tomorrow (04:00–21:00), with the coolest window for the session's length. Tap an hour to see the zones for it.
- Resting HR wheel (optional): after 3 mornings it learns your normal. +5 bpm turns the light amber, +10 bpm red.
- Sweat test (in After your run): weight before and after, drink and time give your sweat rate; the drink figure then uses it.
- Get coached / Send feedback buttons, and cookie-free usage stats through Umami.

Owner settings at the top of the script in `index.html`:

```
const CFG={umami:'',umamiSrc:'https://cloud.umami.is/script.js',line:'',feedback:'',site:'https://trinirvana.com'};
```

- `umami`: the website ID from cloud.umami.is. Leave empty and nothing is tracked.
- `line`: your LINE OA link for the coaching button (falls back to `site`).
- `feedback`: a link for feedback; defaults to the LINE link, hidden if both are empty.

Events tracked (no names, no locations): zones_loaded, plan_set, plan_hour, rhr_set, race_open, splits, copy_line, after_log, sweat_test, coach_tap, feedback_tap, lang_switch, installed.

v1.0 (before Stage 2) is kept on the branch `v1.0-banked`.
