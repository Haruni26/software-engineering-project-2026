# Woodland Conservation Area

A bilingual, accessible visitor website for the Woodland Conservation Area in St. Margaret's Bay, Nova Scotia. Built for CSCI 3428 as a service-learning project by Vibe Coders.

Live site: https://software-engineering-project-2026-tau.vercel.app

## Stack

React, TypeScript, Vite, Tailwind CSS, React Router, Zod. Tested with Cypress. Deployed as a static build on Vercel. There is no backend and no database.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Install

```bash
npm ci
```

Use `npm ci` rather than `npm install` so the versions in `package-lock.json` are the ones you get.

## Configure

The local contact demo requires no environment variables. To enable email drafts, copy the example environment file and set a public inbox:

```bash
cp .env.example .env
```

| Variable             | Purpose                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `VITE_CONTACT_EMAIL` | Address the contact form builds its email draft for. Without it the form runs as a local demo and shows a confirmation. |

Set the same variable in the Vercel project settings to enable email drafts on the live site. The presentation demo uses a local confirmation in place of the STPP email-draft scenario.

## Run

```bash
npm run dev      # development server on http://localhost:5173
npm run build    # type-check and produce the production build in dist/
npm run preview  # serve the production build locally
npm run lint     # ESLint over the whole project
```

## Deploy to UGDEV

Run this on UGDEV to build the version currently checked out and publish it:

```bash
cd ~/software-engineering-project-2026 && npm run build -- --base=/~group27F/ && cp -a dist/. ~/public_html/
```

To deploy the latest changes pushed to GitHub, run this from the `main` branch on UGDEV:

```bash
cd ~/software-engineering-project-2026 && git pull --ff-only origin main && npm ci && npm run build -- --base=/~group27F/ && cp -a dist/. ~/public_html/
```

Open [the UGDEV site](https://ugdev.cs-smu.ca/~group27F/) after deployment. The copy includes `public/.htaccess` from the build output. It configures Apache to serve the React app on HTML navigations and sets response headers when `mod_headers` is enabled. UGDEV must allow these directives. If Apache returns 500 after publishing, restore the previous `.htaccess` and confirm the permitted overrides with the server administrator.

## Test

Component specs live next to the code they cover (`src/**/*.cy.tsx`). End-to-end specs live in `cypress/e2e`.

```bash
npm run test:component   # Cypress component tests, headless
npm run test:e2e         # Cypress end-to-end tests, headless
npm test                 # both
npm run cypress          # open the Cypress runner
```

The end-to-end specs drive a running site, so start the dev server first in a second terminal:

```bash
VITE_CONTACT_EMAIL=woodland@example.org npm run dev
```

On Windows PowerShell:

```powershell
$env:VITE_CONTACT_EMAIL="woodland@example.org"; npm run dev
```

`cypress.config.ts` points the end-to-end suite at `http://localhost:5173`.

To test the local contact demo and presentation routes, start the dev server without `VITE_CONTACT_EMAIL` and run:

```bash
npm run test:e2e -- --spec cypress/e2e/release-smoke.cy.ts
```

### What is covered

| Spec                                              | Covers                                          |
| ------------------------------------------------- | ----------------------------------------------- |
| `src/components/button*.cy.tsx`                   | Button rendering and variants                   |
| `src/components/page-hero.cy.tsx`                 | Page hero heading and description               |
| `src/components/theme-toggle.cy.tsx`              | Display mode cycle and saved state              |
| `src/components/theme-integration.cy.tsx`         | ThemeToggle with ThemeProvider                  |
| `src/components/contact-form.cy.tsx`              | Contact form validation and focus handling      |
| `src/components/contact-integration.cy.tsx`       | ContactForm with contactSchema, draft encoding  |
| `src/schemas/contact.cy.ts`                       | Validation rules, character limits and trimming |
| `cypress/e2e/req-func-02-display-mode.cy.ts`      | REQ-FUNC-02, display mode                       |
| `cypress/e2e/req-sec-05-contact-validation.cy.ts` | REQ-SEC-05, contact form validation             |

## Security headers

`vercel.json` sets Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and Cross-Origin-Opener-Policy on every response.

These are applied by Vercel, not by the Vite dev server, so they are absent on `localhost` and no automated spec asserts on them. Check them against the deployed site instead:

```bash
curl -sS -D - -o /dev/null https://software-engineering-project-2026-tau.vercel.app/
```

`vercel.json` also rewrites unmatched paths to `index.html`, which is what lets routes such as `/trees` work when opened directly or reloaded.

## Project layout

```
src/components   shared UI components, with their component specs
src/contexts     language, theme, audio and text size providers
src/pages        one file per route
src/schemas      Zod validation schemas
cypress/e2e      end-to-end specs
public           static assets served as-is
vercel.json      response headers and the single-page-app rewrite
```
