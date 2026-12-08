---
title: Shipped: TunnelBot — a 27B LLM on a free GPU
date: 2026-12-09
tags: achievement, ai
---

Today I'm marking **TunnelBot** as properly shipped.

The idea: everyone says you need an API key or a beefy server to run a real
LLM. I wanted a 27-billion-parameter model with a 32K context window running
on hardware that costs exactly nothing.

## What it does

- Pulls **qwen2.5:27b** (32K context) on a **free Google Colab T4 GPU**
- Serves it with **ollama**
- Tunnels it out through **Cloudflare**
- Wires it straight into **OpenCode** as the coding assistant

## The scoreboard

| thing | cost |
| ----- | ---- |
| GPU | $0.00 |
| tunnel | $0.00 |
| API keys burned | 0 |
| fun had | yes |

The whole setup lives in a single notebook, so anyone can open it in Colab,
run it top to bottom, and have their own zero-dollar AI backend.

Check it out on [GitHub](https://github.com/ShouryaWired/TunnelBot).
