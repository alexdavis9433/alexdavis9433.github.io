---
title: "Hello world: what this blog is about"
date: 2026-12-29
publish: true
description: Example placeholder post. Replace this with a real first note from the Obsidian vault.
tags:
  - blog
  - homelab
  - example
---

> [!warning] Example placeholder
> This is a sample post so the site build can be tested. It is **not** a real article. Delete or unpublish it (`publish: false`, or remove `publish: true`) once real notes from the vault are synced.

This blog is a public notebook for the projects I actually spend time on: a Proxmox homelab, Omarchy Linux, radio and mesh networking, and coding.

Drafts stay in the vault until a note opts in with frontmatter. See [[About]] for the topic list, and the repository README for the authoring workflow.

## Homelab snapshot

The lab box is a Lenovo ThinkCentre M920t running Proxmox. A typical first check after a reboot looks like this:

```bash
# Host health
uptime
pvesh get /nodes/$(hostname)/status --output-format json-pretty

# Guests
qm list
pct list
```

More posts will go into storage layout, backups, and the services that sit on top of those guests.

## Placeholder image

Images can live next to a note or in an `attachments/` folder. This one is stored at `content/attachments/homelab-placeholder.png` and embedded with Obsidian syntax:

![[homelab-placeholder.png]]

## What comes next

- Homelab notes as the M920t setup changes
- Omarchy Linux tweaks worth keeping
- Reticulum and Meshtastic experiments
- Coding projects, with the commands that actually worked

> [!note]
> Wikilinks, callouts, YAML frontmatter, and `![[image]]` embeds all work here because the site is built from Obsidian-flavored Markdown.
