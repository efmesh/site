SHELL := /bin/bash

.PHONY: site verify serve

# Build mkdocs + /setup + /flash + /talk into dist/ (local only).
site:
	scripts/build-all.sh

# Check dist/ with a local server and headless Chromium; screenshots in screenshots/ef27-site/.
verify:
	node scripts/verify-site.mjs

serve:
	node scripts/serve.mjs dist 4329
