---
name: Industrial Precision
colors:
  surface: "#fcf8ff"
  surface-dim: "#dad7f3"
  surface-bright: "#fcf8ff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f5f2ff"
  surface-container: "#efecff"
  surface-container-high: "#e8e5ff"
  surface-container-highest: "#e2e0fc"
  on-surface: "#1a1a2e"
  on-surface-variant: "#43474f"
  inverse-surface: "#2f2e43"
  inverse-on-surface: "#f2efff"
  outline: "#747780"
  outline-variant: "#c4c6d0"
  surface-tint: "#405e92"
  primary: "#002653"
  on-primary: "#ffffff"
  primary-container: "#1a3c6e"
  on-primary-container: "#8aa8e0"
  inverse-primary: "#abc7ff"
  secondary: "#835500"
  on-secondary: "#ffffff"
  secondary-container: "#feae2c"
  on-secondary-container: "#6b4500"
  tertiary: "#002e14"
  on-tertiary: "#ffffff"
  tertiary-container: "#004721"
  on-tertiary-container: "#3cbe6e"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#d7e3ff"
  primary-fixed-dim: "#abc7ff"
  on-primary-fixed: "#001b3f"
  on-primary-fixed-variant: "#264679"
  secondary-fixed: "#ffddb4"
  secondary-fixed-dim: "#ffb955"
  on-secondary-fixed: "#291800"
  on-secondary-fixed-variant: "#633f00"
  tertiary-fixed: "#7efba4"
  tertiary-fixed-dim: "#61de8a"
  on-tertiary-fixed: "#00210c"
  on-tertiary-fixed-variant: "#005228"
  background: "#fcf8ff"
  on-background: "#1a1a2e"
  surface-variant: "#e2e0fc"
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: "600"
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "500"
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: "700"
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered for PT Lucky Print Abadi, focusing on reliability, efficiency, and clarity within a manufacturing context. The brand personality is **Modern Corporate**: professional and authoritative, yet accessible for a diverse workforce. It bridges the gap between industrial sturdiness and digital fluidly.

The visual style follows a **Modern / Professional** aesthetic with a hint of **Glassmorphism** for navigation elements. It prioritizes high legibility and clear information hierarchy to ensure employees can log attendance and view schedules with zero friction. The UI evokes a sense of "digital infrastructure"—stable, trustworthy, and precise.

## Colors

The palette is anchored by **Deep Navy Blue**, signifying institutional trust and stability. **Warm Amber** serves as the functional accent, reserved for interactive highlights, notifications, and call-to-action signals.

- **Primary (#1A3C6E):** Used for headers, primary buttons, and brand iconography.
- **Accent (#F5A623):** Used for active states, badges, and attention-drawing elements.
- **Semantic Palette:** Success (#27AE60) for "Hadir" or "Disetujui"; Danger (#E74C3C) for "Terlambat" or "Ditolak".
- **Neutral System:** A soft blue-gray background (#F4F6FA) prevents screen fatigue, while pure white (#FFFFFF) is used for cards to create clear separation.

## Typography

This design system utilizes **Inter** exclusively to leverage its exceptional legibility and systematic character.

- **Headlines:** Use Bold (700) and Semi-Bold (600) weights with slight negative letter spacing for a compact, professional look.
- **Body Text:** Standardized at 16px for primary readability, falling back to 14px for secondary descriptions.
- **Labels:** Utilized for status pills and metadata. Small labels (`label-sm`) use uppercase styling to differentiate from body text in dense lists.
- **Mobile Scaling:** Headline-lg should scale to 22px on smaller devices (under 360px width) to prevent awkward wrapping.

## Layout & Spacing

The layout employs a **Fluid Grid** system based on an 8px spacing rhythm.

- **Mobile:** A 4-column grid with 20px outside margins and 16px gutters.
- **Desktop/Tablet:** A 12-column centered grid with a maximum content width of 1200px.
- **Vertical Spacing:** Use `lg` (24px) to separate distinct card sections and `md` (16px) for internal card padding.
- **Touch Targets:** All interactive elements must maintain a minimum clear area of 48x48px.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Ambient Shadows**.

1. **Base Layer:** The background (#F4F6FA) acts as the canvas.
2. **Surface Layer:** White cards (#FFFFFF) sit on the base. They use a subtle shadow: `0px 2px 12px rgba(0, 0, 0, 0.06)`. This creates depth without visual clutter.
3. **Floating Layer:** Components like the Bottom Tab Bar or Modals use a slightly more pronounced shadow and backdrop blur (12px) to signify they are temporary or global overlays.
4. **Dividers:** Use hairline 1px borders (#E5E7EB) to separate items within a card, rather than using shadows, to keep the internal layout clean.

## Shapes

The shape language is "Friendly Professional." It avoids sharp corners to appear modern and approachable.

- **Primary Cards:** 16px (rounded-lg) to create a soft, container-like feel.
- **Buttons & Inputs:** 12px (standard) to balance between the soft cards and the functional nature of input.
- **Status Pills & Avatars:** 999px (full-round) to distinguish them clearly from structural containers.

## Components

### Bottom Tab Bar

A floating-style container positioned 16px from the screen bottom. It features a white background, 24px border radius, and the standard soft shadow. The active state is indicated by the Primary color icon and a 4px Amber dot positioned centrally beneath the icon.

### Buttons

- **Height:** 48px fixed height.
- **Style:** Primary buttons use a solid #1A3C6E fill with white text.
- **Interaction:** Subtle opacity shift (0.9) on press.

### Status Pills

Pills use a high-visibility background with high-contrast text:

- **Hadir / Disetujui:** Green background (10% opacity) + Solid Green text.
- **Terlambat / Ditolak / Alfa:** Red background (10% opacity) + Solid Red text.
- **Izin / Menunggu:** Amber background (10% opacity) + Solid Amber text.

### Input Fields

- **Container:** 12px rounded, 1px border (#E5E7EB).
- **Icons:** 20px stroke icons in Secondary Text color (#6B7280) placed on the left.
- **Focus:** Border changes to Primary Navy (#1A3C6E) with a 2px outer glow.

### Stat Cards

Grid-based cards (usually 2-column on mobile). They feature a large `headline-md` number and a `label-md` description. A small icon or accent line in the corner corresponds to the metric (e.g., green line for attendance).

### List Items

A clean row-based layout. Leading element is an avatar with initials (Navy background, White text). The center contains the title and timestamp. The trailing element is the Status Pill.
