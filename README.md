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

## Check & Run and Full

- The app opens in **Check & Run**: weather, a plain verdict, seconds per km slower today, today's pace, heart rate and the best hour to run (only suggested between 4 am and 10 pm).
- The switch at the top changes to **Full** (everything below). The app remembers the choice.

## Front screen (weather-app style)

- Opens like a weather app: an animated sky behind the numbers changes with the weather (sun, hot sun, cloud, rain, thunderstorm, fog, dusty air, night).
- Big number: today's pace for your session. Tap it to switch to "+seconds per km vs normal" instead; the app remembers your choice.
- Under it: conditions and feels-like temperature, the go / ease / rest light, and one tip for the weather.
- Every zone listed with today's pace and how many seconds it moved.
- Heart rate: today's HR range sits under the big pace and under every zone. On hot or humid days (dew point 24°C+ or a big heat cost) the HR line is highlighted and the tip says to run by heart rate, not pace.
- Best time to run: the next 12 hours, with the extra seconds per km each hour costs and the chance of rain. The best hour is marked.
- Thunderstorms set the light to at least "ease off". Coming back to the app after 30 minutes fetches fresh weather.

## Three screens

- **Today** (front): the weather-app screen. Light, big pace, heart rate, every zone, best time to run, Settings.
- **Workout mode** (`#workout`): today's session calculator (session, how you feel, workout pace and rep distance from your plan), the detailed zones card, Copy for LINE, after-run log.
- **Race mode** (`#race`): predicted 5K, 10K, half and marathon paces for today's conditions, with even or negative-split plans.
- The session you pick and how you feel are remembered, so the front screen shows that session's pace.

## Strava

- **Join the Club** card on the Today screen links to the Tri Nirvana club on Strava.
- **Connect with Strava** (Settings) and a **Your last run** card on Today: distance, pace, average HR, and whether the run matched the plan. Switched off until `STRAVA_API` in index.html is set; see `strava-worker/README.md` for the 15-minute setup. Preview with `#strava-demo` at the end of the address.

## Previous version

The version before the weather-app screen is saved as git tag `v-before-weather-screen` and branch `previous-version`. To roll back, copy that `index.html` over the current one.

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
