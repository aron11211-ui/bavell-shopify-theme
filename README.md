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
- `sections/` - Reusable Shopify sections for the homepage, core pages, product views, collection views, and global header/footer.
- `snippets/` - Shared Liquid partials used by sections, including product cards and icon markup.
- `templates/` - JSON templates that compose the homepage, products, collections, and public pages.

## Public Storefront Pages

Phase 3 adds Shopify templates for the public Bavell site:

- Products landing: `templates/list-collections.json`
- Collection pages: `templates/collection.json`
- Product detail pages: `templates/product.json`
- Wholesale: `templates/page.wholesale.json`
- About: `templates/page.about.json`
- Resources: `templates/page.resources.json`
- Contact: `templates/page.contact.json`
- Privacy: `templates/page.privacy.json`
- Terms: `templates/page.terms.json`

Create matching Shopify Admin pages with handles such as `wholesale`, `about`, `resources`, `contact`, `privacy`, and `terms`, then assign the corresponding theme template.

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

## Product Data Architecture

Product pages read structured specifications from product metafields in the `custom` namespace:

- `custom.material`
- `custom.finish`
- `custom.dimensions`
- `custom.capacity`
- `custom.case_pack`
- `custom.packaging`
- `custom.personalization`

Wholesale pricing is intentionally not displayed publicly. Product and collection templates route visitors toward wholesale inquiry CTAs until Shopify B2B customer logic is implemented.

The product import preparation files are:

- `data/product-import-template.csv` - empty import worksheet with the required product columns.
- `docs/product-population-checklist.md` - checklist for required product assets, SKU data, metafield mapping, and privacy notes.

## Assets And Data Needed

The theme is prepared for production content, but these Bavell inputs are still needed before launch:

- Final SVG logo files, including light and dark lockups plus icon-only mark.
- Product hero photography.
- Individual product photography and gallery images.
- Final SKU list.
- Product specifications for material, finish, dimensions, capacity, packaging, and personalization.
- Case-pack information.
- Final catalog PDF.
- Approved ordering, shipping, privacy, and terms content.
- Confirmed contact information for public display, if Bavell wants any contact details shown beyond the form.

## Next Phase

`CODEX_BRIEF.md` remains the design and build specification. The current foundation supports homepage refinement, core public pages, product architecture, and collection/catalog expansion without adding custom B2B authorization logic yet.
