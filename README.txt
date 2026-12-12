SETUP (one time)
1. Create a GitHub repo (e.g. azmion-site), upload ALL these files to it (keep folders).
2. In admin/config.yml change YOUR_GITHUB_USERNAME and the base_url to your live site URL.
3. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App:
   Homepage URL = your site URL, Callback URL = https://YOURSITE/oauth/callback
   Copy Client ID, generate Client Secret.
4. Cloudflare > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
   Build command: (empty)   Output directory: /   (no build needed)
5. Pages project > Settings > Variables and secrets: add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET. Redeploy.
6. Open https://YOURSITE/admin > Login with GitHub > edit everything, press Publish.
