# BST Arabia

A complete BST Arabia digital economy, inter-trade, investment, logistics, FinTech, innovation, entrepreneurship, summit, awards, marketplace, and CMS portal built with Next.js App Router, TypeScript, Tailwind CSS, Prisma, PostgreSQL, protected admin authentication, API routes, SEO metadata, optimized images, and bilingual English/Arabic UI support.

## Getting Started

Install dependencies:

```bash
npm install
```

Generate Prisma client:

```bash
npm run prisma:generate
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run prisma:generate
npm run prisma:migrate
npm run build
npm run start
```

## cPanel Hosting

Use the cPanel **Setup Node.js App** feature for the full production site. This is required because BST Arabia uses API routes, Prisma, admin login, contact forms, newsletter capture, subscriptions, and database-backed CMS workflows.

Recommended cPanel settings:

- **Node.js version:** 20.x or newer
- **Application mode:** Production
- **Application root:** the uploaded project folder
- **Application URL:** your domain or subdomain
- **Application startup file:** `app.js`
- **Passenger app env:** `production`

Upload these project files to cPanel, excluding ignored folders such as `node_modules`, `.next`, `.tools`, and `.env`.

In cPanel Terminal or SSH, run:

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run build
```

Then restart the Node.js app from cPanel. The cPanel runtime will start the site through:

```bash
node app.js
```

Important cPanel environment variables:

- `NODE_ENV=production`
- `PORT` is usually provided automatically by cPanel
- `DATABASE_URL`
- `AUTH_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD_HASH`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GA_ID` if analytics is enabled

Plain `public_html` static hosting is not recommended for this version because backend forms, admin CMS, subscriptions, and database features would not work.

## Deployment Checklist

1. Copy `.env.example` to `.env` and set real production values.
2. Set `DATABASE_URL` to a production PostgreSQL database.
3. Set `NEXT_PUBLIC_SITE_URL` to the live domain for canonical and Open Graph URLs.
4. Set the real legal company name, email, phone, and address.
5. Generate a strong `AUTH_SECRET`.
6. Set `ADMIN_EMAIL` and a bcrypt `ADMIN_PASSWORD_HASH`.
7. Run `npm run prisma:migrate` during deployment.
8. Configure `NEXT_PUBLIC_GA_ID` only after analytics consent/legal review.
9. Have counsel review `/privacy-policy`, `/terms`, and `/cookie-policy` before public launch.

## Structure

- `src/app` - App Router pages, legal pages, admin page, and SEO metadata
- `src/app/api` - Contact, newsletter, RFQ, product, logistics, partner, and admin API routes
- `src/components` - Reusable UI, admin, analytics, consent, and form components
- `src/data` - Starter content for products, projects, events, sectors, partners, and articles
- `src/lib` - Environment config, Prisma client, validation, security, submissions, and helpers
- `prisma/schema.prisma` - Production PostgreSQL schema
- `public/og-bst-arabia-platform.svg` - Local Open Graph image asset

## Admin CMS

Visit `/admin` after setting `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, and `DATABASE_URL`.

The admin workflow supports:

- Products
- Projects
- Articles
- Events
- Partners
- Submissions
- Newsletter subscribers
- Subscription intents
- Investment categories and gated investment opportunities

## Notes

Forms submit to real API routes and persist to the configured database. The public site still includes curated starter content so the investor/demo experience works before CMS content is populated.
