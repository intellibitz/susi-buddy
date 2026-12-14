# Quickstart — Susi Buddy Free (`$0`)

Get running in under 60 seconds with **zero sign-in and zero API key configuration**.

## 1. Pick Your Platform
- **Web (Instant, Zero Install):** Open **[https://susi.thevar.cc/buddy](https://susi.thevar.cc/buddy)** in Chrome, Edge, Safari, or Firefox (works offline as a PWA with `IndexedDB` local persistence).
- **Windows:**
  - Microsoft Store / WinGet: `winget install 9N15QG4VQV09`
  - Scoop:
    ```powershell
    scoop bucket add susi https://github.com/intellibitz/susi-buddy
    scoop install susi-buddy
    ```
  - Or grab the signed portable `.zip` from [GitHub Releases](https://github.com/intellibitz/susi-buddy/releases).
- **Linux (`x86_64`, glibc 2.34+):**
  ```sh
  curl -fsSL https://susi.thevar.cc/install.sh | sh
  ```
- **Android (`arm64-v8a`):** Download the signed 16-KB direct `.apk` from [GitHub Releases](https://github.com/intellibitz/susi-buddy/releases) (includes full opt-in Call & SMS spam screening). Google Play (`cc.thevar.susi`) is currently in **Internal Testing / Coming Soon**.

## 2. Ask Your First Goal
Just type naturally in chat — no prompts to tune, no memory toggles to flip:
- `"Remind me to review Q4 invoices tomorrow"` (handled locally at `$0` instant latency)
- `"Plan my morning around 3 deep-work blocks"` (uses included complimentary Starter AI)
- `"Show my saved chats"` or tap **Chats** to browse auto-categorized, searchable history.

## 3. Import Any Free Open DSL Recipe in 1 Click
1. Copy any JSON file from [`dsl/gallery/`](../dsl/gallery/).
2. In Susi Buddy, open **Settings → Marketplace → Your Custom Bricks & Walls**.
3. Click **Import & Validate** on Web (or **Import Recipe (`$0` Local)** on Desktop), paste the recipe JSON, and confirm — it activates immediately at `$0` local cost!
