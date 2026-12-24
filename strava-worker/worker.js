// Tri Nirvana Zones: Strava connector (Cloudflare Worker).
// Holds the Strava client secret so the web app never sees it.
// The athlete's tokens are handed back to their own phone and kept there; nothing is stored here.
//
// Secrets / variables to set in Cloudflare (Settings → Variables):
//   STRAVA_CLIENT_ID      from strava.com/settings/api
//   STRAVA_CLIENT_SECRET  from strava.com/settings/api  (add as a Secret, not plain text)
//   APP_URL               https://zones.trinirvana.com/
//
// Routes:
//   GET  /login                 → sends the runner to Strava's "Authorize" page
//   GET  /callback              → Strava sends them back here; we swap the code for tokens and return them to the app
//   POST /refresh               → { refresh_token } → fresh tokens
//   GET  /activities?after=UNIX → the runner's recent activities (Authorization: Bearer <access token>)
//   GET  /streams?id=ACTIVITY   → one run's time / distance / heart-rate / speed streams

const STRAVA = 'https://www.strava.com';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const app = new URL(env.APP_URL);
    const cors = {
      'Access-Control-Allow-Origin': app.origin,
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization,Content-Type',
      'Vary': 'Origin',
    };
    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });

    // 1. Start: send the runner to Strava
    if (url.pathname === '/login') {
      const q = new URLSearchParams({
        client_id: env.STRAVA_CLIENT_ID,
        redirect_uri: `${url.origin}/callback`,
        response_type: 'code',
        approval_prompt: 'auto',
        scope: 'read,activity:read_all',
      });
      return Response.redirect(`${STRAVA}/oauth/authorize?${q}`, 302);
    }

    // 2. Back from Strava: swap the code for tokens, hand them to the app in the URL fragment
    if (url.pathname === '/callback') {
      const back = new URL(app);
      const err = url.searchParams.get('error');
      const code = url.searchParams.get('code');
      const scope = url.searchParams.get('scope') || '';
      if (err || !code) { back.hash = 'strava-error=denied'; return Response.redirect(back.toString(), 302); }
      if (!scope.includes('activity:read')) { back.hash = 'strava-error=scope'; return Response.redirect(back.toString(), 302); }
      const r = await fetch(`${STRAVA}/oauth/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: env.STRAVA_CLIENT_ID,
          client_secret: env.STRAVA_CLIENT_SECRET,
          code,
          grant_type: 'authorization_code',
        }),
      });
      if (!r.ok) { back.hash = 'strava-error=token'; return Response.redirect(back.toString(), 302); }
      const t = await r.json();
      const pack = {
        access: t.access_token,
        refresh: t.refresh_token,
        exp: t.expires_at,
        name: t.athlete ? [t.athlete.firstname, t.athlete.lastname].filter(Boolean).join(' ') : '',
        id: t.athlete ? t.athlete.id : null,
      };
      back.hash = 'strava=' + btoa(unescape(encodeURIComponent(JSON.stringify(pack))));
      return Response.redirect(back.toString(), 302);
    }

    // 3. Refresh an expired access token
    if (url.pathname === '/refresh' && req.method === 'POST') {
      let body = {};
      try { body = await req.json(); } catch (e) {}
      if (!body.refresh_token) return json({ error: 'missing refresh_token' }, 400);
      const r = await fetch(`${STRAVA}/oauth/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: env.STRAVA_CLIENT_ID,
          client_secret: env.STRAVA_CLIENT_SECRET,
          refresh_token: body.refresh_token,
          grant_type: 'refresh_token',
        }),
      });
      if (!r.ok) return json({ error: 'refresh failed' }, 401);
      const t = await r.json();
      return json({ access: t.access_token, refresh: t.refresh_token, exp: t.expires_at });
    }

    // 4. Recent activities (passed through with the runner's own token)
    if (url.pathname === '/activities') {
      const auth = req.headers.get('Authorization') || '';
      if (!auth.startsWith('Bearer ')) return json({ error: 'no token' }, 401);
      const after = parseInt(url.searchParams.get('after') || '0', 10) || Math.floor(Date.now() / 1000) - 3 * 86400;
      const r = await fetch(`${STRAVA}/api/v3/athlete/activities?after=${after}&per_page=10`, {
        headers: { Authorization: auth },
      });
      const text = await r.text();
      return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    // 5. One run's second-by-second data: time, distance, heart rate, speed
    if (url.pathname === '/streams') {
      const auth = req.headers.get('Authorization') || '';
      if (!auth.startsWith('Bearer ')) return json({ error: 'no token' }, 401);
      const id = (url.searchParams.get('id') || '').replace(/[^0-9]/g, '');
      if (!id) return json({ error: 'missing id' }, 400);
      const r = await fetch(`${STRAVA}/api/v3/activities/${id}/streams?keys=time,distance,heartrate,velocity_smooth&key_by_type=true`, {
        headers: { Authorization: auth },
      });
      const text = await r.text();
      return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    return json({ ok: true, service: 'Tri Nirvana Zones · Strava connector', version: 2 });
  },
};
