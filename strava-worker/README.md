# Strava connection: setup

The Zones app is a plain web page, so it can't keep Strava's secret key. This small Cloudflare Worker keeps the key and does the Strava login. It stores nothing: each runner's Strava tokens go back to their own phone.

Cost: free (Strava API and Cloudflare Workers free plan).

## 1. Register the app on Strava (5 minutes)

1. Go to https://www.strava.com/settings/api and sign in with the Tri Nirvana account.
2. Fill in:
   - **Application name:** Tri Nirvana Zones
   - **Category:** Training
   - **Website:** https://zones.trinirvana.com
   - **Authorization Callback Domain:** leave as `localhost` for now; change it in step 3.
3. Upload the Tri Nirvana icon and save.
4. Note the **Client ID** and **Client Secret**. Keep the secret private: never paste it into index.html or GitHub.

## 2. Create the Worker on Cloudflare (10 minutes)

1. Sign up free at https://dash.cloudflare.com.
2. **Workers & Pages → Create → Create Worker** → name it `tn-strava` → Deploy.
3. **Edit code** → replace everything with the contents of `worker.js` → Deploy.
4. **Settings → Variables and Secrets → Add**:
   - `APP_URL` (Text): `https://zones.trinirvana.com/`
   - `STRAVA_CLIENT_ID` (Text): your Client ID
   - `STRAVA_CLIENT_SECRET` (Secret): your Client Secret
5. Note the Worker's address, e.g. `https://tn-strava.YOURNAME.workers.dev`.

## 3. Join them up

1. Back on https://www.strava.com/settings/api, set **Authorization Callback Domain** to the Worker's domain only, e.g. `tn-strava.YOURNAME.workers.dev` (no https://).
2. In `index.html`, set `const STRAVA_API='https://tn-strava.YOURNAME.workers.dev';`
3. Open Zones → Settings → **Connect with Strava**.

## What runners get

- A one-time "Connect with Strava" in Settings.
- On the Today screen, a **Your last run** card for any run in the last 36 hours: distance, pace, average HR, and whether the run matched the plan (HR zone vs the planned session, pace vs today's adjusted range), with "View on Strava".
- Preview without Strava: open the app with `#strava-demo` at the end of the address.

## Limits to know

- New Strava apps start in single-player mode: only the owner's account can connect. To let your runners connect, submit the app for Strava's review from the API settings page.
- Strava's API terms limit showing one athlete's data to other users. This app only shows each runner their own runs.
