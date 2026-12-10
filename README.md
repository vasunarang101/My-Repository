# Vasu Narang — Portfolio Website

A responsive Next.js App Router portfolio inspired by the structure and dark, minimal developer aesthetic of the supplied reference site. The content is based on Vasu's resume and previously confirmed career details.

## Run locally

Requirements: Node.js 18.18+ (Node.js 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings (`npm run build`).
4. Deploy.

## Included

- Responsive single-page portfolio with About, Experience, Skills, Projects, Education and Contact sections.
- Project and experience content based on the resume.
- Project category filters, mobile navigation and copy-email interaction.
- Downloadable resume at `public/Vasu-Narang-Resume.pdf`.
- SEO metadata and Open Graph basics.

## Personal details to verify before publishing

- Confirm that `vasunarang101@gmail.com` is the preferred public email and `+91 9306432237` is okay to publish.
- Confirm that the current 4.9-year experience figure is still the preferred wording at launch.
- Confirm whether you want to publish your GitHub profile; no GitHub URL was available in the supplied profile, so one has not been invented.
- Confirm that the project names and descriptions can be shown publicly. Keep client-confidential details out of the site.
- The resume PDF is the latest general React Native resume available when this site was prepared.

## Update content

Edit the data arrays at the top of `app/page.tsx` (`experience`, `projects`, `skillGroups`, and `education`). Update contact constants in the same file. Replace the PDF in `public/` when your resume changes.
