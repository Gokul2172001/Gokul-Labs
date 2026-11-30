# Gokul E: SDET portfolio

Single-page portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion.
All content lives in `content/` and is synchronised with the latest resume.

## Run it

```bash
pnpm install        # or: npm install
cp .env.example .env.local   # optional
pnpm dev            # http://localhost:3000
pnpm build          # production build
```

## Where things are

| Path | Purpose |
|---|---|
| `src/lib/config.ts` | Name, email, LinkedIn, GitHub, Medium, LeetCode, resume path, nav. **Edit contact details here only.** |
| `content/profile/` | Hero summary, "at a glance" facts, about text, education |
| `content/experience/` | Timeline entries |
| `content/projects/` | Featured and other projects |
| `content/skills/` | Skill groups |
| `content/personal-projects/` | Personal repos (links resolved via the GitHub API) |
| `content/workflow/` | n8n and AI integration section |
| `content/achievements/` | Run-time chart, results, community stats, courses |
| `content/blogs/` | Optional `.mdx` articles, served at `/blog` (hidden from the nav until you add posts) |
| `public/Gokul_E_SDET_Resume.pdf` | Resume used by every download button and `/resume` |

To update the resume: replace the PDF in `public/` (keep the file name) and edit the matching JSON.

## Design system

Palette: Midnight Navy `#101828`, Deep Slate `#1E293B`, Teal `#14B8A6`, Soft Cyan `#38BDF8`,
Off-white `#F8FAFC`, Charcoal `#1F2937`, Muted Slate `#64748B`. Tokens are CSS variables in
`src/styles/globals.css`, with dark as the default theme and light available from the toggle.
Type: IBM Plex Sans and IBM Plex Mono.

## Accuracy rules the content follows

- Java, Selenium WebDriver, TestNG and REST Assured are shown as personal-project and coursework skills only.
- CKYC is testing only; ThroqTest is partially automated; the WhatsApp work is an API integration.
- Jenkins schedules daily smoke tests; build smoke and regression runs are triggered manually.

## Deploy

Vercel: import the repo, no configuration needed. Optional `GITHUB_TOKEN` raises the GitHub API rate limit.
