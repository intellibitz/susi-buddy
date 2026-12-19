<p align="center">
  <strong>Susi Buddy Free (<code>$0</code>)</strong><br/>
  Zero-config personal AI assistant &amp; pluggable Add-ons across Windows, Linux, macOS, Android, iOS &amp; Web.
</p>

<p align="center">
  <a href="https://susi.thevar.cc/buddy"><img src="https://img.shields.io/badge/Launch%20Web%20PWA-Free%2C%20Zero%20Install-b4472f?style=for-the-badge" alt="Launch Susi Buddy on Web — Free, Zero Install" /></a>
  <a href="https://susi.thevar.cc/downloads"><img src="https://img.shields.io/badge/All%20Downloads-6%20OSes%20%2B%20Linux-245b96?style=for-the-badge" alt="All Downloads" /></a>
  <a href="https://susi.thevar.cc/marketplace"><img src="https://img.shields.io/badge/Browse-Susi%20Marketplace%20($0)-e4572e?style=for-the-badge" alt="Susi Marketplace" /></a>
  <a href="https://apps.microsoft.com/detail/9N15QG4VQV09"><img src="https://img.shields.io/badge/Windows-Microsoft%20Store-0078D6?style=for-the-badge" alt="Microsoft Store" /></a>
  <a href="https://github.com/intellibitz/susi-buddy/releases"><img src="https://img.shields.io/badge/Signed%20Releases-v3.18.55-1f6feb?style=for-the-badge" alt="Signed Releases" /></a>
</p>

<div align="center">

