# Great Bone Fishing

Next.js 16 static export with Tailwind CSS 4, shadcn/ui and Bun.
Shared facts, contact details, offers and proposed changes live in `lib/site.ts`.

## Development and hosting

Run `bun install` and `bun dev` to work locally at http://localhost:3000.
`npm run build` runs the `prebuild` image pipeline (`scripts/optimize-images.mjs`)
before Next.js exports the site to `out/`.

Cloudflare Pages serves two branches:

| Project | Branch | Domain |
| --- | --- | --- |
| `gbf` | `main` | https://greatbonefishing.com |
| `gbf-v2` | `v2` | https://new.greatbonefishing.com |

`public/_headers` sets `X-Robots-Tag: noindex, nofollow` on the new subdomain.
Keep canonical URLs and `sitemap.xml` on https://greatbonefishing.com/ with trailing slashes.

## Booking enquiry form

`/book/` posts JSON to https://api.web3forms.com/submit. Subjects start with
`[new site]`. The Web3Forms access key determines the recipient.

1. Create and activate a [Web3Forms key](https://web3forms.com) for GreatBonefishing@gmail.com.
2. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the target Pages project and environment.
3. Redeploy and confirm a test enquiry arrives in that mailbox.

The hidden `website` field silently discards submissions with a non-blank value.
Otherwise the form shows `/book/?sent=1` only after Web3Forms returns `success: true`.
If the key is missing, visitors can use email or phone instead.

## Chat launcher

Chatwoot is off by default. Set both `NEXT_PUBLIC_CHATWOOT_BASE_URL` and
`NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN` to enable the launcher.

All `NEXT_PUBLIC_*` values are embedded at build time. Rebuild after changes.
For local development, copy `.env.example` to `.env.local` and restart `bun dev`.
