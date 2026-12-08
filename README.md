# ShouryaWired.github.io

My personal site — live at **https://shouryawired.github.io**

Minimal by design: plain HTML + CSS + a little vanilla JS. No frameworks, no
build step. Inspired by sites like hamishw.com.

## Pages

| Page | What it is |
| ---- | ---------- |
| `/` | Home — intro, projects, contact |
| `/thoughts.html` | My posts: thoughts, notes, achievements |
| `/write.html` | Private posting page (not linked anywhere) — publish or delete posts from the browser |

## How to post

1. Go to `https://shouryawired.github.io/write.html`
2. Paste a GitHub token (fine-grained, **Contents: Read and write** on this repo)
   into the token field. It is stored only in your browser — never in the repo.
3. Write a title, some markdown, hit **Publish**.

The post is committed to `posts/<slug>.md`, the `posts/index.json` feed is
updated, and it appears on the Thoughts page within about a minute.

You can also post the classic way: add a markdown file to `posts/` (with the
same front-matter format), add an entry to `posts/index.json`, and push.

## Post format

```markdown
---
title: My post title
date: 2026-12-09
tags: achievement, ai
---

Markdown body here…
```

## Editing the site

- Text/sections → `index.html`
- Look and feel → `style.css`
- Posts → `write.html` (easy) or `posts/*.md` (git)

Push to `main` and GitHub Pages redeploys automatically.