[![M8ven Verified](https://m8ven.ai/badge/mcp/intellibitz-susi-buddy-4yaudj?v=885a13f33028ff9a5f0c72d0bae86844&variant=verified)](https://m8ven.ai/mcp/intellibitz-susi-buddy-4yaudj?s=readme)

</div>

---

## Why Susi Buddy?

Most AI tools force you to configure models, pay before trying, re-explain your context every session, and store your private chats in someone else's cloud. **Susi Buddy Free (`$0`)** fixes that out of the box:

- **Instant on Web + One Single App Per OS:** Launch **[Susi Buddy on Web — Free, Zero Install](https://susi.thevar.cc/buddy)** right in your browser (installable as an offline-capable PWA), or install the native app across Windows, Linux, macOS, Android, and iOS. Optional specialized Add-ons (**Buddy+**, **Buddy-Work**, **Buddy-Finance**, **Buddy-ERP**, **Buddy-Logistics**, **Buddy-GST**) unlock inside **Settings → Marketplace** as you need them.
- **Zero-Config, Day-1 Intelligence:** Personal memory, searchable & auto-categorized **Saved Chats**, 24-hour smart response caching, verifiable **Smart ROI & Savings**, and a `$0` local **Proactive Pulse** work automatically from turn one.
- **99.9% Local-First (`$0` User Storage):** Your chats, notes, reminders, cache, and custom Automation Recipes stay on **your** device — never mined or paywalled.
- **Regional Native Languages:** Auto-detects your region and speaks your local native language alongside sticky `English` in Settings (e.g., 100% Tamil + English in Tamil Nadu).
- **Ecosystem OR Bring Your Own Brain (BYOK / Local Ollama):** Start immediately with complimentary Starter AI answers, or plug in **local Ollama (`$0`)** or your own OpenAI / Anthropic / Gemini / DeepSeek / Groq / OpenRouter key with automatic self-healing failover.
- **Declarative Automation Recipes:** Import free Apache-2.0 Automation Recipes from our Open Recipe Gallery (`allow_code_execution: false` — zero arbitrary code execution) or compose new ones in plain language.

---

## Install Susi Buddy Free (`$0`)

Browse the full interactive download center at **[susi.thevar.cc/downloads](https://susi.thevar.cc/downloads)**:

| Platform | Fast Install / Repo | Direct Signed Release (`SHA-256` + Ed25519 `.sig`) |
| :--- | :--- | :--- |
| **Web (Instant PWA)** | **[Launch Susi Buddy on Web — Free, Zero Install](https://susi.thevar.cc/buddy)** | Installable PWA + [Web `.zip`](https://susi.thevar.cc/v1/foundation/download/web) |
| **Windows (`x86_64`)** | `winget install 9N15QG4VQV09` *(Microsoft Store)* · `winget install IntelliBitz.SusiBuddy`<br/>`scoop bucket add susi https://github.com/intellibitz/susi-buddy && scoop install susi-buddy` | [Microsoft Store](https://apps.microsoft.com/detail/9N15QG4VQV09) · [`.msix`](https://susi.thevar.cc/v1/foundation/download/windows-msix) · [Portable `.zip`](https://susi.thevar.cc/v1/foundation/download/windows-x86_64) |
| **Linux — Debian / Ubuntu / Mint / Pop!_OS** | `curl -fsSL https://susi.thevar.cc/apt/susi-archive-keyring.gpg \| sudo tee /usr/share/keyrings/susi-archive-keyring.gpg >/dev/null`<br/>`echo "deb [arch=amd64 signed-by=/usr/share/keyrings/susi-archive-keyring.gpg] https://susi.thevar.cc/apt stable main" \| sudo tee /etc/apt/sources.list.d/susi-buddy.list`<br/>`sudo apt-get update && sudo apt-get install -y susi-buddy` | [Signed `.deb` (`amd64`)](https://susi.thevar.cc/v1/foundation/download/linux-deb) |
| **Linux — Fedora / RHEL / Rocky / Alma / openSUSE** | `sudo curl -fsSL https://susi.thevar.cc/rpm/susi-buddy.repo -o /etc/yum.repos.d/susi-buddy.repo`<br/>`sudo dnf install -y susi-buddy` | [Signed `.rpm` (`x86_64`)](https://susi.thevar.cc/v1/foundation/download/linux-rpm) |
| **Linux — Arch / Manjaro / EndeavourOS** | [`packaging/arch/PKGBUILD`](packaging/arch/PKGBUILD) (`makepkg -si`) | [`.SRCINFO`](packaging/arch/.SRCINFO) |
| **Linux — Universal (`glibc 2.34+`)** | `curl -fsSL https://susi.thevar.cc/install.sh \| sh`<br/>`brew install intellibitz/susi-buddy/susi-buddy` ([`Formula/susi-buddy.rb`](Formula/susi-buddy.rb)) | [Signed `.AppImage`](https://susi.thevar.cc/v1/foundation/download/linux-appimage) · [Signed `.tar.gz`](https://susi.thevar.cc/v1/foundation/download/linux-x86_64) · [Flatpak](packaging/flatpak/cc.thevar.SusiBuddy.yml) · [Snap](packaging/snap/snapcraft.yaml) |
| **macOS (`arm64` / `x86_64`)** | `brew tap intellibitz/susi-buddy https://github.com/intellibitz/susi-buddy`<br/>`brew install --cask susi-buddy` ([`Casks/susi-buddy.rb`](Casks/susi-buddy.rb)) | [Apple Silicon `.zip`](https://susi.thevar.cc/v1/foundation/download/macos-aarch64) · [Intel `.zip`](https://susi.thevar.cc/v1/foundation/download/macos-x86_64) |
| **Android (`arm64-v8a`)** | Google Play (`cc.thevar.susi`) — *Closed Testing* | **[Signed 16-KB Direct `.apk`](https://susi.thevar.cc/v1/foundation/download/android-susi-wall)** *(adds opt-in Call & SMS spam shield)* |
| **iOS (`arm64`)** | Sideload / TestFlight pipeline | **[Signed `ios-arm64.ipa`](https://github.com/intellibitz/susi-buddy/releases)** |

Every release artifact is signed with IntelliBitz's Ed25519 key and APT/DNF metadata with our GPG key — see [`PUBLIC-SIGNING-KEYS.md`](PUBLIC-SIGNING-KEYS.md) for offline verification.

---

## Visual Tour (Windows, Android 15 & Web — English & Native Local Languages)

<table>
  <tr>
    <td width="50%">
      <img src="assets/windows-buddy-en.png" alt="Susi Buddy Free on Windows (English)" /><br/>
      <sub><strong>Windows Native GUI (English):</strong> Clean 2-tab Buddy &amp; Settings shell, zero clutter.</sub>
    </td>
    <td width="50%">
      <img src="assets/windows-buddy-tamil.png" alt="Susi Buddy Free on Windows (Tamil)" /><br/>
      <sub><strong>Windows Native GUI (Chennai Auto-Geo Tamil):</strong> 100% native regional language UI.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="assets/android-buddy-chat.png" alt="Susi Buddy Free on Android 15" /><br/>
      <sub><strong>Android 15 (Material You):</strong> Instant <code>$0</code> local reminders + Starter AI replies.</sub>
    </td>
    <td width="50%">
      <img src="assets/android-saved-chats.png" alt="Android 15 High-Contrast Saved Chats" /><br/>
      <sub><strong>Auto-Organized Saved Chats:</strong> Instant topic filters, search, pin, archive &amp; delete.</sub>
    </td>
  </tr>
  <tr>
    <td width="60%">
      <img src="assets/web-desktop-buddy.png" alt="Susi Buddy Web PWA Desktop" /><br/>
      <sub><strong>Web PWA (Desktop):</strong> Approval-verified Goal Results &amp; zero-sign-in Starter AI chat.</sub>
    </td>
    <td width="40%">
      <img src="assets/web-mobile-tamil.png" alt="Susi Buddy Web PWA Mobile Tamil" /><br/>
      <sub><strong>Web PWA (Mobile Tamil):</strong> Native Tamil UI &amp; Goal Approval actions on mobile.</sub>
    </td>
  </tr>
</table>

---

## Free Starter Automation Recipe Gallery (Apache-2.0 · `$0` Local & BYOK)

Every Automation Recipe below is pure declarative JSON (`susi.user-dsl/v1`, `allow_code_execution: false` — zero scripts, zero code generation) and runs in **1 click** inside **Susi Buddy Free** across Desktop, Android, iOS, and Web (**Settings → Marketplace → Your Custom Skills & Recipes** → **Import & Validate** on Web or **Import Recipe (`$0` Local)** on Desktop):

| # | Starter Recipe | Domain | What It Automates & Verifies |
| :--- | :--- | :--- | :--- |
| 01 | **[Daily Focus & Habit Coach](dsl/gallery/01-daily-focus-habit-coach.json)** | Personal | Plans realistic daily deep-work blocks and scores daily completion without overwhelm. |
| 02 | **[Personal Monthly Expense Cap](dsl/gallery/02-personal-monthly-expense-cap.json)** | Personal Finance | Tracks everyday household spending against your monthly budget and flags overspend early. |
| 03 | **[Exam & Study Sprint Planner](dsl/gallery/03-exam-study-sprint-planner.json)** | Education | Organizes syllabus chapters, active recall sessions, and mock-test readiness before exam day. |
| 04 | **[Home Pantry & Grocery Budget](dsl/gallery/04-home-pantry-grocery-budget.json)** | Home | Builds zero-waste weekly grocery lists and checks basket totals against your weekly food budget. |
| 05 | **[Trip Packing & Travel Budget Check](dsl/gallery/05-trip-packing-travel-budget.json)** | Travel | Verifies flights, lodging, daily spend buffer, and essential packing readiness before departure. |
| 06 | **[Freelance Time & Follow-Up Tracker](dsl/gallery/06-freelance-time-followup-tracker.json)** | Independent Work | Tracks billable hours, effective hourly rate, and polite client follow-ups for solo freelancers. |
| 07 | **[Meeting Action-Item & Decision Log](dsl/gallery/07-meeting-action-item-log.json)** | Productivity | Turns messy meeting notes into crisp decisions, single owners, due dates, and follow-up checks. |
| 08 | **[Reading & Book Notes Synthesizer](dsl/gallery/08-reading-book-notes-synthesizer.json)** | Learning | Captures key takeaways, actionable mental models, and reading progress across books and articles. |
| 09 | **[Fitness & Hydration Streak Ledger](dsl/gallery/09-fitness-hydration-streak-ledger.json)** | Wellness | Tracks weekly workout consistency, daily steps, and hydration habits purely on your device. |
| 10 | **[Household Bill & Renewal Radar](dsl/gallery/10-household-bill-renewal-radar.json)** | Home | Tracks recurring utilities, subscriptions, and insurance renewals so nothing auto-renews by surprise. |
| 11 | **[Local Ollama Developer PR Checklist](dsl/gallery/11-local-ollama-pr-review-checklist.json)** | Developer Advisory | Advisory-only (`allow_code_execution: false`) pull-request review rubric for local Ollama or BYOK models. |
| 12 | **[Small Shop Evening Cash & Stock Tally Starter](dsl/gallery/12-small-shop-evening-cash-tally.json)** | Small Business Starter | Simple end-of-day drawer reconciliation checking cash, UPI receipts, and opening float. |

- **Browse & Install Free Community Plugins in 1 Click:** Discover all live `$0` Apache-2.0 Official Starter & Community Plugins inside **Settings → Marketplace**, on the web at **[susi.thevar.cc/marketplace](https://susi.thevar.cc/marketplace)**, or in the public registry **[github.com/intellibitz/susi-marketplace](https://github.com/intellibitz/susi-marketplace)** (`susi vault market offers`).
- **Schema & Validator:** [`dsl/schema/susi-user-dsl-v1.schema.json`](dsl/schema/susi-user-dsl-v1.schema.json) · run `node dsl/validate.mjs` locally with zero dependencies.
- **Publish Your Own Free Plugin:** Publish directly inside Susi Buddy (**Settings → Marketplace → Publish Free to Marketplace**) or open a **[Submit a Free Plugin](https://github.com/intellibitz/susi-marketplace/issues/new?template=submit_free_wall.yml)** issue on `intellibitz/susi-marketplace` (see [`CONTRIBUTING.md`](CONTRIBUTING.md)).

---

## Guides, Privacy & Ecosystem

- **[Quickstart Guide](docs/quickstart.md)** — Install, chat, and import your first Automation Recipe in 60 seconds.
- **[Local Ollama & BYOK Setup](docs/ollama-and-byok.md)** — Connect unlimited `$0` local models or your own API keys.
- **[MCP `2025-11-25` Integration](docs/mcp-integration.md)** — Plug Susi Buddy into Claude Desktop, Cursor, VS Code, or Zed.
- **[Security & Privacy Architecture](docs/security-and-privacy.md)** — 99.9% local-first storage & 256-shard zero-plaintext-PII accounts.
- **[Susi Marketplace (`intellibitz/susi-marketplace`)](https://github.com/intellibitz/susi-marketplace)** — Public Apache-2.0 Open Plugin & Skill Registry & Community Directory ([live store](https://susi.thevar.cc/marketplace)).
- **[Susi Tools (`intellibitz/susi-tools`)](https://github.com/intellibitz/susi-tools)** — Apache-2.0 development tooling for the Susi AI OS ecosystem.

## About This Repository
This public repository is the official storefront, signed release hub, developer package-manager tap (`Scoop` / `WinGet` / `Homebrew` / `Arch` / `Flatpak` / `Snap`), and Apache-2.0 Open Automation Recipe Gallery for **Susi Buddy Free (`$0`)**. Susi Buddy's 6-OS runtime engine and commercial Marketplace Add-ons (`Buddy+`, `Buddy-Work`, `Buddy-Finance`, `Buddy-ERP`, etc.) are proprietary commercial software maintained privately by **Saradha Automobiles (division IntelliBitz)**. See [`LICENSE`](LICENSE) and [`TRADEMARK.md`](TRADEMARK.md).
