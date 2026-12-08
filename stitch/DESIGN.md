---
name: Vessel Integration System
colors:
  midnight-navy: '#071725'
  deep-ocean: '#102C40'
  vessel-teal: '#39D6C1'
  ice-white: '#F4F8FA'
  mist-grey: '#A9BBC7'
  mist-on-ice: '#4E6574'
  horizon-gold: '#D7B77A'
  surface: '#102C40'
  surface-dim: '#071725'
  surface-bright: '#F4F8FA'
  surface-container-lowest: '#071725'
  surface-container-low: '#0C2434'
  surface-container: '#143448'
  surface-container-high: '#1A4056'
  surface-container-highest: '#234E66'
  on-surface: '#F4F8FA'
  on-surface-variant: '#A9BBC7'
  inverse-surface: '#F4F8FA'
  inverse-on-surface: '#071725'
  outline: '#6D8796'
  outline-variant: '#1E4558'
  surface-tint: '#39D6C1'
  primary: '#F4F8FA'
  on-primary: '#071725'
  primary-container: '#39D6C1'
  on-primary-container: '#071725'
  inverse-primary: '#071725'
  secondary: '#D7B77A'
  on-secondary: '#071725'
  secondary-container: '#D7B77A'
  on-secondary-container: '#071725'
  tertiary: '#f6f4ff'
  on-tertiary: '#2e303a'
  tertiary-container: '#d8d8e5'
  on-tertiary-container: '#5c5e69'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#39D6C1'
  primary-fixed-dim: '#2BB8A6'
  on-primary-fixed: '#071725'
  on-primary-fixed-variant: '#071725'
  secondary-fixed: '#D7B77A'
  secondary-fixed-dim: '#C4A56A'
  on-secondary-fixed: '#071725'
  on-secondary-fixed-variant: '#071725'
  tertiary-fixed: '#e1e1ef'
  tertiary-fixed-dim: '#c5c5d2'
  on-tertiary-fixed: '#191b24'
  on-tertiary-fixed-variant: '#454651'
  background: '#071725'
  on-background: '#F4F8FA'
  surface-variant: '#102C40'
  ice-background: '#F4F8FA'
  ice-on-background: '#071725'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.05'
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.14em
  code:
    fontFamily: IBM Plex Mono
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

Vessel should feel like a fusion of a high-end technology company, luxury maritime, modern architectural visualisation, sophisticated software, and immersive digital storytelling.

The page alternates between deep ocean bands and bright ice bands. Ocean bands carry the immersive moments. Ice bands carry reading, product grids, and proof. An entire page of dark backgrounds, glowing elements, and 3D objects is too much.

Glass, glow, and 3D stay inside ocean bands and stay quiet. Ice bands are flat, bright, and architectural. Horizon Gold appears only as a rare premium accent.

## Colors

- **Midnight Navy `#071725`:** ocean band backgrounds.
- **Deep Ocean `#102C40`:** cards and secondary surfaces on ocean bands.
- **Vessel Teal `#39D6C1`:** interactive highlights, links, focus, and primary buttons.
- **Ice White `#F4F8FA`:** ice band backgrounds.
- **Mist Grey `#A9BBC7`:** secondary text on ocean. On ice, use `#4E6574` so body copy stays readable.
- **Horizon Gold `#D7B77A`:** very occasional premium accent. Never a large fill or a primary button.

There is no site-wide light/dark theme. Bands carry the contrast. The fixed navbar is Midnight Navy so it stays readable over both bands.

## Typography

Large, confident type. Generous whitespace. Excellent readability.

- **Manrope** for headings. Tight tracking, weight 600–700.
- **Inter** for body copy.
- **IBM Plex Mono** for technical labels, status, and code.

## Layout & Spacing

The layout follows a **Fluid Grid** model with generous "breathing room" to ensure the high-end feel isn't compromised by information density.

- **Grid:** A 12-column system is used for desktop, collapsing to 4 columns on mobile.
- **Margins:** Desktop margins are fixed at `80px` to create a "cinematic" frame, while mobile margins scale down to `20px`.
- **Rhythm:** Spacing follows a strict 8px base unit. Components should use larger internal padding (`24px` to `32px`) to enhance the feeling of lightness and floating.
- **Integration Flows:** When displaying connections, horizontal spacing is prioritized to show the journey of data from left to right.

## Elevation & Depth

Depth stays quiet. Glass belongs on ocean bands. Ice bands use flat white surfaces and a hairline navy border.

- **Ocean glass:** `backdrop-filter: blur(20px)` on Deep Ocean at about 70% opacity, with a 1px ice edge.
- **Ice surfaces:** solid white cards on Ice White. No glow.
- **Level 0:** Midnight Navy on ocean bands, Ice White on ice bands. A faint teal wash is enough. Gold stays rare.
- **Popovers:** Midnight Navy glass. Focus rings use Vessel Teal.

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
- **Primary:** Solid Vessel Teal with Midnight Navy text. Hover lifts it with a short teal shadow, not a bloom.
- **Secondary:** Ghost style with a 1px border and a glass or white background, matching the band it sits on.

### Input Fields
Recessed fields in the band's surface colour. On focus, the border becomes Vessel Teal.

### Connection Lines
SVG-based fluid lines that use a "marching ants" animation or a moving gradient to represent active data flow between integration cards.