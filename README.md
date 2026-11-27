# SmartTech Digital Centre

A complete multi-page business website for SmartTech Digital Centre, an ICT, software, digital services, and business support centre based at Chibombo Turn Off, Zambia.

Built with React, Vite, Tailwind CSS, Framer Motion, and React Router. All content is data-driven and easy to update without redesigning the site.

## Pages

- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Portfolio (`/portfolio`) and project detail pages (`/portfolio/:slug`)
- Promotions (`/promotions`)
- Contact and quotation form (`/contact`)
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
public/                 Static files: favicon, OG image, Netlify redirects
src/
  App.jsx               Route definitions and page transitions
  index.css             Tailwind layers and shared component styles
  data/
    site.js             Business details, navigation, WhatsApp helpers
    services.js         Eight service categories and their items
    projects.js         Portfolio entries
    promotions.js       Offers, packages, and WhatsApp messages
  components/
    layout/             Navbar, footer, logo, floating WhatsApp button
    ui/                 Buttons, bubbles, headings, page hero, reveal animation
    cards/              Service, category, project, and promotion cards
    sections/           Coverage, representative selector, team, and call-to-action
    visuals/            Zambia map illustration and preview fallback
  assets/
    projects/           Project screenshots used as portfolio covers
    team/               Team portraits
  pages/                One file per page
  lib/PageMeta.jsx      Per-page title, description, canonical, and OG tags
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

## Contact form

The form validates name, phone, service, and project description. On submit it builds a formatted message and opens WhatsApp with the details ready to send. If the WhatsApp window is blocked, the success panel offers a second WhatsApp link and a prefilled email link.

No data is sent to a server. To connect a real email or CRM backend later, replace `handleSubmit` in `src/pages/Contact.jsx`.

## Deployment

The site is a static single-page application. Deploy the `dist/` folder to any static host.

Netlify is preconfigured:

- `public/_redirects` sends all routes to `index.html`.
- Build command: `npm run build`
- Publish directory: `dist`

For Vercel, add a rewrite of all paths to `/index.html`. For Apache or Nginx, enable a single-page application fallback to `index.html`.

## Accessibility and performance

- All pages use semantic headings, labelled form fields, visible focus styles, and a skip link.
- Animations respect `prefers-reduced-motion`.
- Illustrations are inline SVG, so there are no heavy image downloads.
- Each page sets its own title, description, canonical URL, and Open Graph metadata at runtime.

## Notes on claims

The website avoids invented statistics, awards, testimonials, certifications, client names, and branch locations. SmartTech is described as based in Chibombo with remote service across Zambia. Application assistance for PACRA, TPIN, ZEMA, ECZ, and similar platforms is clearly labelled as assistance only, not as a government service.
