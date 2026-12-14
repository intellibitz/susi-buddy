# Contributing to Susi Buddy's Open DSL Community

Thank you for helping grow the **Susi Buddy** ecosystem!

## How Contributions Work (One-Way Core / Open DSL Gallery)
- **Core Runtime (`susi`, private):** Susi Buddy's 6-OS runtime engine and commercial Marketplace Walls are maintained privately by IntelliBitz. This repository carries **zero runtime source code** and is published one-way from Cloudflare Artifacts, so direct GitHub pull requests are not merged onto `main`.
- **Open DSL Starter Gallery (`dsl/gallery/`, Apache-2.0):** We warmly welcome community starter recipes, bug reports, feature ideas, and regional language improvements via **[GitHub Issues](https://github.com/intellibitz/susi-buddy/issues/new/choose)** and **[Discussions](https://github.com/intellibitz/susi-buddy/discussions)**!

## Submitting a Free DSL Recipe
1. Draft your declarative `susi.user-dsl/v1` JSON recipe following [`dsl/schema/susi-user-dsl-v1.schema.json`](dsl/schema/susi-user-dsl-v1.schema.json).
2. Validate it locally with zero dependencies:
   ```sh
   node dsl/validate.mjs path/to/your-recipe.json
   ```
3. Confirm your recipe meets all safety & ecosystem rules:
   - `allow_code_execution` MUST be `false` (Susi Runtime No-Code-Gen Law).
   - Declarative `formulas` and `rules` only — zero shell commands, scripts, or secrets.
   - Generic and reusable for world users (no personal PII or hardcoded private URLs).
   - Licensed under **Apache-2.0**.
4. Open a **"Submit a Free DSL Recipe"** issue and paste your validated JSON! Approved community recipes are published into `dsl/gallery/` with full contributor attribution.
