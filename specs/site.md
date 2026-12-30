# Requirements and acceptance criteria: agency-healthcare-web

What this site must do, and how to see that it does. Taken on 2026-12-31 from `PRODUCT.md` and from the behaviour that the
tests already hold; it adds no new promise. A named test checks the main part of its criterion, not every word of it. What the site is, for whom and what it must not claim: `PRODUCT.md`.

## Acceptance criteria

### AC-01 Home page

- **Given / when:** A visitor opens `/`.
- **Then:** The page shows the promise, the offer, its scope and the readiness note that belongs to the site's status.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the agency promise, offer, scope and the no-lead-form notice"

### AC-02 Service page

- **Given / when:** A visitor follows the service link.
- **Then:** The page lists the workflow, the deliverables, the evidence boundary and the readiness gate, and carries its structured data.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the workflow, deliverables, evidence boundary and readiness gate"

### AC-03 One service only

- **Given / when:** A visitor opens a service address that does not exist.
- **Then:** `/services/` lists one service, the export holds its one page, and any other address below `/services/` is not a page of this site.
- **Checked by:**
  - `tests/pseo.test.ts`: "prerenders exactly the one service slug and nothing else"
  - `tests/pseo.test.ts`: "calls notFound() for an unknown slug"

### AC-04 Way back

- **Given / when:** A visitor opens an unknown address.
- **Then:** The 404 page is readable Thai and links back home.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the Thai not-found copy"

### AC-05 No data collected

- **Given / when:** A visitor looks for a way to send data.
- **Then:** This site has no form and stores nothing, and the page says how matters stand; where it takes inquiries, one link leads out to the approved form.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the agency promise, offer, scope and the no-lead-form notice"
  - `tests/home.test.tsx`: "lists the one service card and says there is no inquiry intake"
- **Not caught by a test:** a form added later. Look for one by hand in the review.

### AC-06 Kept out of search

- **Given / when:** The site is built without a public address, or without `NEXT_PUBLIC_SITE_INDEXABLE=true`.
- **Then:** Pages are noindex, robots closes the site to search crawlers (link-preview bots may still fetch the card) and the sitemap is empty.
- **Checked by:**
  - `tests/home.test.tsx`: "is noindex by default and renders Thai html with a skip link"
  - `tests/site.test.ts`: "stays noindex without an approved public URL and explicit flag"
  - `tests/seo-routes.test.ts`: "disallow search crawlers and list nothing by default (noindex build), but let link-preview bots fetch the social card"
  - `tests/seo-routes.test.ts`: "stay closed when only the URL is set"

### AC-07 Opened to search on purpose

- **Given / when:** The owner approved the address and both settings are given.
- **Then:** Search crawlers are allowed, training crawlers stay out, and the sitemap lists the real pages. An address with a query, fragment or credentials is refused. The code checks the form of the address, not the approval: that stays with the owner.
- **Checked by:**
  - `tests/seo-routes.test.ts`: "puts the training-crawler rule first and leaves search engines and AI assistants out of it"
  - `tests/seo-routes.test.ts`: "open up and list the canonical (trailing-slash) pages only when approved"
  - `tests/site.test.ts`: "rejects base URLs whose query, fragment or credentials would leak into canonical links"

### AC-08 Link preview

- **Given / when:** Someone shares a link.
- **Then:** The preview picture is a 1200x630 PNG drawn from the current text. With no public address set, its link is the https production address.
- **Checked by:**
  - `tests/opengraph.test.tsx`: "is a committed 1200x630 PNG in public/, not a route handler (AGENTS.md: no API routes)"
  - `tests/opengraph.test.tsx`: "was drawn from the current site data (title, world, scope, colours, domain): else run node scripts/og.mjs"
  - `tests/opengraph.test.tsx`: "points og:image and twitter:image at an absolute https .png on the site's own domain without NEXT_PUBLIC_SITE_URL"

### AC-09 Error reports

- **Given / when:** The page fails in a browser.
- **Then:** With no Sentry address nothing is sent. With one, only errors go out, and user, request data, breadcrumbs and query strings in addresses are removed first. Free text inside an error message is not searched for personal data, so messages must not contain any.
- **Checked by:**
  - `tests/sentry.test.ts`: "Sentry stays disabled when no DSN is configured"
  - `tests/sentry.test.ts`: "Sentry reports errors only: no PII, tracing, trace headers or breadcrumbs"
  - `tests/sentry.test.ts`: "scrubEvent drops request data, user, breadcrumbs and extra context"
  - `tests/sentry.test.ts`: "strips query strings from URLs in the exception message, frames and debug images"

### AC-10 Keyboard

- **Given / when:** A visitor uses only the keyboard.
- **Then:** Tab reaches the main links and Enter opens them.
- **Checked by:** no automated test yet; look at it by hand before a release.

### AC-11 Visible focus

- **Given / when:** A visitor moves through the page with Tab.
- **Then:** The colour of the focus ring stands out from the page background by 3:1 or more.
- **Checked by:**
  - `tests/ux-floor.test.tsx`: "draws the focus ring at 3:1 or more on the page background"

## Done when

1. `npm run lint`, `npm run typecheck`, `npm test` and `npm run check` pass, and so does CI on the pull request.
2. Every criterion above still holds. A change of behaviour changes its criterion and its test in the same pull request.
3. After the merge the live address in `PRODUCT.md` answers 200 and shows the change.
