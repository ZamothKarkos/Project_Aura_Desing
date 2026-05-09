---
name: Studio Aura Identity
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c8c6c5'
  primary: '#c8c6c5'
  on-primary: '#313030'
  primary-container: '#121212'
  on-primary-container: '#7e7d7d'
  inverse-primary: '#5f5e5e'
  secondary: '#e9c176'
  on-secondary: '#412d00'
  secondary-container: '#604403'
  on-secondary-container: '#dab36a'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#121212'
  on-tertiary-container: '#7e7d7d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 72px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.8'
    letterSpacing: 0.05em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.03em
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.2em
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 36px
    fontWeight: '400'
    lineHeight: '1.2'
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-tablet: 40px
  margin-mobile: 20px
  section-gap: 160px
---

## Brand & Style
This design system embodies the essence of "discreet luxury"—a philosophy where quality speaks softly but with absolute authority. It is designed to mirror the experience of walking through a private art gallery or a bespoke boutique hotel, where every detail is intentional and space itself is a primary material.

The visual movement is a refined **Minimalism**. It prioritizes extreme clarity, curated content, and a reduction of "UI noise" to allow architectural imagery to lead the narrative. The emotional response is one of calm, exclusivity, and timelessness. Interfaces should feel less like software and more like a high-end editorial publication, utilizing generous negative space to create a sense of breath and prestige.

## Colors
The palette is rooted in a "Noir" foundation to establish an immediate sense of depth and exclusivity. The primary dark tones (#121212) act as a canvas, allowing high-quality project photography to emerge from the shadows. 

Gold and brass accents are used with extreme restraint—reserved only for interactive calls-to-action, active states, or subtle structural highlights like dividers or iconography. Off-whites and soft greys provide essential readability for long-form editorial content, ensuring the interface remains sophisticated without becoming illegible. Contrast is high enough for accessibility but softened to maintain the "discreet" aesthetic.

## Typography
The typographic hierarchy relies on the tension between the classical elegance of the serif and the geometric precision of the sans-serif. 

Headlines utilize a high-contrast serif to evoke the feeling of luxury fashion mastheads. For display purposes, negative letter spacing is applied to create a tight, architectural look. Conversely, body copy uses a modern sans-serif with expanded line heights and generous letter spacing to ensure a premium, breathable reading experience. Small labels and navigational elements should frequently use uppercase styling with wide tracking to emphasize the studio's attention to detail.

## Layout & Spacing
This design system utilizes a **Fixed Grid** model for large screens, centering content within a 1440px container to simulate the framing of a gallery wall. The spacing rhythm is intentionally wide, using a base 8px unit but prioritizing large-scale "Macro-spacing" (160px+) between major sections to prevent the interface from feeling crowded.

Layouts should favor asymmetrical compositions to create visual interest and mimic architectural blueprints. Margins are generous, often pushing content toward the center to create a focused, "stage-like" environment for images. On mobile, the grid transitions to a fluid single-column layout with 20px safe areas, maintaining the same vertical breathing room found on desktop.

## Elevation & Depth
In keeping with the "discreet" theme, this design system avoids heavy drop shadows and traditional skeuomorphism. Depth is achieved through **Tonal Layers** and **Subtle Transparency**.

1.  **Tier 1 (Base):** Deepest charcoal (#121212), used for the primary background.
2.  **Tier 2 (Surfaces):** A slightly lighter rich black (#1A1A1A) for cards or navigation bars.
3.  **Tier 3 (Glassmorphism):** High-end overlays use a very subtle backdrop blur (20px) with a 2% white tint to mimic frosted glass or high-clarity acrylic.
4.  **Lines over Shadows:** Hierarchy is reinforced with 0.5px "Ghost Borders" in muted brass or grey rather than shadows. This maintains a flat, architectural crispness.

## Shapes
The shape language is strictly **Sharp (0px)**. This choice reflects the hard edges of modern architecture, the corners of picture frames, and the precision of structural beams. 

Avoid rounded corners on buttons, cards, or input fields. The only exceptions are circular elements used for specific functional icons or media play buttons to create a singular point of organic contrast against an otherwise rigid, rectilinear grid.

## Components

### Buttons
Buttons are predominantly "Ghost" style—transparent backgrounds with a 1px border. The primary button uses a gold border (#C5A059) with a subtle gold glow on hover. Text is always uppercase with high tracking.

### Cards
Cards are used to display portfolio projects. They feature no borders or shadows; the separation is created purely through image-heavy content and wide gutters. On hover, images should subtly scale (1.05x) with a slow, cinematic transition (0.8s).

### Input Fields
Fields consist of a single bottom border (1px) in soft grey. Upon focus, the border transitions to brass. Labels float above the line in a small, uppercase sans-serif.

### Chips & Tags
Used for project categories (e.g., "Residential," "Hospitality"). These are small, text-only elements with a vertical pipe separator, avoiding containers to maintain the minimalist aesthetic.

### Dividers
Horizontal and vertical rules should be extremely thin (0.5px to 1px) and set to 10-15% opacity. They function as "grid lines" that guide the eye without interrupting the flow of the negative space.

### Smooth Transitions
All page transitions and component states must use a `cubic-bezier(0.4, 0, 0.2, 1)` easing function to mimic the smooth, weighted movement of a heavy gallery door or a luxury elevator.