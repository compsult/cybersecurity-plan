# Personal Cybersecurity Plan — Site Goals & Roadmap

Saved: 2026-12-16

## Goal 1: Best Search Phrases (Google & YouTube) — DONE
- **Why generic searches fail:** `"personal cybersecurity"` on Google returns antivirus/VPN sales blogs; `"cybersecurity for beginners"` on YouTube returns IT career/CompTIA job videos.
- **Best Google phrases (websites):**
  1. `"personal digital security checklist" OR "digital security planner"` *(top pick — surfaces EFF SSD, Consumer Reports Security Planner, Digital Defense, CISA/NCSC)*
  2. `best personal digital privacy security guide reddit` *(surfaces PrivacyGuides.org & unbiased community picks)*
  3. `"home cybersecurity checklist" non-technical step by step`
  - *Spam filter tip:* append `-career -certification -bootcamp -jobs`
- **Best YouTube phrases (videos):**
  1. `how to protect your digital life beginners` *(top pick — avoids IT job/hacking channels)*
  2. `how to secure your home network easy steps`
  3. `personal digital privacy for everyday people` *(surfaces All Things Secured, Techlore, Naomi Brockwell NBTV)*
  - *Filter tip:* append `-career -job -roadmap -CompTIA` whenever using the word "cybersecurity"

## Goal 2: Competitive Audit (Content & UI/UX) — DONE
Audited 5 leading personal cybersecurity sites: **Consumer Reports Security Planner 3.0**, **Digital Defense (`digital-defense.io`)**, **EFF Surveillance Self-Defense (`ssd.eff.org`)**, **PrivacyGuides.org**, and **CISA Secure Our World / UK NCSC Cyber Aware**.
- **Where our site already stands out:** Deeper ISP-router/pass-through guidance, unique real-world Cyber Outage Preparedness, air-gapped label-printer OPSEC, and empathy-first *"You Can Do This!"* calming UX + `①–④` stepper.
- **Top missing content topics to consider adding:**
  1. **Credit Freeze & SIM-Swap Protection** (freeze credit bureaus + carrier port-out PIN).
  2. **Devices & 3-2-1 Backups** (BitLocker/FileVault full-disk encryption, auto-updates, screen locks, ransomware-safe backups).
  3. **"I Think I Was Hacked!" Emergency Triage Page** (calm 5-step incident response checklist).
  4. **Browser & Scam Defense** (uBlock Origin against fake download ads, blocking browser notification spam, email aliases).
  5. **Primary Email Recovery & Session Audit** (check hidden forwarding rules, active sessions, old third-party app permissions).
- **Top UI/UX patterns to borrow:**
  1. **Basic / Intermediate / Advanced filter buttons** (directly aligns with Goal #3 — proven by `digital-defense.io` & *Security Planner*).
  2. **Short time estimates** per worksheet/step (e.g., `~5 min` / `~10 min`) to lower procrastination.
  3. **Optional English / Spanish toggle** *(like Consumer Reports Security Planner — great fit if sharing with Tigo/Movil friends in Latin America)*.

## Goal 3: Three Difficulty / Depth Buttons (Basic · Intermediate · Advanced) — DONE
- Implemented a global Apple-style segmented control (`Basic` · `Intermediate` · `Advanced`) rendered across all worksheets via `site.js` and persisted in `localStorage`.
- **Basic (default):** Essential beginner-friendly steps only (hides 2-box Firewalla, Level 2 Lockdown, Bridge Mode, KeePassXC, ribbon OPSEC, and GRC ShieldsUP!).
- **Intermediate:** Unlocks Level 2 Extra Router Lockdown (4 Recommended items), Strict Pass-Through Bridge Mode, Brother P-Touch label backup tips, and GRC ShieldsUP!.
- **Advanced:** Unlocks Firewalla, MAC Address Whitelisting, KeePassXC offline vault + `Advanced` caveat tooltip, and ribbon-cartridge destruction OPSEC.
- The 15-Second Personal Plan Builder on `overview.html` also auto-selects the matching level based on the user's answers.

## Goal 4: Tigo & Movil Router Models + Visual Walkthroughs — DONE
- Researched and mapped the primary gateways supplied by **Tigo** (Arris TG2482A/TG3442, Technicolor CGA4233, Sagemcom F@st 3896, Hitron CGNV/CODA, Huawei HG8245W5/EG8145V5) and **+Móvil / Cable & Wireless** (Huawei HG8245W5/EG8145V5, ZTE ZXHN F670L/F680, Sercomm Fiber Gateway, Arris TG2482A, Hitron/Sagemcom Cable Gateway).
- Built an interactive visual router walkthrough component (`isp-guides.js` inside `configure-isp.html`) displaying crisp annotated browser/admin-screen mockups (`192.168.0.1` / `192.168.1.1` / `192.168.100.1`) with numbered callouts (`1–4`) for Login & Password, Wi-Fi & WPS Off, UPnP & Remote Off, and Bridge Mode (unlocked on `Intermediate` / `Advanced`), plus copyable **Español / English** support scripts for Mi Tigo and +Móvil WhatsApp.
- Verified with Playwright E2E tests (34/34 passing across desktop and mobile).
