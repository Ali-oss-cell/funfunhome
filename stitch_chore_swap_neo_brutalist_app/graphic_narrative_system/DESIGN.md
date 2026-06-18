---
name: Graphic Narrative System
colors:
  surface: '#fafaf5'
  surface-dim: '#dadad5'
  surface-bright: '#fafaf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4ef'
  surface-container: '#eeeee9'
  surface-container-high: '#e8e8e3'
  surface-container-highest: '#e3e3de'
  on-surface: '#1a1c19'
  on-surface-variant: '#484831'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f1f1ec'
  outline: '#79785f'
  outline-variant: '#cac8aa'
  surface-tint: '#626200'
  primary: '#626200'
  on-primary: '#ffffff'
  primary-container: '#ffff00'
  on-primary-container: '#757500'
  inverse-primary: '#cdcd00'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e2'
  on-secondary-container: '#646464'
  tertiary: '#3d6565'
  on-tertiary: '#ffffff'
  tertiary-container: '#d4ffff'
  on-tertiary-container: '#507878'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eaea00'
  primary-fixed-dim: '#cdcd00'
  on-primary-fixed: '#1d1d00'
  on-primary-fixed-variant: '#494900'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#c0eaeb'
  tertiary-fixed-dim: '#a4cece'
  on-tertiary-fixed: '#002020'
  on-tertiary-fixed-variant: '#244d4e'
  background: '#fafaf5'
  on-background: '#1a1c19'
  surface-variant: '#e3e3de'
  paper: '#F5F5F0'
  ink: '#000000'
  electric-yellow: '#FFFF00'
  pure-white: '#FFFFFF'
typography:
  display-lg:
    fontFamily: Space Mono
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
  headline-lg:
    fontFamily: Space Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Space Mono
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.4'
  label-sm:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  border-width: 3px
  shadow-offset: 6px
---

## Brand & Style

This design system adopts a **Neo-Brutalist Comic** aesthetic, prioritizing raw energy, high-contrast structural elements, and a tactile, printed-matter feel. It is designed for creative platforms, portfolios, or editorial-driven SaaS that wish to break away from "safe" corporate aesthetics in favor of a bold, unapologetic personality.

The visual language is defined by heavy ink-like strokes, offset hard shadows, and a vibrant accent palette reminiscent of classic comic book print. The user experience should feel punchy and immediate, utilizing physical metaphors like paper stacks and blocky, pressable surfaces.

**Key Principles:**
- **Inky Structure:** Every container and interactive element is defined by a heavy, visible black border.
- **Flat Depth:** Depth is communicated through solid, hard-edged offsets rather than soft gradients or blurs.
- **Narrative Flourish:** Use of "Open Peeps" style flat vector illustrations to add human-centric, hand-drawn character to technical layouts.

## Colors

The color strategy mimics high-contrast print media. The primary canvas is **Paper (#F5F5F0)**, providing a warmer, more retro feel than pure white, which reduces eye strain and reinforces the comic book aesthetic.

- **Primary:** Electric Yellow is used for high-visibility actions, hover states, and critical highlights. It must always be paired with black text to maintain legibility.
- **Ink:** Black is used for all borders, shadows, and primary text. It acts as the structural skeleton of the design system.
- **Secondary Usage:** White is reserved for the interior of input fields or specific "pop" elements to create a triple-layered contrast against the cream background.

## Typography

The typography pairs the technical, retro-future feel of **Space Mono** for structural elements with the clean, modern readability of **DM Sans** for long-form content.

- **Headlines:** Must always use Space Mono Bold. For Display levels, use tight letter-spacing to create a "blocked" look.
- **Body:** DM Sans handles all paragraph text to ensure the "brutalist" headers don't compromise reading speed or accessibility.
- **Labels & Buttons:** Use Space Mono Bold in all-caps for a command-line or comic-caption effect.
- **Hierarchy:** Lean into massive size differentials between headlines and body text to emphasize the "loud" brand voice.

## Layout & Spacing

The layout follows a strict, rhythmic grid that feels intentional and structured.

- **Grid System:** A 12-column fluid grid for desktop and a 4-column grid for mobile. 
- **The "Heavy" Rule:** Spacing is often defined by the presence of borders. Use a 24px gutter between cards. 
- **Padding:** Elements should have generous internal padding (at least 24px) to balance the "heaviness" of the 3px black borders.
- **Alignment:** Stick to a rigid, left-aligned layout for text. Avoid centered blocks for body copy; keep the "brutal" and functional layout intact.

## Elevation & Depth

This design system rejects shadows based on light physics. Depth is created through **Hard Offset Shadows**.

- **Shadow Style:** Use a solid Black (#000000) rectangle offset from the container. No blur, no transparency.
- **Standard Elevation:** 4px offset (down and right) for standard cards.
- **High Elevation:** 8px offset for primary buttons or featured elements.
- **Interactive State:** When an element is "pressed," the shadow offset should reduce to 0px, and the element should translate position to appear as if it has been physically pushed into the page.
- **Layering:** Use primary color (#FFFF00) as an occasional secondary shadow layer (a "halo") for extremely important call-to-outs.

## Shapes

The shape language is strictly **Sharp**. 

- **Corner Radius:** 0px for all containers, buttons, and input fields. Rounding is only permitted for specific "Open Peeps" illustrations or circular icon backgrounds.
- **Borders:** A constant 3px black stroke on all interactive or container elements. In some display cases, increase this to 5px for extreme emphasis.
- **Consistency:** Ensure that even nested elements (like tags inside cards) maintain the 0px sharp corner logic to preserve the architectural, blocky feel.

## Components

### Buttons
- **Default:** Cream background, 3px black border, 6px black hard shadow.
- **Primary:** Yellow background, 3px black border, 8px black hard shadow.
- **Active State:** On click/press, remove shadow and translate element X and Y by the shadow's offset amount.

### Cards
- **Structure:** Solid white or cream interior, 3px black border.
- **Content:** Headline in Space Mono, body in DM Sans. 
- **Imagery:** Use "Open Peeps" illustrations in black and white. Avoid colorful photography unless it is contained within a high-stroke frame.

### Input Fields
- **Style:** 3px black border, sharp corners, white background.
- **Focus State:** Background changes to very light yellow or stroke increases to 5px.
- **Labels:** Always placed above the field in Space Mono Bold, all-caps.

### Chips & Tags
- **Style:** Small, sharp-edged blocks with a 2px border. 
- **Color:** Use the Primary Yellow for active categories and White for inactive ones.

### Lists
- **Style:** Separated by 3px black horizontal lines. Each list item should have a hover state that changes the background to Yellow.