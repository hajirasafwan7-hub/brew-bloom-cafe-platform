---
name: Brew & Bloom
colors:
  surface: '#fcf9f3'
  surface-dim: '#dcdad4'
  surface-bright: '#fcf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ed'
  surface-container: '#f0eee8'
  surface-container-high: '#ebe8e2'
  surface-container-highest: '#e5e2dc'
  on-surface: '#1c1c18'
  on-surface-variant: '#45483f'
  inverse-surface: '#31312d'
  inverse-on-surface: '#f3f0ea'
  outline: '#75786f'
  outline-variant: '#c5c8bc'
  surface-tint: '#536345'
  primary: '#455538'
  on-primary: '#ffffff'
  primary-container: '#5d6d4e'
  on-primary-container: '#dceec7'
  inverse-primary: '#bbcca7'
  secondary: '#7c5639'
  on-secondary: '#ffffff'
  secondary-container: '#fecaa5'
  on-secondary-container: '#795336'
  tertiary: '#7a402a'
  on-tertiary: '#ffffff'
  tertiary-container: '#97573f'
  on-tertiary-container: '#ffe1d8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e9c2'
  primary-fixed-dim: '#bbcca7'
  on-primary-fixed: '#121f07'
  on-primary-fixed-variant: '#3c4b2f'
  secondary-fixed: '#ffdcc4'
  secondary-fixed-dim: '#efbc98'
  on-secondary-fixed: '#2f1501'
  on-secondary-fixed-variant: '#613f24'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59b'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#6f3722'
  background: '#fcf9f3'
  on-background: '#1c1c18'
  surface-variant: '#e5e2dc'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 64px
---

## Brand & Style
The design system embodies a "Slow Living" digital aesthetic, blending the curated warmth of a Seoul-inspired café with the functional clarity of Scandinavian minimalism. The target audience is design-conscious Gen Z users who value "Pinterest-worthy" visuals and tactile digital experiences. 

The design style is **Soft Minimalist / Neo-Skeuomorphic**. It avoids the sterile coldness of traditional tech by using organic color palettes and soft, pillowy depth. Surfaces should feel touchable, like matte ceramic or heavy-stock paper. Interfaces are characterized by generous negative space, high-quality lifestyle photography integration, and a calm, rhythmic flow that prioritizes emotional resonance over raw utility.

## Colors
The palette is grounded in natural, earthy tones that evoke a cozy café atmosphere. 
- **Primary (Sage Green):** Used for growth, organic elements, and primary actions that feel gentle yet deliberate.
- **Secondary (Coffee Brown):** Provides grounding and sophistication, used for deep text and structural elements.
- **Tertiary (Terracotta):** Reserved for "Bloom" moments—highlights, notifications, or subtle seasonal accents.
- **Neutrals (Cream & Beige):** The "Canvas." Surfaces should rarely be pure white; use the warm cream for the base and slightly darker beige for subtle layering. 
- **Text (Coffee):** Avoid #000000. Use the deep coffee brown to maintain a soft, high-contrast readability that feels premium.

## Typography
The typographic hierarchy relies on the contrast between the evocative, high-contrast Serif and the clean, geometric Sans-Serif. 
- **Headlines:** Use Playfair Display to inject personality and a "boutique editorial" feel. Use tighter letter-spacing for larger display sizes to mimic high-end magazine layouts.
- **Body & UI:** Plus Jakarta Sans provides a friendly, contemporary clarity. Its slightly wider apertures maintain readability even on small mobile screens.
- **Labels:** Small labels and overlines should use Plus Jakarta Sans with increased letter-spacing and a semi-bold weight to distinguish them from body copy without requiring larger sizes.

## Layout & Spacing
The layout follows a **Fluid Grid** with generous "breathing room." 
- **Mobile:** 4-column grid with 20px side margins. Elements should feel large and easy to tap.
- **Desktop:** 12-column grid centered within a maximum width of 1440px. 
- **Rhythm:** Use an 8px base grid for component-level spacing, but transition to a more "editorial" vertical rhythm for content sections (using 64px or 80px gaps) to ensure the interface never feels crowded. Focus on asymmetrical layouts for image galleries to maintain the Pinterest-inspired aesthetic.

## Elevation & Depth
Depth is created through **Ambient Shadows** and **Tonal Layering** rather than harsh outlines.
- **Surface Strategy:** Use a three-tier system. Tier 1 (Background) is the lightest cream. Tier 2 (Cards) is pure white with a very soft, diffused shadow. Tier 3 (Floating elements/Modals) uses a more pronounced shadow with a hint of primary-color tinting (Sage) in the blur to make it feel integrated.
- **Softness:** Shadows should have a high blur-to-distance ratio (e.g., Y: 8px, Blur: 24px) at low opacities (10-15%) to mimic soft natural lighting from a café window.
- **Glassmorphism:** Use subtle backdrop blurs (10px-15px) on navigation bars and overlays to maintain a sense of space and context while scrolling through visual content.

## Shapes
The shape language is consistently soft and organic.
- **Standard Elements:** Buttons, input fields, and small cards use `rounded-md` (0.5rem) to feel approachable.
- **Container Elements:** Large product cards and feature sections use `rounded-xl` (1.5rem) to create a "puffy," high-end feel.
- **Interactive Elements:** Action chips and floating action buttons should be fully pill-shaped (rounded-full) to encourage interaction. 
- **Visuals:** Photography should always have a minimum of 16px corner radius to match the UI elements.

## Components
- **Buttons:** Primary buttons use a solid Sage Green background with white text. Secondary buttons use a Coffee Brown outline or a subtle Cream-on-Beige tonal look. All buttons feature a subtle 2px vertical lift on hover.
- **Cards:** Cards should have no border. Use the soft ambient shadow for definition. Content inside cards should have generous internal padding (min 24px).
- **Inputs:** Text fields use a light beige background with a soft coffee-colored label. On focus, the border transitions to Sage Green with a 4px soft outer glow.
- **Chips:** Used for category filtering (e.g., "Seasonal," "Matcha," "Vegan"). These are pill-shaped with a low-contrast cream background and transition to Sage Green when active.
- **Lists:** Use wide spacing between list items. Use small botanical or coffee-related icons as bullets for a custom, branded touch.
- **Special Components:** 
    - *The Mood Board:* A masonry-style gallery component for Instagram integration.
    - *The Bloom Indicator:* A custom progress bar for loyalty points that "grows" with a floral tip.