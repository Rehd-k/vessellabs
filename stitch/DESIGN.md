---
name: Vessel Integration System
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#dcb8ff'
  on-secondary: '#480081'
  secondary-container: '#7701d0'
  on-secondary-container: '#dcb7ff'
  tertiary: '#f6f4ff'
  on-tertiary: '#2e303a'
  tertiary-container: '#d8d8e5'
  on-tertiary-container: '#5c5e69'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#efdbff'
  secondary-fixed-dim: '#dcb8ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6700b5'
  tertiary-fixed: '#e1e1ef'
  tertiary-fixed-dim: '#c5c5d2'
  on-tertiary-fixed: '#191b24'
  on-tertiary-fixed-variant: '#454651'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  code:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

This design system is built to evoke a sense of "Invisible Power"—the feeling of complex infrastructure operating with effortless, fluid precision. It targets enterprise CTOs and lead architects who value technical sophistication and high-fidelity execution.

The aesthetic direction is **Futuristic Glassmorphism**. We move away from flat, static interfaces toward a layered, atmospheric environment. The UI should feel like a high-end command center: dark, immersive, and illuminated by the "data glow" of integrations. Every element should feel like it is floating in a deep, three-dimensional space, utilizing light refraction and subtle motion to indicate connectivity and flow.

## Colors

The palette is anchored in a "Deep Space" hierarchy. The primary background is a near-black navy (`#05060B`), providing maximum contrast for the electric accents.

- **Primary (Electric Blue):** Used for active states, primary actions, and "flow" indicators. It represents the data moving through the system.
- **Secondary (Vibrant Violet):** Used for complex logic paths and brand moments.
- **Gradients:** The signature "Integration Gradient" blends the primary and secondary colors. It should be used sparingly for high-impact areas like progress bars, active connectors, and decorative borders.
- **Surface Tints:** Surfaces are not solid; they are semi-transparent charcoal layers that allow background blurs to create depth.

## Typography

The typography in this design system emphasizes technical clarity and modern minimalism.

- **Geist** is utilized for headlines and functional labels. Its precise, geometric construction mirrors the developer-centric nature of the product. Use tighter letter-spacing for large display type to create a "locked-in" architectural feel.
- **Inter** handles all body copy. It is selected for its exceptional legibility on dark backgrounds and its neutral character, which balances the expressive headlines.
- **Monospace Influence:** Lean into the technical aspects by using Geist for numerical data and status labels, giving the UI a slight "terminal" aesthetic without becoming full-on retro-brutalist.

## Layout & Spacing

The layout follows a **Fluid Grid** model with generous "breathing room" to ensure the high-end feel isn't compromised by information density.

- **Grid:** A 12-column system is used for desktop, collapsing to 4 columns on mobile.
- **Margins:** Desktop margins are fixed at `80px` to create a "cinematic" frame, while mobile margins scale down to `20px`.
- **Rhythm:** Spacing follows a strict 8px base unit. Components should use larger internal padding (`24px` to `32px`) to enhance the feeling of lightness and floating.
- **Integration Flows:** When displaying connections, horizontal spacing is prioritized to show the journey of data from left to right.

## Elevation & Depth

Depth is achieved through **Optical Refraction** rather than traditional drop shadows.

- **The Glass Layer:** Use `backdrop-filter: blur(20px)` combined with a subtle white stroke (1px at 10% opacity) on the top and left edges to simulate light hitting a glass edge.
- **Z-Axis Hierarchy:**
    - **Level 0 (Background):** Deep charcoal with subtle radial gradients of violet/blue in the corners.
    - **Level 1 (Cards):** Semi-transparent surfaces (`rgba(255,255,255, 0.03)`).
    - **Level 2 (Popovers/Modals):** Darker, more opaque glass with a prominent `40px` blur and a thin electric-blue outer glow.
- **Inner Glows:** Instead of shadows, use subtle inner shadows (1-2px) to give elements a "carved" or "etched" look into the glass.

## Shapes

The shape language is sophisticated and controlled. We use **Rounded (0.5rem)** as the base to keep the UI approachable yet professional.

- **Container Shapes:** Integration cards and modules use `rounded-lg` (1rem) to create a distinct silhouette against the sharp lines of the grid.
- **Interaction Targets:** Buttons and input fields use the base `rounded` (0.5rem).
- **Connector Nodes:** Small circles or "pill" shapes are used for connection points, emphasizing the fluid nature of the software integrations.

## Components

### Integration Cards
The centerpiece of this design system. These feature a glassmorphic background, a subtle 1px gradient border, and a "status glow" in the top-right corner. When hovered, the border intensity increases, and the background blur deepens.

### Industry-Specific Modules
These are larger vertical containers that use icon-heavy headers. Each industry (e.g., Fintech, Logistics) is assigned a subtle accent color tint (e.g., Emerald for Fintech) that permeates the glass surface.

### Buttons
- **Primary:** Solid gradient fill with a white text label. On hover, it gains a "bloom" effect (a soft, blurred outer glow in the primary color).
- **Secondary:** Ghost style with a 1px white-to-transparent border and a glass background.

### Input Fields
Dark, recessed fields with `10%` opacity. On focus, the border transitions to the Electric Blue gradient, and a faint glow illuminates the typed text.

### Connection Lines
SVG-based fluid lines that use a "marching ants" animation or a moving gradient to represent active data flow between integration cards.