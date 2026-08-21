# Evara Lux

**The future of luxury commerce powered by AI.**

Phase 1 production foundation — Next.js App Router, Supabase Auth, Stripe Checkout, CJ integration stubs, official brand emblem.

## Design System

| Token | Hex |
|-------|-----|
| Luxury Black | `#050505` |
| Obsidian | `#0B0B0D` |
| Evara White | `#F8F8F8` |
| Platinum Silver | `#C8C8C8` |
| Soft Silver | `#E5E5E5` |
| Champagne Gold | `#D6B36A` |

Dominant language: **Black + White + Platinum**. Champagne used sparingly.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Supabase Auth
- Stripe Checkout + Webhooks
- CJ Dropshipping (server-side only)
- Shopify-ready architecture

## Getting Started

```bash
cp .env.example .env.local
# fill in keys
npm install
npm run dev
```

## Environment Variables

See `.env.example`. Never commit secrets.

## Security

- All supplier (CJ) and payment secrets are server-side only.
- Customers never receive cost price or API credentials.
- Orders are marked paid only after Stripe webhook confirmation.

## Phase 1 Status

- [x] Design system + official emblem
- [x] Homepage (hero, collections, categories, trending, AI section, membership)
- [x] Login / Signup / Forgot password (Supabase Auth)
- [x] Store + category filters
- [x] Product detail pages
- [x] Stripe checkout foundation
- [x] CJ integration stubs (server-side)
- [x] Shopify integration stubs
- [x] AI architecture prepared
- [ ] Live Supabase project + schema
- [ ] Live Stripe keys + webhook endpoint
- [ ] Live CJ credentials + product mapping
