# Sabeermohamed J — Luxury Personal Portfolio

A cinematic, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**—with zero backend files and direct **Email**, **WhatsApp**, and **Call** contact integration.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization

All portfolio content is centralized in [`src/config/portfolioConfig.ts`](src/config/portfolioConfig.ts):

- **Personal Info & Portraits**: Update `personal.name`, `personal.heroPortraitUrl`, `personal.aboutPortraitUrl`, and `personal.resumeUrl`. Place your images/PDF inside `public/` (for example, `public/images/portrait.jpg` -> `'/images/portrait.jpg'`).
- **Contact Methods (Mail, WhatsApp, Call)**: Update `contact.email`, `contact.phoneDisplay`, `contact.phoneRaw`, `contact.whatsappNumber`, `contact.linkedinUrl`, and `contact.githubUrl`.
- **Experience & Dates**: Edit employment dates or responsibilities in `experience`.
- **Projects & Status**: Edit `status` (`'Completed' | 'Ongoing' | 'Proposed'`), `screenshotUrl`, or project details in `projects`.
- **Certificates**: Set `certificateImageUrl` in `certifications` or preview an image directly in the UI.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Click **Deploy**.
