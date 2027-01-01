# IP-ARIYAN MEW BOT (AI edition)

## Features
- Bot name: **MEW**
- Owner label: **IP-ARIYAN**
- Bengali and English keyword auto-replies
- AI answers for other incoming messages using OpenAI
- Commands: `!help`, `!ping`, `!owner`, `!info`
- GitHub Actions manual workflow

## Upload to GitHub
Repository: https://github.com/aru17171771-wq/Ip-ariyan

Extract this ZIP, then upload the files and folders inside it to the repository. Do not upload the ZIP itself.

## Required GitHub secrets
Open **Settings → Secrets and variables → Actions → New repository secret** and add:

1. `APPSTATE_JSON` — your own valid Messenger app-state JSON.
2. `OPENAI_API_KEY` — your OpenAI API key.

Never share these secrets in chat, screenshots, or public repository files. Do not commit `appstate.json` or `.env`.

## Run
Open **Actions → Run MEW Bot → Run workflow**.

## Important
GitHub Actions is not 24/7 hosting. This manual workflow runs with GitHub's job time limit and stops when the job ends. A continuously online bot needs an appropriate always-on host.

This is a starter project using an unofficial Messenger client. Compatibility and account/platform rules can change; test carefully and follow the platform's terms. The project has not been connected to or deployed on your GitHub account.
