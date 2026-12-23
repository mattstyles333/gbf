This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

The site is a static export (`output: "export"`) deployed on Cloudflare Pages (project `gbf`, production domain [greatbonefishing.com](https://greatbonefishing.com)).

## Booking enquiry form

The `/book/` form posts JSON to `/api/enquiry` on the same domain, where the enquiry Worker below emails it to the business. That path exists only on greatbonefishing.com, so the form does not send from `next dev` or a preview deployment.

A hidden text field named `website` catches bots: the form sends its value to the Worker, which sends no email when it is filled. The success screen (`/book/?sent=1`) is shown only after the Worker answers 200 with `ok: true`. Otherwise the visitor keeps what they typed and gets email and phone links.

## Enquiry Worker

`workers/enquiry/` is a small Cloudflare Worker on `greatbonefishing.com/api/enquiry*` that emails an enquiry through Cloudflare Email Service, from `enquiries@forms.greatbonefishing.com` with the visitor as Reply-To. The `/book/` form posts to it.

- Deployed by Workers Builds: root directory `workers/enquiry`, no build command, deploy command `npx wrangler deploy`.
- The recipient is the Worker secret `ENQUIRY_TO`. Without it the Worker answers 503 `not_configured` and sends nothing.
- Local run: put `ENQUIRY_TO=test@example.com` in `workers/enquiry/.dev.vars`, then `npm ci && npm run dev`. Email is simulated (written to a local file, not sent). Requests need `Origin: https://greatbonefishing.com`.
- Checks: `npm run typecheck` and `npx wrangler deploy --dry-run`.

## Getting Started

First, install dependencies and run the development server with Bun:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
