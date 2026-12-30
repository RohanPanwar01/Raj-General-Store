# Raj General Store — React + Tailwind CSS

Responsive storefront converted from the supplied HTML. Product cards are loaded from a Google Sheet CSV feed; checkout opens WhatsApp with customer details and cart lines.

## Run locally
1. Install Node.js 18+.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_GOOGLE_SHEET_CSV_URL` to your published Google Sheet CSV URL (steps below).
5. Run `npm run dev`; create production files with `npm run build`.

## Google Sheets product catalogue
Create a Google Sheet with these exact header names in row 1:

| id | name | category | price | emoji | image |
|---|---|---|---:|---|---|
| 1 | DOMS Zylone Pen | Pens | 10 | 🖊️ | |
| 2 | Shape Notebook | Copies | 30 | 📓 | https://example.com/product.jpg |

- `id`, `name`, `category`, and `price` are required. `emoji` and `image` are optional.
- In Google Sheets choose **File → Share → Publish to web**.
- Select the product sheet/tab, choose **Comma-separated values (.csv)**, and publish.
- Copy the published CSV URL into `.env` as `VITE_GOOGLE_SHEET_CSV_URL=...`.
- Restart the dev server after changing `.env`. For a deployed site, add the same variable in your hosting provider's environment settings and redeploy.
- The sheet must be publicly published for this browser-only setup. Do not put private customer data or secrets in the sheet.
- The built-in sample catalogue is used only when no sheet URL is configured. If a configured sheet fails to load, the page displays an error instead of silently showing stale sample products.

## WhatsApp orders
Store WhatsApp destination is currently `917489522034` (country code + number, no plus sign), carried over from the supplied HTML. Change `STORE_NUMBER` in `src/App.jsx` if needed. Orders are not silently submitted to a server: the customer reviews/sends the prefilled order in WhatsApp.

## Project structure
- `src/components/` — Header, Hero, Categories, Products, Wholesale, CartDrawer, Footer
- `src/data/products.js` — Google Sheets CSV fetch and parsing
- `src/App.jsx` — cart, filtering, and WhatsApp order flow
