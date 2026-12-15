# Using Susi Buddy with Local Ollama & BYOK Models

Susi Buddy Free includes complimentary Starter AI answers out of the box, **and** speaks open protocols so you can plug in **unlimited local models (`$0`)** or **your own API key (BYOK)** at any time.

## Option 1: Zero-Config Local Ollama (`$0` Forever)
1. Install [Ollama](https://ollama.com) and pull a local model (e.g., `ollama pull llama3.2` or `ollama pull qwen2.5`).
2. Start Ollama locally (`http://127.0.0.1:11434/v1`).
3. In Susi Buddy, open **Settings → Open-Protocol AI Brain (BYOK & Local)** and enter `http://127.0.0.1:11434/v1` (leave API key blank).
4. Susi Buddy auto-discovers your installed models via `/v1/models`, applies 24h semantic caching + personal memory + declarative recipe guardrails, and even auto-falls back to local Ollama when cloud quotas are full.

## Option 2: Bring Your Own API Key (BYOK)
Paste any OpenAI-compatible, Anthropic, Gemini, DeepSeek, Groq, OpenRouter, or xAI API key into **Settings → Open-Protocol AI Brain**:
- Susi auto-detects the provider from the key format.
- On **Desktop & Mobile**, your key is **OS-sealed locally** (Windows DPAPI / macOS Keychain / Linux Secret Service / Android Keystore); on the **Web PWA**, optional BYOK keys are stored in browser `localStorage` on your device — never transmitted to IntelliBitz servers.
- Susi's built-in **Smart ROI & 24h Cache** eliminates duplicate model calls so your BYOK budget stretches significantly further.
