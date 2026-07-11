# 🚀 Gokul E — Personal Developer Platform

A modern, futuristic personal developer platform built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

> Live site: [gokul.dev](https://gokul.dev) &nbsp;·&nbsp; Author: [Gokul E](https://linkedin.com/in/gokul-e-907192202)

---

## ✨ Features

- 🌧️ **Atmospheric Rain Background** — canvas-based animated rain
- 🎭 **Playwright-first Portfolio** — projects, frameworks, and case studies
- ✍️ **MDX Blog System** — with ToC, syntax highlighting, copy buttons, prev/next
- 🔍 **Global Search** — Fuse.js fuzzy search across all content
- 📊 **GitHub Integration** — live stats, repos, language breakdown
- 🧩 **LeetCode Stats** — progress bars, acceptance rate, ranking
- 🌗 **Dark / Light Mode** — system-aware with manual toggle
- 💎 **Glassmorphism UI** — premium cards, gradients, and glows
- ⚡ **Framer Motion** — smooth page and element animations
- 📱 **Fully Responsive** — mobile-first, works on all devices
- ♿ **Accessible** — semantic HTML, ARIA labels, keyboard nav
- 🔎 **SEO Optimized** — OpenGraph, Twitter cards, sitemap-ready

---

## 🗂️ Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, projects, skills, experience, blog, GitHub, LeetCode, CTA |
| `/about` | Professional summary, strengths, career journey |
| `/experience` | Interactive timeline with expandable roles |
| `/projects` | Project cards with categories and tech stack |
| `/projects/[slug]` | Full case study with features, challenges, learnings |
| `/blog` | Blog listing with tag/category filters and search |
| `/blog/[slug]` | MDX post with ToC, copy code, prev/next navigation |
| `/case-studies` | Long-form engineering deep dives |
| `/skills` | Full skill breakdown by category with proficiency bars |
| `/leetcode` | LeetCode progress and stats |
| `/github` | GitHub activity, repos, and language breakdown |
| `/resources` | Cheat sheets, utilities, and downloadable tools |
| `/resume` | PDF preview and download |
| `/contact` | Contact form and social links |
| `/search` | Global fuzzy search |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended)

```bash
# Install pnpm if you don't have it
npm install -g pnpm

# Clone the repo
git clone https://github.com/Gokul2172001/gokul-dev-platform.git
cd gokul-dev-platform

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — done!

---

## 📁 Project Structure

```
gokul-dev-platform/
├── content/                    # All your content lives here
│   ├── blogs/                  # .mdx blog posts
│   ├── projects/               # projects.json
│   ├── experience/             # experience.json
│   ├── skills/                 # skills.json
│   ├── certificates/           # certificates.json (future)
│   └── resources/              # downloadable files (future)
│
├── public/
│   ├── images/
│   │   ├── blog/               # Blog cover images
│   │   ├── projects/           # Project screenshots
│   │   └── og/                 # OpenGraph images
│   └── Gokul_E_SDET_Resume.pdf # ← Put your resume here
│
└── src/
    ├── app/                    # Next.js App Router pages
    │   ├── api/                # API routes (search index)
    │   ├── blog/               # Blog pages
    │   ├── projects/           # Project pages
    │   └── ...                 # All other pages
    ├── components/
    │   ├── blog/               # Blog-specific components
    │   ├── contact/            # Contact form
    │   ├── layout/             # Navbar, Footer
    │   ├── sections/           # Page sections (Hero, Skills, etc.)
    │   └── ui/                 # Reusable UI primitives
    ├── lib/
    │   ├── config.ts           # Site config (your name, links)
    │   ├── content.ts          # MDX/JSON content loaders
    │   └── utils.ts            # Utility functions
    ├── services/
    │   ├── github.ts           # GitHub API integration
    │   └── leetcode.ts         # LeetCode API integration
    ├── styles/
    │   └── globals.css         # Global styles + design tokens
    └── types/
        └── index.ts            # TypeScript type definitions
```

---

## 📝 Adding Content

### Add a Blog Post
Create `content/blogs/my-post.mdx`:

```mdx
---
title: "My Post Title"
excerpt: "Short description shown in cards"
date: "2025-12-01"
categories: ["Automation"]
tags: ["playwright", "typescript"]
featured: true
published: true
---

# My Post Title

Your MDX content here...
```

The blog list updates automatically. No config needed.

### Add a Project
Edit `content/projects/projects.json` — add an entry following the existing format.

### Update Skills
Edit `content/skills/skills.json` to add or update proficiency levels.

### Update Experience
Edit `content/experience/experience.json` to add new roles.

### Add Resume
Place your PDF at `public/Gokul_E_SDET_Resume.pdf`.

---

## 🌐 Deployment

### Vercel (Recommended — zero config)
```bash
pnpm i -g vercel
vercel --prod
```
Add your `.env` variables in Vercel dashboard under Project → Settings → Environment Variables.

### GitHub Pages
```bash
# Add to next.config.mjs:
# output: 'export'
# basePath: '/your-repo-name'

pnpm build
# Deploy the `out/` folder to gh-pages branch
```

---

## 🔧 Customisation Checklist

- [ ] Update `src/lib/config.ts` with your name, links, email
- [ ] Update LeetCode username in `src/services/leetcode.ts`
- [ ] Add your resume to `public/Gokul_E_SDET_Resume.pdf`
- [ ] Add your blog posts to `content/blogs/`
- [ ] Update `content/projects/projects.json` with your projects
- [ ] Set `GITHUB_TOKEN` in `.env.local` for better API rate limits
- [ ] Replace placeholder OG image at `public/images/og/og-default.png`

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Content | MDX + gray-matter |
| Search | Fuse.js |
| Icons | Lucide React |
| Themes | next-themes |
| Package Manager | pnpm |
| Deployment | Vercel / GitHub Pages |

---

## 📄 License

MIT — free to use, adapt, and build upon.

---

*Built by Gokul E — SDET · Playwright · TypeScript · MCP Server · n8n*
