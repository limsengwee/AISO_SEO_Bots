# AISO Operations Bot v2.1

## Live target
`C:\globalcare_website_AISO\public`

## Supported target types
1. `route-index`
2. `file`

## Execution flow
1. Load config
2. Load queue
3. Validate target is approved
4. Validate path stays inside live root
5. Build HTML output
6. Validate HTML
7. Back up existing file
8. Overwrite target file
9. Run Firebase deploy
10. Write logs

## Safety
- non-approved targets are blocked
- deploy is skipped while `dryRun` is true
- bot excludes non-AISO folders by policy
