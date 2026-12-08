# ShouryaWired.github.io

My personal site — https://shouryawired.github.io

Plain HTML, CSS and JavaScript. No framework, no build step.

## Pages

| Page | What it is |
| ---- | ---------- |
| `/` | Home — intro, projects, contact. Content comes from `data/content.json` |
| `/thoughts.html` | Posts, rendered from `posts/*.md` |
| `/edit.html` | Admin page (unlisted). Password required |

## Editing the site

Open https://shouryawired.github.io/edit.html and sign in with the edit
password. From there you can:

- edit the homepage text, contact links and projects (titles, URLs,
  descriptions), and add or remove projects
- write, edit and delete posts (markdown)
- change the sign-in password or update the stored GitHub token (Settings)

How sign-in works: `data/admin.enc` holds a GitHub token encrypted with
AES-256-GCM. The key is derived from the password with PBKDF2-SHA256
(310,000 iterations). The browser decrypts it locally and uses it to call
the GitHub API — nothing is sent anywhere else. Anyone with the password can
edit the site, so keep it private.

## Posting without the admin page

Posts are markdown files in `posts/`:

    ---
    title: My post
    date: 2026-12-09
    tags: project
    ---

    Body in markdown…

Add the file, add an entry to `posts/index.json`, push to `main`.

## Files

- `index.html`, `script.js`, `style.css` — homepage
- `thoughts.html` — posts page
- `edit.html` — admin page
- `data/content.json` — editable homepage content
- `data/admin.enc` — encrypted token for the admin page
- `posts/` — posts and `index.json`
