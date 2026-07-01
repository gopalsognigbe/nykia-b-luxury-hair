# Image assets — Nykia B Luxury Hair

## Image generation

**Primary:** Images are generated with Cursor's built-in image model (Aura of Elegance prompts) and saved under `public/images/`.

**Optional:** Replicate Flux Schnell batch script for regeneration:

```bash
REPLICATE_API_TOKEN=r8_... npm run generate:images
```

## Folder map

| Path | Used on |
|------|---------|
| `hero/hero-desktop.jpg` | Homepage hero (desktop, 16:9) |
| `hero/hero-mobile.jpg` | Homepage hero (mobile, 4:5) |
| `products/amina-unit-*.jpg` | The Amina Unit — shop + PDP |
| `products/chloe-bob-*.jpg` | The Chloe Bob |
| `products/sienna-wave-*.jpg` | The Sienna Wave |
| `products/luxe-straight-main.jpg` | The Luxe Straight |
| `collections/raw-collection.jpg` | Raw Collection card |
| `collections/hd-lace-frontals.jpg` | HD Lace Frontals card |
| `collections/bespoke-wigs.jpg` | Bespoke Wigs card |
| `collections/care-essentials.jpg` | Care Essentials card |
| `collections/medical-collection.jpg` | Medical Collection card |
| `brand/artisan-hands.jpg` | Homepage “Built on Trust” |
| `brand/quality-inspection.jpg` | Consultation page |
| `brand/artisan-portrait.jpg` | About page (future) |
| `consultation/consultation-hero.jpg` | Consultation hero |

Visual DNA: warm cream/caramel backgrounds, editorial luxury beauty, warm skin tones, sharp hair detail. See `scripts/generate-images.mjs` for full prompts.
