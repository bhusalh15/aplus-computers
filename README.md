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

This project uses Next.js static export, which writes the deployable site to
`out/`. It does not need a Next.js server or Cloudflare Worker.

**Important:** this is a Cloudflare **Pages** project, not a Workers script.
The `wrangler deploy` command is for Workers and will fail with a missing
entry-point error for this static Next.js app. Do not use it as the deploy
command.

To connect the GitHub repository to Cloudflare Pages:

1. In Cloudflare, open **Workers & Pages** → **Create application** → **Pages**
   → **Import an existing Git repository**, then select this repository.
2. Choose **Next.js (Static HTML Export)** as the framework preset.
3. Use these build settings:
   - **Production branch:** `main`
   - **Build command:** `npx next build` (or `npm run build`)
   - **Build output directory:** `out`
   - **Root directory:** `/` (the repository root)
4. Save and deploy. Cloudflare will build and publish the site on pushes to the
   production branch, and create preview deployments for pull requests.

The Wrangler configuration also points to `out/`, so local Pages development
and manual Pages deploys use the same output directory.

For a command-line deployment, authenticate with Cloudflare and create the
Pages project once, then deploy:

```bash
npx wrangler login
npx wrangler pages project create aplus-computers
npm run pages:deploy
```

To preview the exported site locally:

```bash
npm run build
npm run pages:dev
```

The storefront is a front-end demo: search, category filters, and the bag work
in the browser, but no real orders or payments are processed.

## Admin product catalogue

The private admin panel is available at `/admin/`. It uses Firebase
Authentication to sign in and Firestore to save products in the `products`
collection. Access is checked against an admin UID document in Firestore, and
the Firestore rules—not just the page UI—restrict product reads and writes.

### One-time Firebase setup

1. In Firebase Console, enable **Authentication → Email/Password** and add your
   own user from the **Users** tab. There is no public sign-up form. Add your
   deployed site domain under **Authentication → Settings → Authorized
   domains** if it is not already listed.
2. Create or enable **Cloud Firestore** for the project.
3. Publish the rules from [`firestore.rules`](./firestore.rules) in
   **Firestore Database → Rules**.
4. In **Authentication → Users**, copy your account's UID. In **Firestore
   Database → Data**, create a document in the `admins` collection with that UID
   as the document ID (for example, `admins/your-auth-uid`). Add a field such as
   `enabled: true`. Admin documents cannot be created or changed by the website.
5. Open `/admin/` and sign in with that account.

Only a UID with a matching `admins/{uid}` document can read the catalogue or add
products. Product details include name, category, price, stock quantity,
description, and an optional product image. The Firebase web config in
`app/firebase_config.ts` is client configuration, not a private service-account
key; keep Firestore rules published to protect the data.

### Product image library

Product photos are static files in `public/images/products/`, not Firebase
Storage uploads. They are copied into the static site build and hosted by
Cloudflare Pages with the rest of the site. The admin image picker shows a
preview of each committed photo and saves its site path (for example
`/images/products/demo-laptop.svg`) in the Firestore product record.

To add another image, put the optimized image file in that folder and add its
path, display name, category, and alt text to
[`app/admin/product-image-library.ts`](./app/admin/product-image-library.ts).
Commit and deploy the change for it to appear in the picker. This avoids
Firebase Storage, but image files cannot be uploaded to the repository directly
from the live admin panel.
