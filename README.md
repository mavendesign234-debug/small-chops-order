# Small-Chops Order Page (v1)

A fast, mobile-first order page where customers can browse your small-chops packs in Naira (₦), fill in one quick form, and send a complete order in one WhatsApp message.

## Quick Setup (Your Content)

All your business details live in **`config.js`**:

1. **`businessName`** & **`intro`** — Your brand name and short tagline.
2. **`whatsappNumber`** — Your WhatsApp number in international format with no `+` or spaces (for example, `"2348031234567"`).
3. **`packs`** — Your 3 packs (`name`, `price` in Naira, `photo` path, and `items` list).
4. **`deliveryAreas`** — The areas you deliver to.

To swap the placeholder photos, replace the 3 files inside `assets/`:
- `assets/classic-pack.jpg`
- `assets/sharing-pack.jpg`
- `assets/party-tray.jpg`

## Running or Hosting

- **Open locally:** Double-click `index.html` in your browser, or run any static server (e.g., `python -m http.server 8000` inside this folder).
- **Host online:** Upload the folder directly to Netlify Drop, Vercel, GitHub Pages, or Cloudflare Pages—no build step required.
