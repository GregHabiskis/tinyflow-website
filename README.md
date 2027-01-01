# TinyFlow website

Static Astro site for [TinyFlow](https://github.com/apowaf/TinyFlow). Public pages are built from Git-tracked JSON. Tailwind CSS and Inter are bundled locally. The site needs no application server, database, or API keys.

![Preview](preview.png)

## Run locally

Use Node.js 24 and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

For the production output, run `pnpm build` followed by `pnpm preview`.

## Edit with TinaCMS

Stop the regular development server and run `pnpm dev:cms`. Open `/admin/index.html` on the Astro URL printed in the terminal. The local editor writes to your working tree. Save, review the site, then commit the changed content and media. Do not expose the local editing server to the internet.

- `content/site.json` controls branding, links, home page copy, screenshots, measurements, FAQs and the four download actions. Link targets on the home page are `#features`, `#downloads` and `#faq`.
- `content/pages/` contains About, Terms of Service and Privacy Policy. Keep the filenames stable.
- `public/media/` holds the images and a silent, eight-second portrait crop of the supplied TinyFlow trailer. Replace the hero video URL and poster together, or clear the video URL for a static image. The clip plays inline unless reduced motion is requested.
- Layout, responsive behavior and the shared component styles live in `src/`.
- After changing the schema in `tina/config.ts`, run `pnpm dev:cms` and commit the regenerated `tina/tina-lock.json` so TinaCloud can index the same schema.

Downloads use GitHub’s `releases/latest/download/<filename>` redirects. Publish all four assets with unchanged filenames on each release marked **Latest**. No site rebuild is needed unless a filename or system requirement changes. Missing assets do not fall back to earlier releases.

## Deploy a clone

Connect the maintainer’s fork or copy to the chosen host. Use Node.js 24, pnpm, the repository root, build command `pnpm build` and output directory `dist`. Include dev dependencies during installation. No framework adapter is needed.

Once the public domain is chosen, set `SITE_URL` to the full HTTPS origin in the build environment and rebuild. Each page then has an absolute canonical URL and Open Graph URLs. Leave it unset for local-only builds. The homepage generates SoftwareApplication metadata from the same TinaCMS content as the visible downloads and features.

| Host | Settings |
| --- | --- |
| Vercel | Use the Astro preset with static output. |
| Netlify | Set the publish directory to `dist`. |
| Cloudflare Workers | Use Workers Builds with static assets from `dist`. For an assets-only Worker, the deploy command is `pnpm dlx wrangler deploy --assets ./dist --name tinyflow-website`. Choose an available Worker name. |

For a **hosted editor**, first connect your own repository and publishing branch to TinaCloud. Set `TINA_CLIENT_ID` and `TINA_TOKEN` in the host’s build environment, never in tracked files. Use `pnpm build:cms` instead of `pnpm build` and enable rebuilds on content commits. The public site still serves static files. Without TinaCloud, edit locally and push commits. Use a clean checkout when switching from hosted editing to a public-only build so a previously generated `public/admin/` is not copied into the output.

## Product sources

The Android images are WebP conversions of [TinyFlow’s documentation images](https://github.com/apowaf/TinyFlow/tree/v0.15.0/docs/images). The logo is rendered from the app’s Android artwork. See the [upstream license](https://github.com/apowaf/TinyFlow/blob/v0.15.0/LICENSE) and [Windows](https://github.com/apowaf/TinyFlow/blob/v0.15.0/desktop/windows/README.md) and [Linux](https://github.com/apowaf/TinyFlow/blob/v0.15.0/desktop/linux/README.md) notes for platform-specific behavior. Clipboard recovery is not automatic in every app.

## Measurement notes

The homepage shows a single local Linux installation at idle, not a guarantee for the downloadable release. The tray process and AppImage mount together had 5,802 KiB PSS and 2,740 KiB SwapPss in `/proc/<pid>/smaps_rollup`. Their combined user and system CPU counters in `/proc/<pid>/stat` did not increase during a ten-second sample. No recording or transcription was running. Repeat the measurement before updating the figures; keep the sample conditions with the results.
