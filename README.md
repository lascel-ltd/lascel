# Lascel

The website of Lascel, a software engineering company in London. [VAYRENO](https://vayreno.co.uk) is a division of Lascel, and Lascel also builds [AssetFrame](https://www.assetframe.co.uk). It is published at https://www.lascel.com.

The site is two pages and a 404 page:

- `/`: what Lascel is, short sections on VAYRENO and AssetFrame with links to their websites, and contact.
- `/privacy/`: what the site does with visitors' information.

It is a fully static build. There is no server and no form, and nothing is loaded from another website. The font (Newsreader) is downloaded at build time and served from the site itself. Vercel Web Analytics counts visits only after a visitor agrees, and the site's one cookie remembers that answer (see "Cookies and analytics" below). A switch in the header changes between light and dark mode; if a visitor uses it, their choice is kept in local storage as `lascel_theme`.

## Tech stack

- Next.js 16 (App Router) with `output: "export"`, React 19 and TypeScript
- Tailwind CSS 4 for the CSS reset and build; the design lives in `app/globals.css`
- `next/font/google` for the self-hosted font
- `@vercel/analytics` for Vercel Web Analytics, loaded only after consent
- ESLint 9 with `eslint-config-next`
- Vercel for hosting, and GitHub Actions for the build check

## Run it locally

You need Node.js 24 or 26 (LTS) and npm.

```bash
npm ci
npm run dev
```

Then open the address `next dev` prints.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm run preview` | Serve `out/` on http://127.0.0.1:4173 the way a static host does (`PORT=5000 npm run preview` for another port) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate route types and run the TypeScript compiler |

There is no `npm start`: a static export has no Node.js server.

The site needs no environment variables. `.env.example` only says so.

## Change the contact address or add the registered details

Both live in `site.config.ts`:

- `contactEmail` is the public contact address, shown in the contact section and the privacy notice. Use a mailbox that someone reads. Set it to `null` to remove it; the contact section then sends visitors to the VAYRENO website instead.
  The privacy notice must keep a way to contact us even if the home page drops the address: it gives this address as the way to ask about personal information, and with `null` it can only point to the VAYRENO website. Keep an address here if you can.
- `registeredDetails` is `null` until the company is registered. When it is, set it to one line with the registered name, where it is registered, the company number and the registered office. The footer shows that line on every page as soon as it is set, and not before.
- `lastUpdated` is the date shown on the privacy notice and used in the sitemap. Change it whenever the privacy notice changes.

Commit and push to `main`, then publish as described below.

## How it is published

The site is hosted on Vercel, in the project `lascel` of the team that also hosts VAYRENO's sites. Vercel builds it with `next build`. Because of `output: "export"` the result is plain files, with no server code.

- **Until the repository is connected to the Vercel project**, publish by hand from a machine signed in to that Vercel team: run `npx vercel deploy --prod` in this folder. The folder is linked to the project with `npx vercel link`, which writes the git-ignored `.vercel/` folder.
- **Once the repository is connected** (Vercel project > Settings > Git, after Vercel's GitHub app is installed for the `lascel-ltd` organisation), Vercel builds and publishes every push to `main` by itself and gives every pull request a preview address.

`.github/workflows/ci.yml` runs on GitHub Actions for every pull request to `main` and every push to `main`. It installs the dependencies, then runs `npm run lint`, `npm run typecheck` and `npm run build`. It publishes nothing and uses no secrets.

`vercel.json` adds three response headers to every page: no content-type sniffing, a strict referrer policy and no framing.

### The domain

The domain's DNS is on Cloudflare. `www.lascel.com` is a `CNAME` record to the address Vercel gave for the project, and the bare domain has Vercel's two `A` records. Vercel redirects `lascel.com` to `www.lascel.com` and issues the HTTPS certificates.

- Keep these records set to **DNS only** (grey cloud), not Proxied. A proxied record puts Cloudflare between visitors and the site.
- Leave the `MX` and `TXT` records (email and domain verification) as they are.
- Keep Cloudflare's Web Analytics, Zaraz and Bot Fight Mode off for this domain, and Vercel's Speed Insights off for the project. Each can add a script or a cookie that the privacy notice does not describe.
- Keep Vercel's Web Analytics on for the project (Analytics, then Enable, in the Vercel dashboard; it takes effect from the next deployment). The site loads its script only after a visitor agrees. While it is off, the script's address answers 404 and nothing is counted.

## Cookies and analytics

The site counts visits with Vercel Web Analytics, and only after the visitor agrees.

- `app/components/consent-notice.tsx` shows a notice at the bottom of every page until the visitor answers "Accept analytics" or "No thanks". After a yes it loads `@vercel/analytics`, which is fetched only then, so before a yes and after a no nothing from the package is requested or run. It runs in production mode, so the script always comes from the site's own address: `/_vercel/insights/script.js`, or a project path that Vercel sets when it builds the site.
- `app/lib/consent.ts` keeps the answer in the site's only cookie, `lascel_consent` (`analytics=granted` or `analytics=denied`; `Max-Age` of 180 days; `Path=/`, `SameSite=Lax`, `Secure`). After 180 days the notice asks again. The site has no server, so the cookie is set from script, and Safari may delete a cookie set from script after 7 days; the notice then asks again sooner. That is why the privacy notice says the cookie lasts "up to 180 days". A browser that sends Global Privacy Control, with no answer stored, counts as a no and is not asked.
- `app/components/cookie-settings.tsx` is Cookie settings in the footer of every page. It brings the notice back so the answer can be changed. A change to no stops the analytics at once: the analytics' `beforeSend` drops every page view unless the cookie says yes.
- The privacy notice describes all of this under "Cookies and analytics" (`/privacy/#cookies`). Change it in the same commit as any change here.
- The privacy notice also says how long Vercel keeps the figures: at least the reporting window of the team's Vercel plan (one month on Hobby, 12 months on Pro, 24 months with Web Analytics Plus or on Enterprise, from Vercel's "Pricing for Web Analytics" page), and Vercel says it may keep them longer. Check that sentence if Vercel changes the windows.
- There are no Speed Insights, no custom events and no other tracker.

