# SmartTech Digital Centre

A complete multi-page business website for SmartTech Digital Centre, an ICT, software, digital services, and business support centre with representatives serving Chibombo, Kabwe, Lusaka, and Ndola, Zambia.

Built with React, Vite, Tailwind CSS, Framer Motion, and React Router. All content is data-driven and easy to update without redesigning the site.

## Pages

- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Portfolio (`/portfolio`) and project detail pages (`/portfolio/:slug`)
- Promotions (`/promotions`)
- Contact and quotation form (`/contact`)
- Find My Quote (`/find-quote`)
- Admin dashboard (`/admin`)
- 404 page

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address printed in the terminal, usually `http://localhost:5173`.

Production build:

```bash
npm run build
npm run preview
```

The build output is written to `dist/`.

## Project structure

```
public/                 Static files: favicon, OG image, robots
netlify/
  functions/api.js      Netlify Functions entry point for the Express API
server/
  app.js                Express app shared by local Node and Netlify
  config.js             Environment, storage, mail, and security settings
  lib/                  Validation, storage, email, references, admin auth
  test/                 Node test suites for the API
src/
  App.jsx               Route definitions and page transitions
  index.css             Tailwind layers and shared component styles
  admin/                Protected enquiry dashboard
  data/
    site.js             Business details, navigation, WhatsApp helpers
    services.js         Eight service categories and their items
    quoteServices.js    Ten quotation services, budgets, and statuses
    projects.js         Portfolio entries
    promotions.js       Offers, packages, and WhatsApp messages
  components/
    layout/             Navbar, footer, logo, floating WhatsApp button
    quote/              Quotation form and confirmation screen
    ui/                 Buttons, bubbles, headings, page hero, reveal animation
    cards/              Service, category, project, and promotion cards
    sections/           Coverage, representative selector, team, and call-to-action
    visuals/            Zambia map illustration and preview fallback
  assets/
    projects/           Project screenshots used as portfolio covers
    team/               Team portraits
  pages/                One file per page
  lib/
    PageMeta.jsx        Per-page title, description, canonical, and OG tags
    enquiryApi.js       Client helpers for enquiries and admin requests
```

## Editing content

### Business details and WhatsApp

Edit `src/data/site.js`:

- `whatsappNumber`: international format without the plus sign or spaces.
- `whatsappLabel`: the visible button label, currently "Chat with us on WhatsApp".
- `email` and `emailHref`.
- `location` and `coverage`.
- `whatsappLink(message)` builds every WhatsApp link on the site.

The phone number is never rendered as visible text. All WhatsApp buttons and links are generated from `whatsappNumber`.

### Services

Edit `src/data/services.js`. Each category has:

- `id`: used for anchor links such as `/services#web`.
- `title`, `blurb`, `items`, and an `icon` from `lucide-react`.
- Optional `note` for a disclaimer shown inside the category card.

The `featuredServices` export controls which six cards appear on the homepage.

### Portfolio

Edit `src/data/projects.js`. Each project has:

- `slug`: URL segment for the detail page.
- `title`, `category`, `summary`, `description` (array of paragraphs), `scope` (array), and `tags`.
- `service`: prefills the contact form service when a visitor clicks "Start a similar project".
- `cover`: path to the project screenshot in `src/assets/projects/`.

Only projects with a genuine screenshot are listed. Add the image to `src/assets/projects/`, import it at the top of `projects.js`, and set it as `cover`.

### Promotions

Edit `src/data/promotions.js`. Each promotion supports:

- `title`, `tag`, `description`, `includes`, `price`, `discount`, `validity`, and `message`.
- `featured`: marks the offer shown in the large banner and on the homepage.
- `note`: optional small print, for example a government-service disclaimer.

No prices or discounts are invented in the current data. All offers say "Quotation on request" until real prices are supplied.

### Social links

The footer currently links to WhatsApp and email only, because no other social profiles were confirmed. If official profiles are available, add them to the footer in `src/components/layout/Footer.jsx` and update the structured data in `index.html` if appropriate.

## Contact and quotations

`/contact` contains the quotation form. Visitors choose one or more of the ten SmartTech services, describe their requirements, set an optional budget and date, and attach one reference file. The form validates required fields, email, phone number, dates, and file type and size before sending.

Submissions go to `POST /api/enquiries`. The server validates every field again, stores the enquiry, sends a notification to the SmartTech inbox, sends a confirmation to the client, and returns a reference number such as `ST-20261127-J70SN`. The confirmation screen and the client email both offer a WhatsApp handoff prefilled with the enquiry details.

### Find My Quote

`/find-quote` lets a client look up a submitted quote using the reference code and the email or phone number used on the request. The lookup goes to `POST /api/quotes/lookup`. The server normalizes the reference code so lowercase letters and extra spaces still work, verifies the contact against the stored record, and returns only the client-safe fields: services, project title, description, budget range, preferred completion, total amount, payment terms, and current status. Internal notes, the activity trail, contact details, attachments, and email delivery records are never returned. A wrong code and a wrong contact both receive the same generic message, and searches are rate limited.

A client can copy the reference from the confirmation screen, the result card, or the confirmation email. The confirmation screen and email also link to the lookup page with the code prefilled.

