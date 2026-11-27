<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# This repository

- The site is a static export (`output: "export"` in `next.config.ts`) hosted on Vercel as plain files. Do not add anything that needs a server: API routes, Server Actions, proxy, rewrites, redirects, headers, cookies or the default image loader. Route handlers need `export const dynamic = "force-static"`.
- Settings the owner changes (contact address, registered company details) live in `site.config.ts`. Never invent a registered name, company number, address, email or phone number.
- Statements about VAYRENO must use VAYRENO's approved wording and pass its claims register. Lascel is described as the operating company for VAYRENO and AssetFrame (owner, 27 Nov 2026), the same wording as VAYRENO's site, AssetFrame's site and LinkedIn.
- AssetFrame is Lascel's other product (owner, 27 Nov 2026). Describe it only with the wording in `app/page.tsx` (its sources are listed there): no performance figures, accuracy rates, returns or advice, and keep "It is not personal advice."
- No other company or product is named. The site may say that more products are planned, and nothing more about them: no name, description or date until the owner supplies the wording.
- The privacy page states that the site sets one cookie (`lascel_consent`, the visitor's answer about analytics, kept for up to 180 days, which Safari may delete after 7 days), stores the visitor's light or dark choice in local storage (`lascel_theme`) only if they use the switch, runs Vercel Web Analytics only after the visitor agrees, says how long Vercel keeps the figures (the reporting windows on Vercel's "Pricing for Web Analytics" page), loads nothing from other websites and has no forms. Keep that true, or change the page in the same commit.
- Colours are the logo's: black, white and greys only, in `app/globals.css`. Links stay underlined, since no colour marks them.
- Analytics loads only after consent. `@vercel/analytics` is imported only by the dynamic import in `app/components/consent-notice.tsx`; the cookie and the Global Privacy Control rule live in `app/lib/consent.ts`. Add no other tracker, cookie, Speed Insights, custom event or script from another website.
- Before handing work back: `npm run lint`, `npm run typecheck` and `npm run build`, then `npm run preview` to check `out/`.
