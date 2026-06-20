# FSU Program Verification Group — Website

A fast, static Hugo website for Prof. Grigory Fedyukovich's research group
in the [Department of Computer Science](https://www.cs.fsu.edu) at
[Florida State University](https://www.fsu.edu).

---

## Table of Contents

1. [Quick Start](#1-quick-start)
2. [Directory Structure](#2-directory-structure)
3. [Everyday Content Management](#3-everyday-content-management)
   - [Add / Edit a Person](#31-add--edit-a-person)
   - [Add / Edit a Publication](#32-add--edit-a-publication)
   - [Add / Edit a News Item](#33-add--edit-a-news-item)
   - [Edit Static Pages](#34-edit-static-pages-about-research-contact)
4. [Running Locally](#4-running-locally)
5. [Building for Deployment](#5-building-for-deployment)
6. [Deploying to FSU](#6-deploying-to-fsu)
7. [Customization](#7-customization)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Quick Start

### Install Hugo

Hugo is a single binary. Building and **deploying** the site needs only Hugo —
no Node.js. Node is required *only* if you change the CSS/Tailwind classes and
need to recompile the stylesheet (see §7); the compiled CSS is committed, so
day-to-day content edits and deploys stay Hugo-only.

**macOS (Homebrew):**
```bash
brew install hugo
```

**Linux (tarball):**
```bash
# Download latest extended edition from https://github.com/gohugoio/hugo/releases
# Example for v0.127.0:
wget https://github.com/gohugoio/hugo/releases/download/v0.127.0/hugo_extended_0.127.0_linux-amd64.tar.gz
tar -xzf hugo_extended_0.127.0_linux-amd64.tar.gz
sudo mv hugo /usr/local/bin/
```

**Windows (Scoop):**
```powershell
scoop install hugo-extended
```

Verify: `hugo version`  
You need **v0.120.0 or newer**.

### Run Locally

```bash
cd fmfsu_website
# --baseURL flattens the production subdirectory path for local dev;
# without it, content is served under /~grigory/group/ and localhost:1313 404s.
hugo server --baseURL "http://localhost:1313/" -D   # -D also renders draft pages
```

Open **http://localhost:1313** in your browser. Changes to any file
are reflected instantly — no refresh needed.

### Build the Site

```bash
hugo                    # output goes to public/
```

---

## 2. Directory Structure

```
fmfsu_website/
├── hugo.toml                  ← Site configuration (title, nav, params)
├── README.md                  ← This file
│
├── archetypes/                ← Templates for new content files
│   ├── people.md
│   ├── publications.md
│   └── news.md
│
├── content/                   ← ALL editable content lives here
│   ├── _index.md              ← Homepage hero text + research card data
│   ├── about/_index.md        ← About page body
│   ├── research/_index.md     ← Research page body
│   ├── contact/_index.md      ← Contact page body
│   ├── people/                ← One .md file per person
│   ├── publications/          ← One .md file per paper
│   └── news/                  ← One .md file per news item
│
├── layouts/                   ← HTML templates (edit only to change design)
│   ├── index.html             ← Homepage layout
│   ├── _default/              ← Fallback layouts
│   ├── people/                ← People list + profile page
│   ├── publications/          ← Publications list + paper page
│   ├── news/                  ← News list + post page
│   ├── contact/               ← Contact page
│   └── partials/              ← Reusable snippets (header, footer, cards)
│
├── assets/
│   └── css/
│       ├── main.css           ← Tailwind source (edit this)
│       └── app.css            ← Compiled output, committed (don't edit by hand)
│
├── tailwind.config.js         ← Brand colors, fonts, typography plugin
│
└── static/
    ├── fonts/                 ← Self-hosted Inter (.woff2)
    └── images/
        ├── og-default.png     ← Default social share card
        └── people/            ← Headshot photos go here
            └── placeholder.svg
```

---

## 3. Everyday Content Management

> **Golden rule:** Every content change is a Markdown file edit.
> No code changes. No database. No CMS login.
> After editing, run `hugo` to rebuild.

### 3.1 Add / Edit a Person

#### Add a new person

```bash
# From the site root:
hugo new people/first-last.md
```

This creates `content/people/first-last.md` pre-filled from the archetype.
Open it and fill in the frontmatter fields:

```yaml
---
title: "First Last"
group: "phd"          # faculty | phd | masters | postdoc  (keep this even after they leave)
role: "PhD Student"   # displayed on cards and profile page
position: 4           # sort order within group (lower = higher on page)

email: "flast@fsu.edu"
website: "https://..."
google_scholar: "https://scholar.google.com/citations?user=XXX"
github: "https://github.com/username"
linkedin: ""
cv: ""

photo: "/images/people/first-last.jpg"   # see below

research_interests:
  - "Program Verification"
  - "Formal Methods"

joined: "2024"

# Former-member-only: leave blank for current members.
# graduated MUST be an ISO date (not a bare string) so it sorts and formats.
graduated: ""                       # e.g. 2026-05-01  (renders as "May 2026")
current_position: ""

draft: false
---

Bio text goes here in Markdown.
```

#### Add a photo

Place a square JPG or PNG (at least 400×400 px) at:

```
static/images/people/first-last.jpg
```

Reference it in the frontmatter as `/images/people/first-last.jpg`.
Until you have a real photo, the site shows a silhouette placeholder automatically.

#### Edit an existing person

Open `content/people/first-last.md` in any text editor and change what you need.

#### Mark a person as a former member

Former members stay on the People page, listed inline within their original
role section and marked by their timeframe (e.g. `2021–2026`) instead of a
"Since" date. Keep their `group` as-is and add:
```yaml
alumni: true
graduated: 2024-05-01            # ISO date (NOT a bare string) — drives the timeframe
current_position: "Postdoc at MIT"   # optional; shown on their profile page
```

Do **not** change `group` to `alumni` — sections render by real role
(faculty/phd/masters/postdoc), so a former member needs their original group
to appear. Or simply delete the file to remove them entirely.

---

### 3.2 Add / Edit a Publication

#### Add a new paper

```bash
hugo new publications/shorttitle-venue-year.md
# Example:
hugo new publications/invariants-cav2024.md
```

Fill in the frontmatter:

```yaml
---
title: "Full Paper Title"
authors:
  - "Grigory Fedyukovich"   # always list PI exactly this way
  - "Student Name"
  - "Collaborator Name"
year: 2024
venue: "CAV 2024"
venue_full: "Computer Aided Verification"
doi: "10.1007/..."
pdf_link: "https://link-to-pdf.pdf"
slides_link: ""
code_link: "https://github.com/..."
arxiv_link: ""
tags:
  - "invariant-synthesis"
  - "formal-verification"
summary: "One sentence about the paper."
draft: false
---

Full abstract text goes here.
```

The paper will automatically appear:
- On the `/publications/` page, grouped under the correct year.
- On each author's profile page (matching by exact name).

#### Edit a paper

Open the corresponding `.md` file in `content/publications/` and edit in place.

#### Remove a paper

Delete the `.md` file. It disappears from all listings immediately on next build.

---

### 3.3 Add / Edit a News Item

#### Add a news item

```bash
hugo new news/2024-descriptive-slug.md
```

```yaml
---
title: "Paper Accepted at CAV 2024"
date: 2024-05-01          # controls sort order; format: YYYY-MM-DD
summary: "One sentence summary shown on the news list."
tags:
  - "publication"         # award | publication | conference | hiring | misc
draft: false
---

Full body of the news item in Markdown.
You can use **bold**, links, lists, and even images.
```

The three most recent news items also appear automatically on the homepage.

#### Remove a news item

Delete the file, or set `draft: true` to hide it without deleting.

---

### 3.4 Edit Static Pages (About, Research, Contact)

These pages live in `content/`:

| Page | File |
|------|------|
| About | `content/about/_index.md` |
| Research | `content/research/_index.md` |
| Contact | `content/contact/_index.md` |
| Homepage hero | `content/_index.md` |

Just edit the Markdown body below the `---` closing delimiter.

To update the homepage research cards (the six feature boxes), edit the
`research_highlights` list in `content/_index.md`.

---

## 4. Running Locally

> ⚠️ **Important:** Always use the `--baseURL` flag when running the dev server.
> Without it, Hugo uses the production URL from `hugo.toml` and all navigation
> links will return "Page not found" in your local browser.

```bash
hugo server --port 1313 --baseURL "http://localhost:1313/"
```

To also see draft pages (e.g. new content marked `draft: true`):

```bash
hugo server --port 1313 --baseURL "http://localhost:1313/" -D
```

Open **http://localhost:1313** in your browser.
The server hot-reloads automatically on every file save — no manual refresh needed.

Press **Ctrl-C** to stop the server.

If port 1313 is already in use, pick any free port:

```bash
hugo server --port 1314 --baseURL "http://localhost:1314/"
```

---

## 5. Building for Deployment

```bash
hugo
```

All output lands in `public/`. This folder is self-contained: upload its
entire contents to your web host.

To build with a different base URL (useful for testing on a subdirectory):
```bash
hugo --baseURL "https://www.cs.fsu.edu/~grigory/group/"
```

---

## 6. Deploying to FSU

The CS department provides shell access and web hosting for faculty pages at
`https://www.cs.fsu.edu/~grigory/`.

### Option A — SCP / SFTP

```bash
# Build first
hugo

# Upload to your faculty web directory
scp -r public/* gfedyukovich@shell.cs.fsu.edu:~/public_html/group/
```

### Option B — rsync (recommended; only uploads changed files)

```bash
hugo
rsync -avz --delete public/ gfedyukovich@shell.cs.fsu.edu:~/public_html/group/
```

> **Note:** The exact remote path depends on how the CS department configures
> your web directory. Replace `~/public_html/group/` with the appropriate path.
> Contact the CS department sysadmin if unsure.

### Option C — GitHub Actions (CI/CD)

If you store the site source in a private GitHub repository, you can automate
deployment with a workflow file. Ask the group's technical contact for setup help.

---

## 7. Customization

### Change the base URL

Edit `hugo.toml`:
```toml
baseURL = 'https://www.cs.fsu.edu/~grigory/group/'
```

### Change site title / short name

```toml
[params]
  groupName = "FSU Program Verification Group"
  shortName  = "FSU PVG"
  tagline    = "Your tagline here"
```

### Change navigation menu items

Edit the `[[menu.main]]` blocks in `hugo.toml`.

### Add/remove navigation links

```toml
[[menu.main]]
  identifier = "tools"
  name       = "Tools"
  url        = "/tools/"
  weight     = 45         # controls order (lower = left)
```

Then create `content/tools/_index.md` with the page content.

### Editing styles (compiled Tailwind)

Tailwind is **compiled locally**, not loaded from a CDN. The minified output
(`assets/css/app.css`) is committed and served by Hugo with a fingerprinted,
SRI-protected `<link>`, so deploys need only Hugo.

You only touch Node when you add or change CSS:

```bash
npm install            # once, installs Tailwind + the typography plugin
npm run build:css      # recompile after changing classes; or `npm run watch:css`
```

Then commit the updated `assets/css/app.css`.

- **Brand colors / fonts** live in `tailwind.config.js` (`theme.extend`).
- **Global CSS** (`@font-face`, focus ring, prose tweaks) lives in `assets/css/main.css`.
- **Inter** is self-hosted from `static/fonts/` — no Google Fonts request at runtime.

If you add new utility classes inside a `.md` file (rare), make sure the
`content` globs in `tailwind.config.js` cover it, then recompile.

---

## 8. Troubleshooting

| Problem | Solution |
|---------|----------|
| `hugo: command not found` | Install Hugo ≥ 0.120.0 (see §1). |
| **Nav links say "Page not found"** | You must start the server with `--baseURL "http://localhost:1313/"` — see §4. |
| Page shows wrong photo | Check the `photo` path starts with `/images/people/` and the file exists in `static/images/people/`. |
| New person not appearing | Make sure `draft: false` is set and `group` is one of: `faculty`, `phd`, `masters`, `postdoc`. |
| Former member missing or build fails on their page | They need `alumni: true`, their original `group` (not `alumni`), and `graduated` as an **ISO date** (`2026-05-01`, not `"2026"`). |
| Paper not grouped by year | The `year` field must be an **integer** (no quotes): `year: 2024`. |
| News not on homepage | Hugo picks the 3 most recent by `date:`. Check your date format: `YYYY-MM-DD`. |
| `hugo server` port busy | Use `--port 1314` (and match it in `--baseURL "http://localhost:1314/"`). |
| Build error on layout | Run `hugo --debug` for detailed template trace output. |

---

*Site built with [Hugo](https://gohugo.io) · Styled with [Tailwind CSS](https://tailwindcss.com)*
