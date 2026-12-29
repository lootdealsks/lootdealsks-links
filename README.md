# Loot Deals KS — Reel Product Links

A very light static website (no framework, no build step) that shows every
reel and all the product links for that reel. Hosted free on GitHub Pages,
controlled entirely from GitHub.

## Files

| File | What it is |
|---|---|
| `index.html` | The website itself. You normally never edit this. |
| `data.js` | **The only file you edit** — reels, products, prices, coupons. |
| `covers/` | Reel cover images (keep them small, ~480px wide JPG). |
| `products.js` | Embedded product tile images for the seeded reels. For new reels, add `image: "covers/product1.jpg"` to each product in `data.js` instead. |

## Add a new reel (2 minutes, works from the GitHub phone app)

1. Upload the reel cover into `covers/` (e.g. `covers/myntra-eors.jpg`).
2. Open `data.js` → tap the pencil (Edit).
3. Copy any existing reel block `{ ... }`, paste it at the **top** of the
   `reels` list, and change the values: `id`, `title`, `store`, `date`,
   `cover`, `reelUrl`, `coupon`, and the `products` list.
4. Commit. The site updates in about a minute.

Each reel gets its own shareable link, e.g.
`https://<username>.github.io/lootdealsks-links/#westside-sale-under-999`
— perfect for auto-DM: send one link instead of 10 product links.

## One-time setup (GitHub Pages)

Repo → **Settings → Pages → Build and deployment → Source: Deploy from a
branch → Branch: `main`, folder `/ (root)` → Save.**
Your site goes live at `https://<username>.github.io/lootdealsks-links/`.

## Email gate ("Show more links")

Visitors see the first **3 product links free** (`freeProductCount` in
`data.js`). Tapping **Show more links** asks for their email; once entered,
all links unlock and stay unlocked on that phone for every reel.

Emails are collected into a **Google Sheet** via a small Apps Script
(`google-apps-script.gs` in this repo). One-time setup:

1. Open your **"Loot Deals KS — Email Leads"** Google Sheet.
2. **Extensions → Apps Script**, delete any existing code, paste the whole
   `google-apps-script.gs` file, Save.
3. **Deploy → New deployment → Web app**, Execute as **Me**, access
   **Anyone**. Authorize and copy the web-app URL
   (`https://script.google.com/macros/s/.../exec`).
4. Paste that URL into `emailEndpoint` at the top of `data.js` and commit.

Every unlock then appears as a row in the sheet — timestamp, email, and
which reel it came from (duplicates are skipped). Until you paste the URL,
the gate still works for visitors but emails are **not** sent anywhere.

## Notes

- Product links are the original store links (no shorteners).
- Prices are whatever you write in `data.js`; the site shows a
  "prices can change" note under every reel.
- Total page weight is a few KB plus cover images — it loads instantly
  even on slow mobile data.