The backend lives in `server/` and is reused by two hosts:

- `server/index.js` runs a local Node server on port 3001 and serves the built site.
- `netlify/functions/api.js` wraps the same Express app for Netlify Functions.

### Local full stack

```bash
npm install
npm run build
npm start
```

Open `http://localhost:3001`. Enquiries are written to `server/data/`, and emails are written as `.eml` files to `server/data/outbox` because no SMTP server is configured locally. Open any `.eml` file to inspect exactly what the client and SmartTech would receive.

For frontend hot reload with the API running, use two terminals:

```bash
npm run dev:api
npm run dev
```

Vite proxies `/api` to port 3001.

### Admin dashboard

Visit `/admin`. The dashboard is separate from the public site and is protected by a signed, HttpOnly session cookie. It lists enquiries with status filters and search, shows client contacts, services, descriptions, attachments, budget, dates, and email delivery status, and lets an administrator:

- Change status: New, Reviewing, Quoted, In Progress, Completed, Rejected.
- Set or clear a follow-up date.
- Set the quotation amount and payment terms shown to the client on Find My Quote.
- Add internal notes that clients never see.
- Download client attachments through an authenticated route.
- Resend the notification and confirmation emails.
- Review a full activity trail for every change.

The dashboard supports several administrator accounts. Locally they are stored with scrypt password hashes in `server/data/admins.json`. In production, set `ADMIN_ACCOUNTS` to a JSON array of accounts, for example:

```json
[
  { "name": "Danny Mwansa", "email": "danny@smarttech.com", "password": "set-a-strong-password" },
  { "name": "Brian Mwape", "email": "brian@smarttech.com", "password": "set-a-strong-password" }
]
```

Passwords are hashed in memory at boot and never returned by the API. Pre-hashed entries with `salt` and `hash` are also accepted. The older single-account `ADMIN_EMAIL` and `ADMIN_PASSWORD` variables still work when set. Each status change, note, follow-up and resend is recorded against the signed-in administrator's name. Give each person their own password before going live, so access can be revoked one account at a time.

### Automated tests

```bash
npm run test:api
```

The suite covers required-field validation, the two-second submission trap, the honeypot, unsupported and oversized attachments, duplicate submissions, email generation, admin authentication, tampered cookies, login throttling, submission rate limiting, status updates, notes, follow-up dates, attachment downloads, resends, logout, quote lookup, reference-code normalization, contact verification, private-field exclusion, generic not-found responses, and lookup throttling.

### Deployment

The public site can be hosted as static files, but the enquiry system cannot. Form submissions, file storage, and email need the API function. Netlify supports all four requirements:

| Requirement | Netlify feature used |
| --- | --- |
| Backend API | Netlify Functions, `netlify/functions/api.js` |
| Data storage | Netlify Blobs, automatic in production |
| File uploads | Netlify Blobs with a 4 MB per-file limit |
| Email | SMTP through Nodemailer, configured by environment variables |

Deploy with the Netlify CLI rather than drag and drop, because drag and drop only uploads `dist/` and leaves the functions behind:

```bash
npm install -g netlify-cli
netlify login
netlify link
netlify deploy --build --prod
```

Set these environment variables in Netlify before the first production deploy:

- `NOTIFY_EMAIL`: inbox that receives every enquiry.
- `SESSION_SECRET`: signs the admin session cookie. Use a long random secret.
- `ADMIN_ACCOUNTS`: JSON array of dashboard accounts, each with `name`, `email` and `password`. Alternatively set a single `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- `PUBLIC_SITE_URL`: the live site address, used in email links.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`: sending account. For Gmail use an app password, not the normal account password.

Without SMTP variables in production, enquiries are still stored and visible in the dashboard, but emails are reported as not sent. The confirmation screen tells the client to continue on WhatsApp in that case.

After deploying, verify the backend rather than assuming it works:

1. Open `https://your-site/api/health`. It should return `ok: true`, `storage: "netlify-blobs"`, `emailConfigured: true`, and `adminConfigured: true`.
2. Submit a real test enquiry with a small attachment from the live site.
3. Confirm the SmartTech inbox received the notification with the attachment, and the test address received the confirmation.
4. Sign in at `/admin`, open the enquiry, download the attachment, and mark the test record as Rejected so it does not stay in the active queue.

If `emailConfigured` is false, the SMTP variables are missing or incomplete. If `storage` is not `netlify-blobs`, the function is not running with a Netlify Blobs context and records will not persist between invocations.

`server/data/` is only used for local development and is ignored by Git. In production, records and files live in Netlify Blobs.

## Accessibility and performance

- All pages use semantic headings, labelled form fields, visible focus styles, and a skip link.
- Animations respect `prefers-reduced-motion`.
- Illustrations are inline SVG, so there are no heavy image downloads.
- Each page sets its own title, description, canonical URL, and Open Graph metadata at runtime.

## Notes on claims

The website avoids invented statistics, awards, testimonials, certifications, client names, physical offices, and branch addresses. SmartTech is described as having representatives serving Chibombo, Kabwe, Lusaka, and Ndola, with remote service across Zambia. Application assistance for PACRA, TPIN, ZEMA, ECZ, and similar platforms is clearly labelled as assistance only, not as a government service.