## How it works

- `site.config.ts` holds the values that may change: the address, contact email, registered details and the VAYRENO and AssetFrame links.
- `app/layout.tsx` is the root layout: the font, the site-wide metadata, the skip link, the header, the footer and the consent notice.
- `app/page.tsx` is the home page and its Organization structured data. `app/privacy/page.tsx` is the privacy notice. `app/not-found.tsx` is the 404 page, which the build writes to `out/404.html`; Vercel serves it for any missing path.
- `app/lib/metadata.ts` builds each page's title, description, canonical link and share cards. The share picture is `public/og.png` (1200 by 630 pixels); replace that file to change it.
- `app/robots.ts` and `app/sitemap.ts` are written to `out/robots.txt` and `out/sitemap.xml` at build time.
- `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png` are the icons, made from the existing Lascel "L" mark; Next.js adds the matching tags. `public/lascel-logo.png` is the wordmark, used as the logo in the structured data.
- `app/globals.css` holds the colours (black, white and greys, as in the logo; light and dark follow the visitor's system setting until they use the switch), the type and the layout.
- `app/lib/theme.ts` and `app/components/theme-toggle.tsx` are the light and dark switch. A tiny inline script in `app/layout.tsx` applies a stored choice before the page is drawn.
- `next.config.ts` turns on the static export, writes each page as `<path>/index.html` (`trailingSlash: true`) and serves images unoptimised, since there is no image server.
- `scripts/preview.mjs` serves `out/` locally for checking a build.

## Rules for the content

- Every statement about VAYRENO comes from VAYRENO's approved wording and must pass its claims register: no results, figures, client names, testimonials, prices, guarantees or urgency, and nothing clinical.
- AssetFrame is described only with the wording in `app/page.tsx`: no performance figures, accuracy rates, returns or advice.
- Name no other company or product.
- Keep the privacy notice true. If the site ever adds another cookie, other local storage, a form, other analytics, a resource from another website or a different host, or changes how the consent notice or the analytics work, change the notice in the same commit.
- Plain UK English, short sentences, no hype words, no em dashes.

## Project structure

```text
.
├── .github/workflows/   The build check
├── app/                 Pages, layout, metadata files, icons and styles
│   ├── components/      Header, footer, consent notice, Cookie settings, and the helper that lets addresses wrap at their dots
│   ├── lib/             Page metadata helper and the consent state
│   └── privacy/         Privacy notice
├── public/              Logo and share picture, copied into the build as they are
├── scripts/preview.mjs  Local static server for out/
├── site.config.ts       Contact address, registered details and other settings
└── AGENTS.md            Notes for AI coding assistants (CLAUDE.md points here)
```
