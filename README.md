# Bavell Shopify Theme

Production Shopify Liquid theme foundation for Bavell, a premium global import and wholesale brand serving B2B buyers.

## Purpose

This repository contains the custom Shopify theme foundation for Bavell. The first production category is premium wooden cremation urns for funeral homes, crematories, cemeteries, distributors, and other wholesale partners.

The customer-facing brand mark is `BAVELL`. Do not use "LLC" in storefront branding.

## Theme Structure

- `assets/` - CSS, theme JavaScript, and static theme assets.
- `config/` - Shopify theme settings schema and settings data.
- `layout/` - Shopify layout files, including `theme.liquid`.
- `locales/` - Translation JSON files.
- `sections/` - Reusable Shopify sections for the homepage and global header/footer.
- `snippets/` - Shared Liquid partials used by sections.
- `templates/` - JSON templates that compose sections into pages.

## Local Development

Install Shopify CLI if it is not already available:

```bash
npm install -g @shopify/cli @shopify/theme
```

Log in and preview the theme:

```bash
shopify auth login
shopify theme dev --store your-store.myshopify.com
```

Run validation:

```bash
shopify theme check
```

## Previewing

Use `shopify theme dev` for a local preview connected to a Shopify development store. The homepage is composed by `templates/index.json` and uses the Bavell homepage sections in `sections/`.

## Brand Tokens

Bavell brand tokens are defined in `assets/bavell.css` under `:root`.

- Navy: `#0D1B2A`
- Gold: `#C99A52`
- White: `#FFFFFF`
- Charcoal: `#1E1E1E`
- Light neutral: `#E7E5E0`

## Next Phase

`CODEX_BRIEF.md` remains the design and build specification for the next homepage visual implementation phase. This initialization focuses on repository setup, Shopify validity, editor support, accessibility, and build hygiene.
