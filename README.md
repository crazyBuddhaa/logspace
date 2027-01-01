# Logspace — VPN Gallery Marketplace (scaffold)

A preliminary Next.js App Router scaffold for a VPN-subscription catalogue, using an editorial photographic archive layout and flip-to-reveal listing cards.

## Included
- Responsive landing page and VPN collection grid
- 3D flip cards (click/tap; hover only adds a subtle image treatment)
- Sample listing data for four VPN providers
- Intro, collection, trust note and footer sections
- Reduced-motion support
- `.env.example` placeholder for a future Supabase connection

## Not included yet
- Authentication, customer accounts or admin dashboard
- Supabase schema/client integration
- Checkout, payment verification, fulfilment or refunds
- Live inventory, provider APIs or automated subscription provisioning
- Final brand identity, approved product artwork, legal copy or provider authorisations

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## First setup tasks
1. Replace the provisional contact address (`hello@example.com`).
2. Replace the remote landscape placeholders with owned/licensed artwork and approved provider marks.
3. Confirm each VPN provider permits the intended resale/distribution/transfer model before publishing a listing.
4. Add Supabase only after the catalogue fields and fulfilment model are confirmed.
5. Connect a Nigerian-supported payment provider after merchant eligibility and settlement requirements are checked.

## Product data
The sample catalogue is currently defined in `app/page.tsx` as `listings`. Move it into a typed data module or database when the catalogue backend is introduced.

## Design reference
This is an original implementation of the requested photographic-archive / flip-card direction. It does not copy Lost Memories source code, text, or proprietary image assets.
