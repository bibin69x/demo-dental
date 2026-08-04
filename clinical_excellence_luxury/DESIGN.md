---
name: Clinical Excellence & Luxury
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#42474e'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#72777e'
  outline-variant: '#c2c7ce'
  surface-tint: '#3a6285'
  primary: '#002741'
  on-primary: '#ffffff'
  primary-container: '#0f3d5e'
  on-primary-container: '#81a8ce'
  inverse-primary: '#a3caf2'
  secondary: '#006684'
  on-secondary: '#ffffff'
  secondary-container: '#68d3ff'
  on-secondary-container: '#005a74'
  tertiary: '#002b1d'
  on-tertiary: '#ffffff'
  tertiary-container: '#004330'
  on-tertiary-container: '#00ba8a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cee5ff'
  primary-fixed-dim: '#a3caf2'
  on-primary-fixed: '#001d33'
  on-primary-fixed-variant: '#204a6b'
  secondary-fixed: '#bee9ff'
  secondary-fixed-dim: '#68d3ff'
  on-secondary-fixed: '#001f2a'
  on-secondary-fixed-variant: '#004d64'
  tertiary-fixed: '#67fcc6'
  tertiary-fixed-dim: '#44dfab'
  on-tertiary-fixed: '#002116'
  on-tertiary-fixed-variant: '#00513a'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  surface-glass: rgba(255, 255, 255, 0.7)
  dental-white: '#FFFFFF'
  soft-blue-wash: '#EDF9FF'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  button-text:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system is engineered for a premium dental healthcare experience, blending the clinical precision of a top-tier medical institution with the refined, user-centric aesthetics of high-end consumer technology. The objective is to evoke a sense of absolute trust, cleanliness, and sophisticated care.

The visual style is **Modern Corporate with Glassmorphism accents**. It prioritizes extreme clarity and expansive white space to reduce "dental anxiety" and project a sense of calm. Strategic use of translucency and soft blurs adds a layer of modern luxury, while high-quality, editorial-style medical photography ensures the interface remains grounded in professional reality.

## Colors

The palette is anchored by **Navy Blue (#0F3D5E)**, representing medical authority and heritage. This is balanced by **Dental Blue (#3BAFDA)** to provide a fresh, oxygenated feel essential for dental health contexts. **Emerald Accent (#20C997)** is used sparingly for positive actions (success states, vitality markers, and secondary calls to action).

The background strategy utilizes **Pure White (#FFFFFF)** for primary content areas to maintain a "clinical" sterile standard, while **Light Gray (#F8FAFC)** and **Soft Blue Wash (#EDF9FF)** create subtle depth and separation between sections without introducing visual noise.

## Typography

This design system uses **Manrope** for all headings to provide a modern, balanced, and premium geometric feel. Its open apertures and friendly curves humanize the brand. **Inter** is utilized for body text and labels to ensure maximum legibility and a systematic, clean aesthetic.

To maintain a luxury feel, headline tracking is slightly tightened, while labels are given generous letter spacing and uppercase styling to denote hierarchy. The type scale is intentionally generous to ensure accessibility for all age groups seeking dental care.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop (12 columns) and a fluid model on mobile (4 columns). A "Large Whitespace" philosophy is mandatory; vertical gaps between major content sections should be expansive (120px+) to allow the UI to "breathe."

Content should be centered within a 1280px container. On mobile, margins are set to 20px with 16px gutters. Every element follows an 8px baseline grid to ensure mathematical harmony across the interface.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Ambient Shadows**. Instead of traditional solid shadows, use low-opacity Navy Blue tints (`rgba(15, 61, 94, 0.08)`) with high blur radii (30px-50px) to create a floating effect.

Sticky elements (Header and Appointment Button) utilize a `backdrop-filter: blur(20px)` with a semi-transparent white background (`rgba(255, 255, 255, 0.8)`) to maintain context while scrolling. This "frosted glass" look differentiates the system from standard healthcare websites and aligns it with premium technology standards.

## Shapes

The shape language is defined by **Rounded (level 2)** corners. Standard cards and input fields use 16px (1rem) radii, while larger container surfaces and hero images use 24px (1.5rem) radii. 

Buttons should remain strictly rounded but not fully pill-shaped (8px-12px) to maintain a professional, architectural structure. Icons should feature rounded caps and corners to match the UI's softness.

## Components

### Buttons
- **Primary:** Navy Blue background, white text. 12px border radius. Heavy focus on hover with a slight scale-up (1.02x).
- **Sticky Appointment:** Fixed to the bottom-right on mobile or integrated into the sticky header on desktop. Uses a subtle pulse animation to draw attention.
- **Floating WhatsApp:** Emerald Accent (#20C997) circular button with a soft shadow, providing a direct, high-vitality path for patient inquiries.

### Cards
- **Modern Service Cards:** Pure White background, 24px padding, 16px border radius. Features a minimalistic icon in Dental Blue and a "Learn More" text link that reveals an arrow on hover.
- **Glassmorphic Cards:** Used for testimonials or featured stats, using the background blur and thin 1px white border.

### Inputs & Forms
- **Fields:** Light Gray (#F8FAFC) backgrounds with no borders until focused. Upon focus, a 1px Navy Blue border appears with a soft glow.
- **Checkboxes:** Rounded squares with Emerald Accent checkmarks.

### Navigation
- **Sticky Header:** Glassmorphic background. Logo on the left, utility navigation (Emergency, Location) in the center, and a primary "Book Now" button on the right.

### Transitions
- All components must implement Framer Motion style "Spring" transitions (stiffness: 300, damping: 30) for a tactile, high-end feel. Use scroll-triggered fades and Y-axis shifts for content entry.