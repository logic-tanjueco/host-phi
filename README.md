# Host Phi

One-page website for Host Phi, a professional event host and organizer in Manila, Philippines. Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run lint` | Checks code style |
| `npm run typecheck` | Checks types |
| `npm run build` | Creates the production build |
| `npm run start` | Serves the production build |

## Before launch

Anything Phi still needs to confirm shows a dashed badge on the site, in production too. Each badge comes from an `isDraft: true` line in `src/content/site.ts`. Remove that line once the item is confirmed.

- [ ] Add Instagram and WhatsApp links, or leave them hidden.
- [ ] Confirm the "Meet Phi" text and the FAQ answers.
- [ ] Replace the remaining stock photos for debuts, birthdays, family events and full organizing.

## Edit the content

All text, links and photo choices are in `src/content/site.ts`.

### Contact links

Set `href` for each channel, or set it to `null` to hide the channel.

| Channel | Format |
| --- | --- |
| Messenger | `https://m.me/<page-name or profile id>` |
| Instagram | `https://ig.me/m/<username>` |
| Viber | `viber://chat?number=%2B63XXXXXXXXXX` |
| WhatsApp | `https://wa.me/63XXXXXXXXXX` |
| Phone | `tel:+63XXXXXXXXXX` (also update `detail`, the number visitors see) |

### Photos

Replace a file in `public/images/` and keep its filename. Update its `alt` text in `src/content/site.ts` to describe the new photo.

Phi's portrait is `public/images/portrait.jpg`. If you replace it, update the `alt` text in `about` inside `src/content/site.ts`.

### Testimonials

The section stays hidden until `testimonials.items` has at least one entry:

```ts
items: [{ quote: "…", name: "…", event: "Wedding, 2026" }],
```

## Deploy to Vercel

Import this repository in Vercel and keep the default settings. No environment variables are needed. Search and sharing links use the project's production address, and switch to a custom domain once you add one and redeploy.

## Credits

- Photos of Phi were supplied for this site.
- The remaining stock photos, for debuts, birthdays, family events and full organizing, are from Unsplash, under the [Unsplash License](https://unsplash.com/license). They do not show Phi or her events.
- Cormorant Garamond and Jost are under the SIL Open Font License. `src/assets/` holds a copy of Cormorant Garamond for the social preview image and site icon.
