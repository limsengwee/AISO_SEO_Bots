# AISO Operations Bot v2.1

This package is the corrected runtime version aligned to your actual `public` folder structure.

## Purpose
A controlled bot for:
- route-index targets such as `seo-is-not-enough/index.html`
- direct file targets such as `hub/ai-search-optimization-guide.html`

## Safe-by-default behavior
- approved-target allowlist
- queue-driven execution
- backup before overwrite
- validation before overwrite
- deploy can be skipped with `dryRun: true`

## Commands
- `npm run plan`
- `npm run validate`
- `npm run build`
- `npm run run`

## Important
Start with `dryRun: true`. Only change to `false` after:
- plan succeeds
- validate succeeds
- build output looks correct
