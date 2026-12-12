export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const p = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: url.origin + '/oauth/callback',
    scope: 'repo,user',
    state: crypto.randomUUID()
  });
  return Response.redirect('https://github.com/login/oauth/authorize?' + p, 302);
}
