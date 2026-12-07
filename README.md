# Neuroartan docs-public

## Shared Document Reader

The website repository owns reader markup, behavior, layout and the four-pixel progress dot. Run `node scripts/sync-reader.mjs` after the canonical source is committed, then `node scripts/sync-reader.mjs --check` to verify exact bytes. Provenance is recorded in `assets/data/docs/reader-source.json`. Documentation content remains owned by this repository's JSON registry; the homepage is unchanged by reader synchronization.

## Development Registration

Every major and minor development change must follow the canonical [Control Center development-registration policy](https://github.com/artandavoodi/control-center/blob/main/docs/development-registration.md). Commit in the owning repository; never copy code, tokens or vectors to register a change. Private repository history remains private until its authorized connector is available.
