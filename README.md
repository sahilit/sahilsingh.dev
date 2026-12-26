# Sahil Singh's Portfolio

A personal portfolio for Sahil Singh, a senior frontend engineer. It showcases selected projects, work experience, credentials, and testimonials, with a downloadable resume and individual project pages.

Built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion, and Zustand.

## Getting started

Install the dependencies and start the development server:

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Commands

```bash
yarn dev    # Start the development server
yarn build  # Create a production build
yarn start  # Serve the production build
yarn lint   # Run ESLint
```

## Project structure

- `app/page.tsx` assembles the home page, and `app/contents/` contains its sections.
- `app/projects/[slug]/page.tsx` renders individual project pages using data from `app/constants/projects.ts`.
- `app/components/` contains shared UI components; `app/constants/profile.ts` holds profile links and the resume URL.
- `public/` contains the profile photo, resume, company logos, and testimonial images. The profile photo is also used as the site icon.

## Deployment

Vercel deploys commits pushed to deploy to https://sahilsingh.dev after a successful build. Pull requests targeting deploy reach production when merged; unmerged pull requests are previews.
