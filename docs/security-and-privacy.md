# Security & Local-First Privacy Architecture

Susi Buddy is engineered from Day 1 so **your personal life stays on your device**, not mined on cloud servers.

## 1. 99.9% Local-First `$0` User Storage
- **Mobile & Desktop:** Conversations, auto-learned facts, personal reminders, 24h AI cache, Smart ROI metrics, and custom Automation Recipes (`susi.user-dsl/v1`) are stored in atomic, sharded local files on your own device (`O(1)` lookup, zero cloud storage bill).
- **Web PWA:** Uses multi-gigabyte browser `IndexedDB` (`susi_buddy_vault`) with automatic archive rollover and zero raw auth tokens in `localStorage`.

## 2. Optional Sovereign Accounts (Zero-Plaintext-PII Cloud)
Susi Buddy Free requires **no sign-in**. If you choose to create a free Sovereign Susi Account (email/password or 1-tap Google/Meta) to sync licences across devices:
- Account profiles are sharded across **256 hash-sharded SQLite Durable Objects** with encrypted R2 disaster-recovery backups.
- Every PII field is encrypted at rest with **AES-256-GCM** envelopes; lookups use **HMAC-SHA256 blind indexes** and **100,000-iteration peppered PBKDF2** password hashes.
- Browser sessions use `__Host-susi_acct` `HttpOnly`, `Secure`, `SameSite=Strict` cookies; desktop/mobile clients seal session tokens inside OS keystores.
- Full self-service **Download My Data (JSON)**, **Sign Out All Devices**, and **Delete Account Permanently** live directly inside **Settings → Account** (Mobile users can also sign in at **[https://susi.thevar.cc/buddy](https://susi.thevar.cc/buddy)** alongside in-app **Settings → Account** for DPDP/GDPR data export and deletion).

## 3. Supply-Chain & Runtime Guarantees
- **Offline Ed25519 Signed Releases:** Every binary release carries `.sha256` and detached `.sig` sidecars verifiable offline against [`PUBLIC-SIGNING-KEYS.md`](../PUBLIC-SIGNING-KEYS.md).
- **Runtime No-Code-Gen Law:** Declarative Automation Recipes (`susi.user-dsl/v1`) strictly enforce `allow_code_execution: false` — they compute formulas and check approval gates deterministically without ever generating or executing shell scripts.
- **Zero-Leak Public Repository Firewall:** This repository contains zero runtime source code, zero secrets, and zero private commercial logic, enforced mechanically on every push.
