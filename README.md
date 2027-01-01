# Mew Bot — IP-ARIYAN

A starter Facebook Messenger bot project.

## Features
- Bot name: **Mew**
- Owner label: **IP-ARIYAN**
- Greeting auto-reply with a per-sender cooldown
- `!help`, `!owner`, `!ping`, and `!info`

## Local setup
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Set the `APPSTATE_BASE64` environment variable to the Base64-encoded JSON contents of your appstate file.
4. Run `npm start`.

## GitHub Actions
1. Push this project to your GitHub repository.
2. Open **Settings → Secrets and variables → Actions**.
3. Add a repository secret named `APPSTATE_BASE64`.
4. Put the Base64-encoded appstate JSON in that secret.
5. Open **Actions → Run Mew Bot → Run workflow**.

## Security and hosting notes
- Never commit appstate, cookies, or account passwords to GitHub.
- Use only a private repository secret for credentials.
- GitHub-hosted Actions runners are temporary and have execution limits; this workflow is for manual testing, not reliable 24/7 hosting.
- This uses an unofficial Messenger interface and may break when that interface changes. Use only an account you control and follow platform rules.
