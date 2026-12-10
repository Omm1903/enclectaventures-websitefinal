# Enclecta Ventures — website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · three.js + GSAP hero.

## Getting started

From `C:\Users\Om\Desktop\enclectaventures_website` in PowerShell, enter the app folder first:

```powershell
cd .\enclecta-new
pnpm install
pnpm dev
```

Open http://localhost:3000. Stop the server with Ctrl+C. You can also use `npm run dev` after changing into `enclecta-new`.

For a fresh clone on a machine without pnpm:

```bash
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Build check: `pnpm build` · Types: `pnpm typecheck` · Lint: `pnpm lint` · Enquiry tests: `npm run test:contact`

Stop the development server before running `pnpm build` in this checkout. Both commands write to `.next`; running them together can leave a stale chunk reference and cause a `Cannot find module './<number>.js'` error. If this happens, stop the server, remove only `enclecta-new/.next`, then start `pnpm dev` (or `npm run dev`) again.

## Project enquiry setup

The contact form sends through Resend. The confirmed recipient is `enclecta@gmail.com`. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on your verified sending domain), and `CONTACT_TO_EMAIL=enclecta@gmail.com` in the server environment. All three are required in development and production. The API returns an error if they are missing or if Resend does not confirm acceptance with a message ID. A successful response confirms provider acceptance; check the destination inbox separately before launch.

The public email links use the confirmed `enclecta@gmail.com` address by default. Set `NEXT_PUBLIC_CONTACT_EMAIL` to change it, and set `NEXT_PUBLIC_CONTACT_PHONE` or `NEXT_PUBLIC_CONTACT_ADDRESS` only when those details are confirmed. An older sample value of `hello@enclecta.com` remains hidden unless explicitly verified. Never put `RESEND_API_KEY` in a `NEXT_PUBLIC_*` variable.

## Deploy on Vercel

1. Push this project to a Git repository, including both files in `public/fonts/`.
2. Import the repository in Vercel. This Git repository's root is the Next.js app, so leave **Root Directory** at `.` and use the detected **Next.js** framework preset. If you later move the Git root to the parent folder, set **Root Directory** to `enclecta-new`. Leave the build and output settings at their defaults.
3. Add the production environment variables from `.env.example` in Vercel Project Settings. Set `NEXT_PUBLIC_SITE_URL=https://www.enclecta.in` **for Production only**; the confirmed www origin is also the production fallback when this variable is unset or invalid. Vercel sets `VERCEL_ENV=production` automatically; Preview deployments remain noindex. On other hosts, set `SITE_ENV=production` only for the live deployment. Configure the confirmed public contact details and server-only form delivery settings above. `CAREERS_TO_EMAIL` is optional.
4. Deploy, then submit a test enquiry and application and verify both emails arrive. When changing `NEXT_PUBLIC_*` variables, redeploy so the browser bundle receives the new values.

The local `.env` file is ignored by Git and is not sent to Vercel. Add the variables in Vercel's project settings. The forms return an error when the mail service is not configured.

For GA4, set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-YL0QT8SF7Q` in Vercel **Production only**. The site sends one manual page view per path on the confirmed www origin, with query strings and fragments excluded. In the GA4 web stream's Enhanced measurement settings, turn off **Page changes based on browser history events** under Page views so it cannot send a second view on client navigation. Turn off **Form interactions** if enabled; the site does not send form data to GA4. Check Realtime or DebugView after deployment.

Before announcing the site, confirm any unpublished project details and add real social profile URLs to `lib/site.ts` if you want social links displayed. The footer shows an email link only when a confirmed public email is configured.

## Git setup

```bash
git init
git branch -M main
git add .
git commit -m "chore: initialise Next.js foundation, design system and hero"
git remote add origin git@github.com:<org>/enclecta-web.git
git push -u origin main

# working branches
git checkout -b develop
git push -u origin develop
# feature work: git checkout -b feat/home-services develop
```

Suggested flow: `main` (production) ← `develop` (integration) ← `feat/*`, `fix/*`.

## Structure

```
app/
  layout.tsx          root layout: fonts, metadata, header/footer, skip link
  globals.css         design tokens, Tailwind theme, breakpoints, base styles
  page.tsx            homepage
components/
  home/               homepage-only components
    hero.tsx          mounts the WebGL intro + overlay header
    hero-scene.ts     three.js + GSAP choreography (port of the prototype)
  layout/             container, section, header, site-header, footer, logo
  ui/                 button, typography
lib/
  site.ts             nav, contact, social data
  utils.ts            cn() class joiner
public/
  images/ icons/ fonts/ brand/
```

Add a folder per page as the site grows: `components/about/`, `components/services/`, …
Anything used by two or more pages moves to `components/ui/` or `components/layout/`.

## Design system

**Colours and type are defined once, in `app/globals.css`.**

- `:root` holds raw brand values (`--brand-orange`, `--brand-navy-900`, `--base-500`, …)
  plus semantic roles (`--background`, `--foreground`, `--surface`, `--border`).
- `@theme inline` re-exports them to Tailwind, so `bg-brand-orange`,
  `text-foreground-muted`, `border-[color:var(--border)]` all work.
- Typography roles (`--type-heading`, `--type-body`, `--type-button`, …) map onto the
  two `next/font/local` variables declared in `app/layout.tsx`. Swap the font files
  there and every heading, button, card and paragraph follows — including the text
  drawn inside the WebGL hero, which reads its font from the DOM.
- The hero animation reads the palette from the same CSS variables at runtime
  (`readPalette()` in `hero-scene.ts`), so a colour change recolours the animation too.

Utility classes `.heading-font`, `.subtitle-font`, `.body-font`, `.button-font`,
`.card-font` are available for one-off overrides.

### Breakpoints

| token | width | target |
| --- | --- | --- |
| `xs` | 360px | small phones |
| `sm` | 640px | large phones |
| `md` | 768px | tablets |
| `lg` | 1024px | laptops |
| `xl` | 1280px | desktops |
| `2xl` | 1536px | large desktops |
| `3xl` | 1920px | ultra-wide |

Container width, gutters and section spacing step up at `md` and `lg` via
`--container-gutter` and `--section-space`, so layout rhythm changes in one place.

## Hero animation

`components/home/hero-scene.ts` is the prototype `enclecta-hero-16.html` ported to a
module: lid opens → hands type the headline → the laptop turns slowly so the lid
wordmark reads → camera pushes into the screen → laptop dissolves and the typed text
flies out to become the page `<h1>`, which then reveals the header.

Notes:
- The `<h1>` is real and readable by screen readers; its text is transparent because
  the visible title is rendered in WebGL at the position the `<h1>` occupies.
- `prefers-reduced-motion` jumps straight to the finished state.
- Resize is handled by a `ResizeObserver` on the hero (or `window.resize` as a fallback), so
  mobile browser-chrome changes reposition the title correctly.
- `three@0.128.0` is pinned — the scene uses the r128 API.
- If WebGL is unavailable, `hero.tsx` falls back to the plain DOM title.

## Assets

- Images go in `public/images`, rendered with `next/image` (`next.config.ts` sets
  AVIF/WebP and device sizes matching the breakpoints above).
- Icons in `public/icons`, brand files in `public/brand`.
- Fonts are self-hosted in `public/fonts` with `next/font/local` in `app/layout.tsx`.
- Remote image hosts must be added to `images.remotePatterns` before use.

## Environment variables

See `.env.example`. `NEXT_PUBLIC_*` reaches the browser; everything else stays on the
server. `lib/site.ts` hides missing or sample contact details.
