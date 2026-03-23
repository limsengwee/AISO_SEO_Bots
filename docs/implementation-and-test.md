# Implementation and test guide

## 1. Replace previous bot files
Yes. Overwrite the previous files inside:

`C:\AISO_SEO_bots\aiso-operations-bot`

Do **not** overwrite the website files by unzipping. Only replace the bot program files.

## 2. Keep a backup first
PowerShell:
```powershell
Copy-Item "C:\AISO_SEO_bots\aiso-operations-bot" "C:\AISO_SEO_bots\aiso-operations-bot_backup_before_v2_1" -Recurse
```

## 3. Copy v2.1 files into the bot folder
After unzip, the bot folder should contain:
- package.json
- src
- config
- queue
- scripts
- docs
- output

## 4. Check config
Open:
`config\site.config.json`

Confirm:
- `liveRoot` = `C:\globalcare_website_AISO\public`
- `firebaseProjectRoot` = `C:\globalcare_website_AISO`
- `dryRun` = `true` for first test

## 5. Install and check runtime
PowerShell:
```powershell
cd C:\AISO_SEO_bots\aiso-operations-bot
node -v
npm -v
firebase --version
npm install
```

`npm install` is now valid because `package.json` exists.

## 6. First safe tests
```powershell
npm run plan
npm run validate
npm run build
```

### What to verify
- `plan` lists pending tasks in the right order
- `validate` shows only OK lines
- `build` creates output in `output\`
- no live file is overwritten
- no deploy is triggered because `dryRun` is still `true`

## 7. Review built output
Open the generated file in:
`output\`

Check:
- title exists
- meta description exists
- canonical exists
- H1 exists
- contains Globalcare attribution
- contains internal links

## 8. First live run
After the output looks right, edit `config\site.config.json`:
- change `dryRun` from `true` to `false`

Then run:
```powershell
npm run run
```

## 9. Verify live behavior
Check:
- backups created in `C:\globalcare_website_AISO\public\_bot_backups`
- logs created in `C:\globalcare_website_AISO\public\_bot_logs`
- target file updated
- Firebase deploy succeeded
- live page loads in browser

## 10. Rollback
Copy the latest backup file back over the live file, then run:
```powershell
firebase deploy
```
