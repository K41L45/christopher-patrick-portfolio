# Christopher Patrick — portfolio V2

A standalone React and TypeScript portfolio, built with Vite, Tailwind CSS 4, Motion for React, and Lucide. The site serves its own font, portrait, screenshots, and CV; it does not read assets from the original portfolio at runtime.

## Run locally

Use Node.js 22.x (22.12 or later in that major). From this directory:

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. To test the production version instead, run `npm run build` followed by `npm run preview`. The build includes a strict TypeScript check; `npm run typecheck` runs it separately.

To view the already-built copy in this workspace without installing Node, run `python -m http.server 4173 --bind 127.0.0.1 --directory dist` from this directory and open `http://127.0.0.1:4173/`.

## Where to make changes

| Content | Source |
| --- | --- |
| Project evidence, technical decisions, and links | [Project data](src/data/projects.ts) |
| Add original portraits, screenshots, videos, and thumbnails | [Asset guide](ASSET_GUIDE.md) · [Manual media folders](public/assets/portfolio/) |
| Email, social profiles, and CV download | [Profile links](src/data/profile.ts) |
| Hero, selected work, skills, education, and contact | [Page sections](src/sections/) |
| Site navigation, project artwork, and screenshot viewer | [Shared components](src/components/) |
| Layout, typography, and responsive styling | [Styles](src/styles/) |
| Self-hosted images, font license, CV, and social preview | [Public files](public/) |

Case studies can be linked directly using `/#project/fitnesscoach`, `/#project/eatsafe`, or `/#project/trionda`. The carousel supports drag, swipe, arrow keys, Home, and End. The screenshot viewer supports zoom, left/right arrows, and Escape.

## Deploy to Vercel later

To keep V1 online, use a separate Vercel project. When importing the Git repository rooted at `portfolio-output`, set **Root Directory** to `site-v2`. Choose the **Vite** preset, **npm ci** for installation, **npm run build** for the build command, and **dist** as the output directory. Select **Node.js 22.x**. No backend, account credentials, or application environment variables are needed.

Case-study URLs use fragments, so there are no server rewrites to configure. When Vercel supplies its system hostname at build time, the build uses it for the absolute social preview URL.
