# Cloudflare Workers deployment

This Astro site is statically generated. Wrangler publishes `dist/` as Workers Static Assets; no Astro Cloudflare adapter or Worker runtime entrypoint is needed.

## Workers Builds settings

- **Repository:** `Aqsa97july/merlnai-website`
- **Root directory:** `/`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Static asset directory:** `./dist` (declared in `wrangler.jsonc`)

The build runs the existing 48-pair contrast check before Astro generates the static pages. Wrangler reads the config and deploys the `dist/` directory.

## Local deploy

```sh
npm ci
npm run cf:deploy
```

Authenticate Wrangler first with `npx wrangler login`. For a local Cloudflare preview, run `npm run build` then `npx wrangler dev`.

## Routing notes

- `html_handling: auto-trailing-slash` matches Astro's directory-format output and trailing-slash URLs.
- `not_found_handling: 404-page` serves the generated `dist/404.html` with a 404 response.
- The root `dist/index.html` chooses `/it/` or `/en/` in the browser. Workers Static Assets does not support language-conditioned `_redirects` rules, so `/` must not be redirected unconditionally in `public/_redirects`.
- `/en` and `/it` aliases redirect to their canonical trailing-slash routes.

## Deploy checklist

1. Push `wrangler.jsonc`, `public/_redirects`, package manifests, and the site source to GitHub.
2. In Workers Builds, connect the repository and set the build/deploy commands above.
3. Confirm the build logs show Astro output and Wrangler deployment completion.
4. Open the generated `*.workers.dev` URL; check `/`, `/en/`, `/it/`, an unknown path, and the language switch.
5. Attach `www.merlnai.com` as a Worker Custom Domain in Cloudflare after the preview is correct.

Cloudflare controls the deployment account and custom-domain attachment, so those dashboard actions require an authorized account session.
