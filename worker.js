export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/oauth/auth') {
      const p = new URLSearchParams({
        client_id: env.GITHUB_CLIENT_ID,
        redirect_uri: url.origin + '/oauth/callback',
        scope: 'repo,user',
        state: crypto.randomUUID()
      });
      return Response.redirect('https://github.com/login/oauth/authorize?' + p, 302);
    }

    if (url.pathname === '/oauth/callback') {
      const code = url.searchParams.get('code');
      const r = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code })
      });
      const d = await r.json();
      const ok = !!d.access_token;
      const msg = 'authorization:github:' + (ok ? 'success' : 'error') + ':' +
        JSON.stringify(ok ? { token: d.access_token, provider: 'github' } : d);
      const html = '<script>(function(){var m=' + JSON.stringify(msg) +
        ';window.addEventListener("message",function(e){window.opener.postMessage(m,e.origin)});' +
        'window.opener.postMessage("authorizing:github","*")})()</script>';
      return new Response(html, { headers: { 'Content-Type': 'text/html' } });
    }

    return env.ASSETS.fetch(request);
  }
};
