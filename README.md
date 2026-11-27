# Kunthuru Babuji | Developer Portfolio

A responsive React portfolio built with Vite. It presents Kunthuru Babuji's skills, projects, education, fellowship, achievements, contact options, and social profiles.

## Features

- Responsive portfolio with light and dark themes, keyboard-accessible navigation, and reduced-motion support.
- Five project cards with search, category filters, local image previews, and individual detail routes.
- Centralized personal, project, skills, certificate, and achievement data under `src/data/`.
- Contact form validation with an optional EmailJS integration and a `mailto:` fallback when EmailJS is not configured.
- Certificate actions are enabled only for real PDFs that pass file validation. The supplied Infosys MongoDB and Node.js certificates are included; resume actions remain unavailable until a real resume is added.
- SEO, Open Graph, Twitter metadata, and a KB SVG favicon.

## Requirements and local development

Install a current Node.js LTS release, then run:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

Available project scripts:

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` creates the deployable site in `dist/`. `npm run preview` serves that production build locally.

## Project structure

```text
public/
  certificates/
    mongodb-certificate.pdf
    nodejs-certificate.pdf
    other-certificates/  Add future certificate PDFs here
  images/             Project previews and public images
  resume/             Add Babuji-Resume.pdf here when available
src/
  components/         Reusable portfolio sections and UI
  data/               Centralized portfolio content
  pages/              Home, project details, and not-found routes
  styles/             Global design system and responsive rules
  utils/              Shared URL helpers
  App.jsx             React Router routes
  main.jsx            Application entry point
index.html             Page metadata and app mount
vercel.json            SPA rewrite for Vercel deep links
netlify.toml           SPA rewrite for Netlify deep links
```

## Editing portfolio content

- Update profile details and social URLs in `src/data/personalInfo.js`.
- The profile photo is `public/images/kunthuru-babuji-profile.png`, referenced by `profileImage` in `src/data/personalInfo.js`. Replace the image or update that path to change it.
- Update project descriptions, technologies, GitHub URLs, and live-demo URLs in `src/data/projects.js`. Leave unavailable URLs empty; the UI presents them as unavailable.
- Update skills in `src/data/skills.js`.
- The supplied MongoDB and Node.js PDFs are stored at `public/certificates/mongodb-certificate.pdf` and `public/certificates/nodejs-certificate.pdf`. The site validates each PDF before enabling view and download actions. Add future PDFs under `public/certificates/other-certificates/` and add a data entry to create another card. Set issue dates and verification URLs only when verified.
- Update CareerEzi statistics in `src/data/achievements.js`.
- Add the actual resume at `public/resume/Babuji-Resume.pdf` and set `resumeUrl` in `src/data/personalInfo.js` to `/resume/Babuji-Resume.pdf` to enable downloads.

## Optional EmailJS setup

The contact form validates input and prepares a prefilled `mailto:` draft by default. To enable sending through EmailJS:

1. Copy `.env.example` to `.env`.
2. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
3. Configure the EmailJS template with `to_email`, `from_name`, `reply_to`, `subject`, and `message`.
4. Restart the dev server after changing environment variables.

Only use an EmailJS public key intended for browser use. Vite-exposed variables are included in client-side output; never put private keys or secrets in `VITE_` variables. If EmailJS is not configured or does not confirm success, the form does not claim that a message was sent.

## Publishing to GitHub

Create an empty repository on GitHub (do not initialize it with another README, license, or `.gitignore`). From this project directory, set the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<OWNER>/<REPOSITORY>.git
git add .
git commit -m "Add Kunthuru Babuji portfolio"
git push -u origin main
```

Replace `<OWNER>` and `<REPOSITORY>` with the GitHub account and repository name. `.gitignore` excludes dependencies, build output, and environment files; keep real secrets out of Git.

## Deploying to Vercel

Import the GitHub repository into Vercel and use the Vite defaults:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The included `vercel.json` rewrites application routes to `index.html`, so refreshing a project detail URL continues to load the React Router app. Add the three EmailJS environment variables in Vercel only if EmailJS is configured; do not add private credentials. After deployment, test the home page, a project detail route, and a refresh on that route.

`netlify.toml` provides the equivalent single-page-app rewrite for Netlify.
