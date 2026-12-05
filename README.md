# Md Nafis Al Safayet — Portfolio

Personal portfolio site for a software engineer working across React, React Native, ASP.NET Core and SQL Server. It is a single-page static site: selected work, experience, skills, research, education, and contact.

**Live site:** https://mdnafisalsafayet.pages.dev/

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (animation) · Lucide icons · oxlint

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run lint     # oxlint
npm run preview  # serve the production build locally
```

Requires Node 22 (see `.nvmrc`).

## Editing content

All content lives in `src/data/` (`profile.ts`, `projects.ts`, `experience.ts`, `skills.ts`, `research.ts`, `education.ts`). Components only render this data.

- **CV:** put the PDF at `public/Md-Nafis-Al-Safayet-CV.pdf`.
- **Project screenshots:** add images to `public/projects/<project-id>/` and list them in the project's `images` array.
- **Result chips / placeholders:** values starting with `TODO` are shown in dev only and hidden in production builds.

## Deployment

Hosted on **Cloudflare Pages**, connected to this repo's `main` branch: every push builds and publishes automatically.

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=22`

Assets use relative paths (`base: './'`), so the site also works under a sub-path.

The old `nafis217.github.io/Portfolio` address forwards here (see the script at the top of `index.html`).

## Visitor welcome, privacy banner and visitor log

First-time visitors see a welcome popup with a short guide and an optional "introduce yourself" form, then a short privacy notice. Every page load records a visit (country, city, device, referrer, `?ref=` and UTM tags) with no cookies; names and emails only come from the form. The footer's **Privacy** link reopens the notice.

The backend is Cloudflare Pages Functions in `functions/api/` (`visit`, `hello`, `admin`), storing records in Workers KV for ~6 months. One-time setup in the Cloudflare dashboard:

1. **Storage & Databases → KV → Create namespace** (e.g. `portfolio-visitors`).
2. Pages project → **Settings → Bindings → Add → KV namespace**: variable name `VISITORS`, pick that namespace (Production and Preview).
3. Pages project → **Settings → Variables and secrets → Add**: type *Secret*, name `ADMIN_KEY`, a long random value.
4. Redeploy (push a commit, or **Deployments → Retry deployment**).

View the log at `https://mdnafisalsafayet.pages.dev/api/admin?key=<ADMIN_KEY>`. **Personal links:** send each person their own link, e.g. `https://mdnafisalsafayet.pages.dev/?ref=rahim-acme`; their visits show up under that `ref`. Use `?utm_source=linkedin` (etc.) for links posted publicly.
