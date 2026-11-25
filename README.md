# Lantern Street Coffee: Astro coffee shop website template

A cafe website for a coffee shop with two locations and a small roastery: menu, hours with an open-now line, locations, the coffees on the roastery shelf, events and an order-ahead button. Static, fast, and no server needed.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-coffee-shop)

## What's included

- Home page with a drawn coffee bag and its roast label, today's opening times for each cafe, menu highlights, the story, the roastery shelf and upcoming events
- Open now: each cafe's line ("Open until 5 pm", "Opens today at 6:30 am") is worked out in the visitor's browser from the hours in the data file, in the cafe's own time zone
- Menu page (espresso, filter, tea, pastries) with sizes, prices and dietary marks
- Locations page with a drawn street map per cafe, address, directions link and a full week of hours with today highlighted
- Roastery page with every coffee on the shelf (origin, producer, process, altitude, tasting notes, price and a hand-stamped roast date), the story, and a wholesale inquiry form
- Events page grouped by month, with "Save a place" links for paid events
- An "Order ahead" button in the header and hero once you set your ordering link
- Structured data (schema.org), Open Graph tags, sitemap, robots.txt, favicon and a 404 page
- Responsive down to 360px, keyboard friendly, reduced motion respected
- Illustrations are SVG drawn in code, so there are no photos to license

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview
```

## Make it yours

- **Content:** everything is in `src/data/site.ts`: the cafe name, locations with addresses, phone numbers and hours, the menu, the coffees and their roast dates, the story and events.
- **Order ahead:** set `PUBLIC_ORDER_URL` to your ordering page (Square, Toast, Shopify or similar), or put it in `orderUrl` in `src/data/site.ts`. With no link set, the Order ahead buttons are hidden and the menu and hours show as usual.
- **Wholesale form:** set `PUBLIC_FORM_ENDPOINT` to a form endpoint from Formspree, Basin, a Supabase function or similar. The form sends `name`, `email`, `business`, `volume` and `message` as form data. With no endpoint set, the form shows a short note and opens the visitor's email app addressed to the wholesale email in `src/data/site.ts`.
- **Site address:** set `SITE_URL` (for example `https://www.lanternstreetcoffee.com`) so the sitemap, canonical links and social previews use your domain.
- **Colors and fonts:** colors are CSS variables at the top of `src/styles/global.css`. Fonts are Gloock for large headlines and Rethink Sans for everything else, self-hosted with Fontsource and imported in `src/layouts/Base.astro`.
- **Social preview image:** replace `public/og.png` (1200 x 630).

Environment variables are read at build time. Locally, put them in `.env` (see `.env.example`):

```bash
PUBLIC_ORDER_URL=https://order.example.com/lantern-street
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-id
SITE_URL=https://www.lanternstreetcoffee.com
```

## Deploy

Click the Deploy button above, or push your own copy to GitHub and connect it in the Cloudzyro console. Add the environment variables in your site's settings. The build command is `pnpm build` and the output folder is `dist/`, a plain static site.

## Stack

- Astro 7 (static output)
- @astrojs/sitemap
- Fontsource (Gloock, Rethink Sans)
- TypeScript, plain CSS

MIT licensed. See [LICENSE](./LICENSE).
