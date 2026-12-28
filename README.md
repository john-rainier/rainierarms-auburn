# Rainier Arms Auburn

Washington Headquarters website for [auburn.rainierarms.com](https://auburn.rainierarms.com/). Auburn is Rainier Arms HQ · Est. 2005. Oklahoma City is the Flagship store.

## Store facts

- Address: 2504 Auburn Way N, Auburn, WA 98002
- Phone: (253) 218-2999
- Hours default: Monday–Saturday 10:00 AM–6:00 PM PT (Saturday closes at 6:00 PM), Sunday Closed
- Email: set in `src/lib/site-config.ts` (`STORE_EMAIL`)
- FFL transfer fees: long gun $35, pistol / handgun $75, NFA item $105 total ($80 NFA transfer fee + $25 SilencerShop Kiosk fee). SilencerShop charges dealers $25 per suppressor application, and the customer pays that kiosk fee.

Hours, phone, and the FFL transfer fee text are Sanity-editable.

## Develop

```bash
npm install
npm run dev
```

## Apply form

Copy `.env.example` and set `RESEND_API_KEY`. Applications post to `/api/apply/` and default to `jordan@rainierarms.com`. Resume emails CC `john@rainierarms.com` by default. Override the CC address with `APPLY_CC_EMAIL`, or set `APPLY_CC_EMAIL` to `none` or `false` to skip CC. If the `to` address already includes the CC recipient, the send skips the duplicate. Override the from-name and subject with `APPLY_FROM_EMAIL` and `APPLY_SUBJECT_PREFIX`.

## Sanity Studio

Editors manage store updates, photos, events, and blog posts at `/studio/`. The Studio uses Sanity project `ap78l3lq` and dataset `production` unless `NEXT_PUBLIC_SANITY_PROJECT_ID` or `NEXT_PUBLIC_SANITY_DATASET` is set.

Auburn schema types and document IDs are prefixed with `auburn` so they do not collide with OKC or Wichita documents in the shared project.

If Auburn Featured Photos or Auburn Site Settings look empty, open the **Load Live Site** tab in Studio and click **Load Current Live Photos & Settings into Studio**. That copies the current live photos and store details into Studio and never overwrites edits the team already made.

Before the team can sign in on a deployed site, add these CORS origins in the Sanity project with credentials allowed:

- `http://localhost:3000`
- the Vercel preview URL
- `https://auburn.rainierarms.com`

## Photography

Every hero, split, gallery, and inner-page image has a local default under `public/images/` and a matching Sanity Featured Photo slot. Drop the curated Auburn showroom pack and official Rainier Arms product shots onto the filenames listed in `public/images/README.md`, or replace a slot in `/studio/` and Publish.

## Google reviews

Set `GOOGLE_PLACES_API_KEY` to load live Google Places ratings and review cards on the homepage. `GOOGLE_PLACE_ID` is optional and defaults to the Auburn store (`ChIJq97t9eFYkFQR6cmVPo1gQmY`). The key stays on the server. Without the key, the homepage still shows the verified 4.8 Auburn HQ rating, crimson stars, and a fallback review carousel instead of an empty reviews block.

## Scripts

- `npm run build`
- `npx tsc --noEmit`
