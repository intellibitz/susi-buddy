# Contributing to Susi Buddy & the Open Marketplace

Thank you for helping grow the **Susi Buddy** ecosystem!

## How Contributions Work (One-Way Storefront & Open Marketplace Registry)
- **Core Runtime (`susi`, private):** Susi Buddy's 6-OS runtime engine and paid Marketplace Add-ons are maintained privately by IntelliBitz. This repository carries **zero runtime source code** and is published one-way from Cloudflare Artifacts, so direct GitHub pull requests are not merged onto `main`.
- **Bugs, Features & Translations:** Report issues, share ideas, or polish regional languages via **[GitHub Issues](https://github.com/intellibitz/susi-buddy/issues/new/choose)** and **[Discussions](https://github.com/intellibitz/susi-buddy/discussions)**.
- **Free Plugins & Automation Recipes (`Apache-2.0`):** All community-submitted `$0` declarative plugins and automation recipes are published through **Susi Marketplace** and mirrored into **[`intellibitz/susi-marketplace`](https://github.com/intellibitz/susi-marketplace)** (with official starter recipes also included here under `dsl/gallery/`).

## Submitting a Free Plugin or Automation Recipe
### Option 1 — Publish Directly Inside Susi Buddy (Recommended)
1. Open **Susi Buddy** (or launch the Web PWA at **[susi.thevar.cc/marketplace](https://susi.thevar.cc/marketplace)**) and navigate to **Settings → Marketplace → Your Custom Skills & Recipes**.
2. Create or import your declarative `susi.user-dsl/v1` recipe and verify it with **Run Recipe (`$0` Local)**.
3. Sign in to your free Sovereign Susi Account, click **Publish Free to Marketplace**, choose a unique non-PII `@handle`, accept **Apache-2.0**, and submit.
4. Your plugin runs through the automated 5-layer zero-trust security scanner immediately and enters the **IntelliBitz Marketplace Review** queue. Once approved **Live**, every Susi Buddy user across all 6 OSes can install it in 1 click and it mirrors automatically into `intellibitz/susi-marketplace`.

### Option 2 — Submit via `intellibitz/susi-marketplace` Issue Form
1. Draft your declarative `susi.user-dsl/v1` JSON recipe following [`dsl/schema/susi-user-dsl-v1.schema.json`](dsl/schema/susi-user-dsl-v1.schema.json).
2. Validate it locally with zero dependencies:
   ```sh
   node dsl/validate.mjs path/to/your-recipe.json
   ```
3. Confirm your recipe meets all safety & ecosystem rules:
   - `allow_code_execution` MUST be `false` (Runtime No-Code-Gen Law) and `child_walls` empty (`[]`).
   - `<= 16 KB` (`16,384` bytes), `1..6` Built-in Capabilities, `1..12` deterministic `formulas`, `1..12` `rules`, and `1..16` finite numeric `sample_inputs`.
   - Zero shell commands, scripts, external URLs/beacons, secrets, local filesystem paths, or personal PII.
   - Licensed under **Apache-2.0**.
4. Open a **[Submit a Free Plugin](https://github.com/intellibitz/susi-marketplace/issues/new?template=submit_free_wall.yml)** issue on `intellibitz/susi-marketplace` and paste your validated JSON (see [`intellibitz/susi-marketplace/PUBLISHING.md`](https://github.com/intellibitz/susi-marketplace/blob/main/PUBLISHING.md)).
