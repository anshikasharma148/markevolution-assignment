# Maysar Naturals — Ayurvedic E-commerce (Frontend)

Static multi-page storefront for **Maysar Naturals**, replicating the Crookeries/Homeline eco-premium layout with Ayurvedic branding.

## Quick start

```bash
# Option 1: VS Code Live Server extension — open index.html

# Option 2: npx serve
npx serve .
# Visit http://localhost:3000
```

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| Shop | `shop.html` |
| Product detail | `product.html?id=<slug>` |
| Cart | `cart.html` |
| Checkout (UI only) | `checkout.html` |
| Login / Signup | `login.html`, `signup.html` |
| About / Contact | `about.html`, `contact.html` |
| Privacy / Terms | `privacy.html`, `terms.html` |

## Brand colors

- Black `#000000`
- Gold `#C5A059`
- Olive `#3B4D2B`
- Forest CTA `#1D4D3F`
- Cream `#F9F8F3`

## Cart

Uses `localStorage` key `maysar_cart`. Add to cart from home, shop, or product pages.

## Replace placeholders

1. **Logo:** Replace `assets/images/logo.png` (transparent PNG recommended; site adds a light cream pad for contrast on hero/footer)
2. **Products:** Edit `js/data.js` — prices, images, descriptions
3. **Hero/gallery:** Update image URLs in `data.js`

## Phase 2 (backend — not implemented)

HTML includes hooks for:

- `POST /api/auth/login`, `/api/products`, `/api/orders`
- `data-payment="razorpay"` on checkout button
- Admin panel

Suggested stack: React + Node/Express + MongoDB, or Next.js + Prisma + Razorpay.

## Project structure

```
css/          Design tokens, layout, components
js/           data, cart, carousel, filters, animations, app
assets/images/ Logo and local images
*.html        Pages
```

Built for Markevolution assignment — frontend-first delivery.
