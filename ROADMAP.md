# Susi Buddy Free — Public Roadmap

**Susi Buddy Free (`$0`)** is IntelliBitz's permanent free personal AI assistant across Windows, Linux, macOS, Android, iOS, and Web. This roadmap tracks public milestones for the free flagship and open Apache-2.0 Automation Recipe ecosystem.

> **Release Cadence Policy:** We publish Susi Buddy on a calm weekly / milestone cadence per platform rather than pushing daily version churn. Versions in [`releases/latest.json`](releases/latest.json) always reflect the exact verified build available on each OS.

## Live Now
- **Web PWA (`susi.thevar.cc/buddy`):** Zero-install, zero-sign-in starter experience with 15 complimentary AI answers, local Saved Chats, 24-hour smart cache, verifiable Smart ROI, regional native languages, and offline helpers.
- **Windows (`x86_64`):** Signed Portable `.zip`, `.msix`, Scoop bucket, and Microsoft Store (`9N15QG4VQV09`).
- **Linux (`x86_64`, `glibc 2.34+`):** Live signed APT (`.deb`) and DNF/YUM (`.rpm`) repositories, `AppImage`, `.tar.gz`, rootless `install.sh`, plus Arch `PKGBUILD`, Homebrew, Flatpak, and Snap manifests.
- **Android (`arm64-v8a`):** 16-KB aligned Direct Signed APK (with opt-in Call & SMS spam shield) and Google Play (`cc.thevar.susi`).
- **macOS (`arm64` & `x86_64`):** Signed native `.zip` builds and Homebrew Cask (`brew install --cask susi-buddy`, installs `/Applications/Susi Buddy.app`).
- **Open Recipe Ecosystem (`Apache-2.0`):** 12 free declarative starter recipes (`susi.user-dsl/v1`, `allow_code_execution: false`), live Marketplace MCP (`2025-11-25`), Agent Skills (`SKILL.md`), OpenAPI 3.1, Google A2A, and the zero-dependency `susi-recipe-kit` CLI in [`intellibitz/susi-marketplace`](https://github.com/intellibitz/susi-marketplace).

## Next Milestones
1. **Apple Store & Notarization Parity:** Complete Apple Developer notarization for macOS (`arm64` + `x86_64`) and App Store / TestFlight distribution for iOS (`arm64`), bringing Apple platforms onto the same milestone cadence as Windows, Linux, Android, and Web.
2. **Expanded Native Language Coverage:** Deepen native translations across Indian, Asian, Middle Eastern (RTL), and European languages while keeping `English` 1 tap away in Settings.
3. **Community Recipe Ecosystem Growth:** Accept community Apache-2.0 free starter recipes validated through `susi-recipe-kit` and mirrored automatically to `susi.thevar.cc/marketplace`, MCP, and `SKILL.md`.
4. **Package-Manager Promotions:** Graduate published WinGet, Flathub (Flatpak), and Snapcraft manifests from community testing to primary store indexes.

## Feedback & Issues
- Found a bug or packaging issue? [Open a bug report](https://github.com/intellibitz/susi-buddy/issues/new?template=bug_report.yml).
- Want to request a free feature or regional language? [Open a feature request](https://github.com/intellibitz/susi-buddy/issues/new?template=feature_request.yml) or [translation issue](https://github.com/intellibitz/susi-buddy/issues/new?template=translation.yml).
- Want to share a free Apache-2.0 Automation Recipe? [Submit a recipe](https://github.com/intellibitz/susi-marketplace/issues/new?template=submit_free_wall.yml).
