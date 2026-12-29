# Alex Davis — tech projects blog

Personal site for notes on a Proxmox homelab (Lenovo M920t), Omarchy Linux, radio/mesh networking (Reticulum, Meshtastic), and coding projects.

Live site (after Pages is enabled and `main` is deployed): [https://alexdavis9433.github.io/](https://alexdavis9433.github.io/)

The generator is [Quartz v4](https://quartz.jzhao.xyz/), which reads Obsidian-flavored Markdown directly: `[[wikilinks]]`, `![[image.png]]` embeds, callouts, and YAML frontmatter.

## How to write a post

1. In the Obsidian vault on your laptop, write the note in the **`Blog/`** folder.
2. A sync script (set up separately) copies that folder into this repository at:

   **`content/`**

   Exact path from the repo root: `content/`  
   Example: vault `Blog/my-post.md` → repo `content/my-post.md`.

3. Images can sit next to the note or in an attachments subfolder. Both of these work:

   - `content/my-post.md` + `content/diagram.png` with `![[diagram.png]]`
   - `content/attachments/diagram.png` with `![[diagram.png]]` or `![[attachments/diagram.png]]`

4. Commit and push to `main` (the sync script’s job). GitHub Actions builds the site and deploys it to GitHub Pages.

### Publish convention

**A note is published only when its frontmatter contains `publish: true`.**

Anything else stays off the site: missing `publish`, `publish: false`, or `draft: true`. Drafts are hidden even if `publish: true` is also set.

Keep `content/index.md` (home) and `content/About.md` (About page). If the sync script replaces the whole `content/` directory, keep those two files in the vault’s `Blog/` folder as well, both with `publish: true`.

Site pages that should stay published:

| File | Role |
| --- | --- |
| `content/index.md` | Home page (post list is newest first) |
| `content/About.md` | About page |

`content/hello-world.md` is an **example placeholder** post. Unpublish or delete it when real notes land.

`content/unpublished-draft.md` has no `publish: true` flag. It is in the repo so you can confirm drafts stay private.

Markdown pages without `publish: true` are omitted from the site. Image and other non-Markdown files in `content/` are still copied into the build, so keep private attachments out of the synced `Blog/` folder.

### Frontmatter

```yaml
---
title: "Hello world: what this blog is about"
date: 2026-12-29
publish: true
description: One-line summary used on listings, RSS, and link previews.
tags:
  - homelab
  - proxmox
---
```

| Field | Required to publish | Notes |
| --- | --- | --- |
| `publish` | yes (`true`) | Opt-in switch. Omit it to keep a note private. |
| `title` | recommended | Shown as the post title. Falls back to the file name. |
| `date` | recommended | `YYYY-MM-DD`. Used for newest-first sorting. `published` also works. |
| `tags` | optional | List or comma-separated. Tag pages are generated automatically. |
| `description` | optional | Short summary for the home page, RSS, and social previews. |
| `draft` | optional | `draft: true` hides the note even if `publish: true`. |

Obsidian body syntax that this site understands:

- Wikilinks: `[[About]]`, `[[hello-world|the sample post]]`
- Image embeds: `![[homelab-placeholder.png]]`
- Callouts: `> [!note]`, `> [!warning]`, and the other Obsidian types
- Fenced code blocks with a language tag (`bash`, `yaml`, …) for syntax highlighting

## Local preview

Requires Node.js 22+ and npm 10.9.2+.

```bash
npm ci
npx quartz build --serve
```

Then open [http://localhost:8080](http://localhost:8080). A production build without the server is `npx quartz build` (output in `public/`).

## GitHub Pages (one-time settings)

The workflow in `.github/workflows/deploy.yml` builds on every push to `main` and deploys the result. Pull requests build only; they do not deploy.

After this lands on `main`, flip these settings once:

1. Open the repo on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions** (not “Deploy from a branch”).
3. If a deploy fails because of environment protection rules, open **Settings → Environments**, delete the `github-pages` environment if it exists, and re-run the workflow. The next deploy recreates it.

The site is a user Pages site, so it is served at the domain root: `https://alexdavis9433.github.io/`. `baseUrl` in `quartz.config.ts` is `alexdavis9433.github.io` (no `https://`, no trailing slash).

## Custom domain (later)

Leave this until you actually own the domain. Then:

1. **DNS**
   - Apex domain (`example.com`): create four `A` records pointing at GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Subdomain (`blog.example.com`): create a `CNAME` record pointing at `alexdavis9433.github.io`.
2. **GitHub Pages settings:** **Settings → Pages → Custom domain**, enter the domain, save, and enable **Enforce HTTPS** after the certificate is issued.
3. **`baseUrl`:** in `quartz.config.ts`, set `baseUrl` to the custom domain only, for example `blog.example.com` or `example.com`. No protocol, no trailing slash.
4. **CNAME file:** add `Plugin.CNAME()` to the `emitters` array in `quartz.config.ts`. Quartz writes a `CNAME` file from `baseUrl` into the Pages artifact. Alternatively, put a file named `CNAME` containing only the domain into `quartz/static/`.
5. Push to `main` and wait for the workflow.

Until a custom domain is configured, do **not** enable `Plugin.CNAME()`. The current `baseUrl` is the `github.io` host, and a CNAME file is only needed for a custom domain.

## What this site does not include

No comments, no analytics, and no third-party trackers. Fonts are downloaded at build time and served from the site itself.
