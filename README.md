# Personal Cybersecurity Plan

A simple, plain-English, interactive set of printable worksheets designed to help non-technical friends and family protect both their **home network (Internal)** and **online accounts (External)**.

**Live Site:** https://cybersecurity-plan-production.up.railway.app

## Worksheets Included
- **Plan Overview** (`overview.html`) — Internal vs. External defense roadmap with live completion tracking.
- **1. Secure Your Router** (`index.html`) — Replace your ISP-supplied router (Option A) or lock it down / configure strict Pass-Through Bridge Mode (Option B), plus a collapsible **Level 2 Extra Router Lockdown** checklist.
- **2. Password Managers & 2FA** (`passwords.html`) — Security-validated password manager picks (Bitwarden, 1Password, Proton Pass, and KeePassXC with an `Advanced` caveat tooltip), Master Passphrase + paper Emergency Sheet, and 2FA setup.
- **3. Security Scans & Checkup** (`scans.html`) — Free periodic health check using Have I Been Pwned, GRC ShieldsUP!, Fing/router device list, Windows Security + Malwarebytes Free, and VirusTotal.

## Local Preview
```bash
./preview.sh
```
Opens the site locally at `http://127.0.0.1:4173` (use `./preview.sh --no-open` to skip opening a browser tab).

## Automated Tests (Playwright)
```bash
cd tests
npm install
npm test           # Run 22 desktop + mobile Chromium tests locally
npm run test:live  # Run the same suite against the live Railway URL
```

## Deploy to Railway Websites (Free Static Hosting)
```bash
railway up --website
```
`.dockerignore` and `.railwayignore` exclude local test/dev files so only the static site assets are deployed.
