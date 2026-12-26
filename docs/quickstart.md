# Quickstart — Susi Buddy Free (`$0`)

Get running in under 60 seconds with **zero sign-in and zero API key configuration**.

## 1. Pick Your Platform

Full download center for all 6 OSes and Linux distributions: **[https://susi.thevar.cc/downloads](https://susi.thevar.cc/downloads)**

- **Web (Instant PWA, Zero Install):** Open **[https://susi.thevar.cc/buddy](https://susi.thevar.cc/buddy)** in Chrome, Edge, Safari, or Firefox (works offline as an installable PWA with `IndexedDB` local persistence), or download the signed Web archive from `/downloads`.
- **Windows (`x86_64`):**
  - Microsoft Store / WinGet: `winget install 9N15QG4VQV09`
  - WinGet portable: `winget install IntelliBitz.SusiBuddy`
  - Scoop:
    ```powershell
    scoop bucket add susi https://github.com/intellibitz/susi-buddy
    scoop install susi-buddy
    ```
  - Or download the signed `.msix` or portable `.zip` from **[susi.thevar.cc/downloads](https://susi.thevar.cc/downloads)** or [GitHub Releases](https://github.com/intellibitz/susi-buddy/releases).
- **Linux (`x86_64`, `glibc 2.34+`):**
  - **Debian / Ubuntu / Mint / Pop!_OS (APT):**
    ```sh
    curl -fsSL https://susi.thevar.cc/apt/susi-archive-keyring.gpg | sudo tee /usr/share/keyrings/susi-archive-keyring.gpg >/dev/null
    echo "deb [arch=amd64 signed-by=/usr/share/keyrings/susi-archive-keyring.gpg] https://susi.thevar.cc/apt stable main" | sudo tee /etc/apt/sources.list.d/susi-buddy.list
    sudo apt-get update && sudo apt-get install -y susi-buddy
    ```
  - **Fedora / RHEL / Rocky / Alma / openSUSE (DNF):**
    ```sh
    sudo curl -fsSL https://susi.thevar.cc/rpm/susi-buddy.repo -o /etc/yum.repos.d/susi-buddy.repo
    sudo dnf install -y susi-buddy
    ```
  - **Arch Linux / Manjaro / EndeavourOS:** Build from [`packaging/arch/PKGBUILD`](../packaging/arch/PKGBUILD) with `makepkg -si`.
  - **Universal (`AppImage`, `install.sh`, Homebrew Linux, Flatpak, Snap):**
    ```sh
    curl -fsSL https://susi.thevar.cc/install.sh | sh
    # or Homebrew on Linux:
    brew install intellibitz/susi-buddy/susi-buddy
    ```
    Signed `.AppImage`, Flatpak (`packaging/flatpak/cc.thevar.SusiBuddy.yml`), and Snap (`packaging/snap/snapcraft.yaml`) manifests are included.
- **macOS (`arm64` / `x86_64`):**
  ```sh
  brew tap intellibitz/susi-buddy https://github.com/intellibitz/susi-buddy
  brew install --cask susi-buddy
  ```
  Or download the signed Apple Silicon or Intel `.zip` from **[susi.thevar.cc/downloads](https://susi.thevar.cc/downloads)**.
- **Android (`arm64-v8a`):** Install from **[Google Play (`cc.thevar.susi`)](https://play.google.com/store/apps/details?id=cc.thevar.susi)** or download the signed 16-KB direct `.apk` from **[susi.thevar.cc/downloads](https://susi.thevar.cc/downloads)** / [GitHub Releases](https://github.com/intellibitz/susi-buddy/releases) (includes full opt-in Call & SMS spam screening).
- **iOS (`arm64`):** Download the signed `ios-arm64.ipa` from [GitHub Releases](https://github.com/intellibitz/susi-buddy/releases).

## 2. Ask Your First Goal
Just type naturally in chat — no prompts to tune, no memory toggles to flip:
- `"Remind me to review Q4 invoices tomorrow"` (handled locally at `$0` instant latency)
- `"Plan my morning around 3 deep-work blocks"` (uses included complimentary Starter AI)
- `"Show my saved chats"` or tap **Chats** to browse auto-categorized, searchable history.

## 3. Import Any Free Automation Recipe in 1 Click
1. Copy any JSON file from [`dsl/gallery/`](../dsl/gallery/).
2. In Susi Buddy, open **Settings → Marketplace → Your Custom Skills & Recipes**.
3. Click **Import & Validate** on Web (or **Import Recipe (`$0` Local)** on Desktop), paste the recipe JSON, and confirm — it activates immediately at `$0` local cost!
