// Cloudflare Worker entry for startupyeti.com (Workers + static assets).
//
// wrangler.toml routes only /api/* to this Worker (assets.run_worker_first); every other
// request is served straight from ./dist by the asset handler, so _headers, _redirects and
// the 404 page behave exactly as for a static-only deploy. The fallback to env.ASSETS below
// only matters if this Worker is ever reached for a non-API path.
//
// Secrets (set by the site owner, never committed):
//   MAILCHIMP_API_KEY   Mailchimp API key, ends with the data-center suffix, e.g. "...-us21"
//   MAILCHIMP_LIST_ID   Audience ID
// Optional: MAILCHIMP_SERVER_PREFIX overrides the data center taken from the key suffix.
//
// The old functions/ directory is a Cloudflare Pages Functions layout and never runs on Workers.

const UNAVAILABLE = 'Newsletter signup is temporarily unavailable.';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/newsletter') {
      if (request.method === 'POST') return newsletter(request, env);
      if (request.method === 'GET') return json({ status: 'ok', endpoint: 'POST /api/newsletter' });
      return json({ success: false, error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' });
    }
    if (url.pathname.startsWith('/api/')) {
      return json({ success: false, error: 'Not found.' }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};

async function newsletter(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, error: 'Invalid request body.' }, 400);
  }

  // Honeypot: a hidden field real visitors never fill. Bots get a quiet "success" and nothing is sent.
  if (typeof body?.website === 'string' && body.website.trim() !== '') {
    return json({ success: true, message: 'Check your inbox to confirm your subscription.' });
  }

  const email = String(body?.email ?? '').trim().toLowerCase();
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, error: 'Please enter a valid email address.' }, 400);
  }

  const apiKey = env.MAILCHIMP_API_KEY;
  const listId = env.MAILCHIMP_LIST_ID;
  // Never fake success when unconfigured: the form must show the failure.
  if (!apiKey || !listId) {
    console.error('Newsletter: MAILCHIMP_API_KEY or MAILCHIMP_LIST_ID is not set.');
    return json({ success: false, error: UNAVAILABLE }, 503);
  }

  const dc = env.MAILCHIMP_SERVER_PREFIX || apiKey.split('-').pop();
  if (!/^[a-z]+\d+$/.test(dc || '') || !/^[a-zA-Z0-9]+$/.test(listId)) {
    console.error('Newsletter: Mailchimp data center or list ID has an unexpected format.');
    return json({ success: false, error: UNAVAILABLE }, 503);
  }

  let res, data;
  try {
    res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${btoa(`startupyeti:${apiKey}`)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: email,
        status: 'pending', // double opt-in: Mailchimp sends the confirmation email
        tags: ['website-newsletter'],
      }),
      signal: AbortSignal.timeout(10000),
    });
    data = await res.json().catch(() => ({}));
  } catch (err) {
    console.error('Newsletter: Mailchimp request failed:', err?.name || 'Error');
    return json({ success: false, error: 'Something went wrong. Please try again.' }, 502);
  }

  if (res.ok) {
    return json({ success: true, message: 'Check your inbox to confirm your subscription.' });
  }
  if (data.title === 'Member Exists') {
    return json({ success: true, message: "You're already on the list." });
  }
  if (data.title === 'Forgotten Email Not Subscribed') {
    return json({ success: false, error: "We couldn't re-subscribe this email. Please contact us directly." }, 400);
  }
  if (res.status === 400 && data.title === 'Invalid Resource') {
    return json({ success: false, error: 'Please enter a valid email address.' }, 400);
  }

  // Auth, list or server problems: log the Mailchimp status and title only (never the key).
  console.error('Newsletter: Mailchimp error', res.status, data.title || '');
  return json({ success: false, error: 'Subscription failed. Please try again later.' }, 502);
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });
}
