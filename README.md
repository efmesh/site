# efmesh.com — EF Meshtastic Community

An unofficial community guide for using Meshtastic at Electric Forest. Help festival-goers find their squad without cell service.

**Live site:** <https://efmesh.com>

**Not affiliated with or endorsed by Electric Forest, Insomniac, or Madison House Presents.**

---

## Stack

- [MkDocs](https://www.mkdocs.org/) with the [Material](https://squidfunk.github.io/mkdocs-material/) theme
- Hosted on GitHub Pages with a Cloudflare-backed CNAME for `efmesh.com`
- Built and deployed automatically by GitHub Actions on every push to `main`

## Local development

```bash
pip install mkdocs mkdocs-material mkdocs-minify-plugin
mkdocs serve
```

Then open <http://127.0.0.1:8000>.

To build a production bundle locally:

```bash
mkdocs build --strict
```

## Full site build with the 2027 tools (local only)

```bash
make site      # = scripts/build-all.sh -> dist/
make verify    # local server + headless Chromium; screenshots in screenshots/ef27-site/
```

`dist/` is one folder: the MkDocs site (`mkdocs build --strict`) at `/`, plus

| Path | From | Notes |
|---|---|---|
| `/setup/` | `~/code/efmesh-setup` `web/` (`scripts/build.mjs`) | Start here: USB wizard, phone path, squad, checker; `card.html` printable. No network at all (`connect-src 'none'`). Carries the shared EF gateway login (EF-3): test placeholder unless `SETUP_MQTT_PWFILE=<file outside the repo, mode 600>` is set; check a release with `VERIFY_RELEASE=1 make verify`. |
| `/flash/` | `~/code/efmesh-flasher` branch `ef27` (`nuxt generate`, base `/flash/`) | Fetches only `/flash/ef27/` on the same origin. |
| `/flash/ef27/` | `ef27-manifest.json` + `FIRMWARE_DIR` | Default `FIRMWARE_DIR` is `ef27-local`: **placeholder files, not firmware**. Set it for a release. |
| `/talk/` | `~/code/efmesh-pages` `site/public/` only | "Why can't I talk?". `site/organiser/` is never copied; the build refuses organiser or busy/flow files. |

The script waits for 1-minute load < 12 and runs builds under `nice -n 10`. It needs the repos'
`node_modules` and this repo's `.venv` already installed; it downloads nothing.

### Hosting and headers

Today the site is GitHub Pages (`mkdocs gh-deploy` from `.github/workflows/deploy.yml`), which **cannot
send custom headers** and deploys only the MkDocs output. So:

- Each tool page carries its CSP as a `<meta http-equiv>` tag, written by `scripts/csp.mjs` with sha256
  hashes of its inline code. That works on GitHub Pages.
- `dist/_headers` (Cloudflare Pages format) has the full set: the same CSPs plus `frame-ancestors 'none'`,
  `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`,
  `Cross-Origin-Opener-Policy: same-origin` and a `Permissions-Policy` (Web Serial for `/setup` and
  `/flash` only). Those header-only parts need a host that sends headers: Cloudflare Pages reads
  `_headers` as is; with GitHub Pages behind the Cloudflare proxy, the same values would go in a
  Cloudflare Response Header Transform Rule. Neither is set up yet, and the deploy workflow still
  publishes only MkDocs: moving to `dist/` is an owner decision.
- MkDocs pages get no CSP (the theme inlines scripts). They make no third-party requests: `font: false`
  (no Google Fonts), off-origin polyfills dropped (the offline plugin's unpkg shim), and the repo link
  no longer calls the GitHub API (`overrides/partials/source.html`).

## Contributing

Open a pull request, or drop suggestions in the
[EF Meshtastic Discord thread](https://discord.com/channels/260909643574935553/1514411058066882671).

## License

Content is community-contributed. Code is MIT (`LICENSE`), copyright EF Mesh contributors. Hardware brand names and logos belong to their respective owners.

## Preview at /test/

A preview of this branch can sit beside the live site without changing it:

    BASE_PATH=/test/ OUT=$PWD/dist-preview-build scripts/build-all.sh
    node scripts/make-preview.mjs dist-preview-build preview /test/

`preview/test/` then holds the site with every link under `/test/`, a "Preview" banner and
`noindex` on every page, no sitemap, and no firmware images (a public firmware release is its own
decision). Publish it by adding that folder as `test/` to the branch the live site is served from;
take it down by deleting `test/` there. A normal deploy of `main` (`mkdocs gh-deploy --force`)
also removes it.
