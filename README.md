# A+ Computers

A responsive demo storefront built with Next.js. The app uses Next's static
export, so Cloudflare Pages can serve it as static assets without a Next.js
server or Pages Functions.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Cloudflare Pages

This project is configured to export the site to `out/`.

For a Cloudflare Pages Git deployment, use:

- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Root directory:** `/`

For a command-line deployment, authenticate with Cloudflare and create the
Pages project once, then deploy:

```bash
npx wrangler login
npx wrangler pages project create aplus-computers
npm run deploy
```

To preview the exported site locally:

```bash
npm run build
npm run pages:dev
```

The storefront is a front-end demo: search, category filters, and the bag work
in the browser, but no real orders or payments are processed.
