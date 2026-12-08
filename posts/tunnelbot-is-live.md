---
title: TunnelBot is live
date: 2026-12-09
tags: project, ai
---

TunnelBot is a single [Colab notebook](https://github.com/ShouryaWired/TunnelBot) that:

1. loads qwen2.5:27b (32K context) with Ollama,
2. runs it on a free T4 GPU,
3. exposes it through a Cloudflare tunnel so OpenCode can use it as a backend.

No API keys, no monthly costs. Open the notebook in Colab, run it top to
bottom, and you have your own LLM backend.
