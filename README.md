# Theo A — Portfolio

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit content
All text, links, projects, experience, achievements and certifications live in `src/data/portfolio.ts`.
To add a project, copy one object in the `projects` (or `featured`) array and fill in the fields.

## Replace files
- `public/resume.pdf` — your resume
- `public/theo.jpg` — your portrait
- `public/projects/<name>.jpg` — project screenshots (a letter placeholder shows if missing)

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com, click **Add New → Project** and import the repository.
3. Leave the defaults (Framework: Next.js) and click **Deploy**.

## Custom domain
In Vercel: Project → Settings → Domains → add your domain, then follow the DNS instructions.
Update `siteUrl` in `src/data/portfolio.ts` to match.

## Certificates
PDFs and images live in `public/certificates/`. The full list is in the `certificates` array in `src/data/portfolio.ts`.

## Animations
- Entry sequence: dot pulse, stretch, then letters assemble. Plays once per session, and Skip is always visible.
- Portrait: particles sampled from `public/theo.jpg` spring into the arch and bend away from the cursor. Mobile uses a coarser grid; reduced-motion users see the plain photo.
- Magnetic buttons: mouse only, disabled on touch and under reduced motion.
- Smooth scrolling (Lenis), scroll progress bar, section reveals, tech marquee (pauses on hover).
