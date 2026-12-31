# AGENTS.md: efmesh-site (efmesh.com, the community guide)

For people and AI agents. Contributing rules for every EF Mesh repo: `CONTRIBUTING.md` in the `efmesh/.github`
repo. Overview of all repos: `docs/HANDOVER.md` in efmesh-deploy.

## Branches: work on `draft/ef27` ONLY

- `main` is what is live on efmesh.com (GitHub Pages, deployed by `.github/workflows/deploy.yml` on every
  push to `main`). **Never commit on `main`**; changes reach it only by the owner's merge.
- `draft/ef27` is the 2027 site: 2027 pages first, the 2026 guide archived, and `scripts/build-all.sh`.

## What this repo is

The efmesh.com guide (MkDocs + Material): start here, the EF Mesh app, squads, EF27 settings, "Can't see
anyone?", the privacy page, hardware, plus the archived 2026 guide. Pages are in `docs/` (`docs/index.md`,
`docs/docs/2027/*.md`, `docs/docs/*.md`); navigation in `mkdocs.yml`; theme overrides in `overrides/`.

## How it fits

`make site` assembles one `dist/`: the MkDocs site at `/`, `/setup/` from efmesh-setup `web/`, `/flash/` from
efmesh-flasher (branch `ef27`), `/flash/ef27/` (manifest + firmware files: placeholders by default) and
`/talk/` from efmesh-pages `site/public/` only. Check those repos out next to this one, with their
`node_modules`, and this repo's `.venv`. The privacy page (`docs/docs/2027/mqtt.md`) must match what the code
does (CONTRIBUTING.md section 5); change both together.

## Commands

```sh
python3 -m venv .venv && .venv/bin/pip install mkdocs mkdocs-material mkdocs-minify-plugin
.venv/bin/mkdocs build --strict    # verified 2026-12-30: builds clean
make site                          # = scripts/build-all.sh -> dist/ (waits for load < 12); verified 2026-12-30
make verify                        # headless Chromium checks; verified 2026-12-30: ALL PASS
make serve                         # dist/ on http://127.0.0.1:4329
FIRMWARE_DIR=<dist> SETUP_MQTT_PWFILE=<file> make site && VERIFY_RELEASE=1 make verify   # release only
```

## Rules that must not break

- Commit only on `draft/ef27`.
- The release gateway login is never in git: `REPLACE_WITH_EF_MQTT_PASSWORD` in `docs/docs/2027/ef27.yaml`
  and the setup page's test placeholder; a release reads it from a file outside the repo (mode 600).
- No busy, heat, flow or organiser data anywhere in the public build (the build runs efmesh-pages'
  `public-guard.mjs` and refuses them).
- No third-party requests from the MkDocs pages (no Google Fonts, no off-origin polyfills, no GitHub API);
  tool pages carry their CSP as a meta tag (`scripts/csp.mjs`), `dist/_headers` has the full header set.
- The "Not affiliated with or endorsed by Electric Forest, Insomniac, or Madison House Presents" footer
  (`mkdocs.yml` `copyright`) stays.
- Plain words for first-timers; the same names for the same switches as the app and the setup page.
- Licence: the site's own code is MIT (`LICENSE`); content is community-contributed.

## Where to start reading

1. `README.md` (build, hosting and headers), `mkdocs.yml`.
2. `docs/index.md`, `docs/docs/2027/start-here.md`, `docs/docs/2027/mqtt.md` (privacy).
3. `scripts/build-all.sh`, `scripts/verify-site.mjs`, `scripts/csp.mjs`.
