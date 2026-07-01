---
name: Aura of Elegance
colors:
  surface: '#fef8f3'
  surface-dim: '#ded9d4'
  surface-bright: '#fef8f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f3ee'
  surface-container: '#f2ede8'
  surface-container-high: '#ece7e2'
  surface-container-highest: '#e6e2dd'
  on-surface: '#1d1b19'
  on-surface-variant: '#444748'
  inverse-surface: '#32302d'
  inverse-on-surface: '#f5f0eb'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#685d4c'
  on-secondary: '#ffffff'
  secondary-container: '#eeddc8'
  on-secondary-container: '#6c6150'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cca730'
  on-tertiary-container: '#4f3e00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#f0e0cb'
  secondary-fixed-dim: '#d4c4b0'
  on-secondary-fixed: '#221a0d'
  on-secondary-fixed-variant: '#504536'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#fef8f3'
  on-background: '#1d1b19'
  surface-variant: '#e6e2dd'
  pure-white: '#FFFFFF'
  soft-gold: '#F2E6C3'
  deep-gold: '#B38F2D'
typography:
  display-lg:
    fontFamily: EB Garamond
    fontSize: 64px
    fontWeight: '500'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  headline-md:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-sm:
    fontFamily: EB Garamond
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-lg: 48px
  stack-md: 24px
  stack-sm: 12px
---

## Brand & Style

This design system embodies a feminine, high-end aesthetic tailored for a premium hair laboratory. The personality is sophisticated, calm, and exclusive, targeting an audience that values meticulous craftsmanship and timeless beauty.

The visual direction is a blend of **Minimalism** and **Editorial Design**. It leverages heavy whitespace and a restrained palette to create a "gallery-like" experience where product imagery takes center stage. The style avoids the coldness of corporate minimalism by introducing warm nude tones and tactile depth, ensuring the interface feels inviting and premium rather than clinical.

## Colors

The palette is rooted in a "Nude & Noir" philosophy. **Soft Black (#1A1A1A)** serves as the primary driver for text and structural elements, providing high-contrast legibility without the harshness of pure black. 

**Beige/Nude tones (#F5F0EB, #E8D8C3)** are used for surface layering, creating a warm, skin-like backdrop that resonates with the beauty industry. **Elegant Gold (#D4AF37)** is reserved strictly for high-value accents, such as calls-to-action, badges of quality, or interactive highlights. Backgrounds should predominantly remain **Pure White** to maintain the clean, airy feel characteristic of luxury brands.

## Typography

The typographic scale establishes a clear hierarchy between editorial expression and functional clarity. 

**EB Garamond** is used for all headlines and display text. Its classical proportions and graceful serifs evoke a sense of heritage and luxury. Headlines should use generous line height and occasional negative letter-spacing for a modern, tight "vogue" look.

**Manrope** is the workhorse for body text and interface labels. Its geometric yet slightly softened letterforms ensure high legibility on digital screens. Labels and small navigation items should utilize uppercase styling with increased letter-spacing to reinforce the premium, organized feel of the brand.

## Layout & Spacing

The layout follows a **fixed-grid** philosophy for desktop to maintain the precision of a luxury catalog. A 12-column grid is used with wide outer margins (64px) to create "breathing room" around the content. 

On mobile, the margins tighten to 20px, but the vertical "stacking" remains generous to prevent a cluttered appearance. Use a 1:1.5 spacing ratio for vertical rhythm—if a gutter is 24px, the space between sections should be at least 48px or 72px. Components should rely on internal dynamic padding rather than forced heights, allowing the content to dictate the flow.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** and **Ambient Shadows**. 

1. **Surface Tiers:** Use `#FFFFFF` for the base background and `#F5F0EB` for secondary containers (like cards or product grids) to create subtle separation without harsh lines.
2. **Shadows:** Avoid heavy, dark shadows. Instead, use "Atmospheric Shadows"—extra-diffused (20px-40px blur), very low opacity (5-8%), with a subtle tint of the primary soft black or even a hint of gold (#D4AF37) to make the elements feel like they are floating on a warm surface.
3. **Interactivity:** On hover, elements should elevate slightly using a more pronounced but still soft shadow, signaling tactile responsiveness.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding removes the aggressive sharpness of brutalism while maintaining a tailored, architectural feel suitable for high-end luxury.

- **Standard Elements:** Buttons, input fields, and small cards use a 4px (0.25rem) corner radius.
- **Large Containers:** Product imagery and hero sections may use a 8px (0.5rem) radius to feel more approachable.
- **Interactive Exceptions:** Circular buttons (for icons) are permitted, but standard primary buttons should remain rectangular with soft corners to preserve the formal brand voice.

## Components

### Buttons
- **Primary:** Solid `#1A1A1A` background with `#FFFFFF` text. No border. On hover, background shifts to a deep gold or remains black with a subtle scale effect.
- **Secondary:** Transparent background with a 1px `#1A1A1A` border. 
- **Text Link:** `#1A1A1A` with a 1px underline that disappears or changes color to `#D4AF37` on hover.

### Input Fields
- Inputs are minimalist: a bottom-only 1px border in `#E8D8C3`. When focused, the border transitions to `#D4AF37`. Labels use the uppercase `label-md` style for a clinical, organized appearance.

### Cards
- Product cards utilize a white background with a very soft ambient shadow. Typography within cards should be centered for an editorial look. The image aspect ratio should be a consistent 4:5 (portrait) to reflect the fashion/beauty industry standards.

### Chips & Badges
- Used for hair types or product attributes. These use the `#F5F0EB` background with `#1A1A1A` text. Roundedness is increased to `pill` (1rem+) for these specific small elements to distinguish them from structural buttons.

### Lists & Navigation
- Navigation items use `label-md` with generous horizontal spacing. The active state is indicated by a subtle gold dot or a thin underline.