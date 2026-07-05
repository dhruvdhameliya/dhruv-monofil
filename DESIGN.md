# Design Brief

## Direction

Enterprise B2B luxury textile admin dashboard for Dhruv Monofil — precision monofilament manufacturing with cinematic dark-mode analytics and premium data visualization.

## Tone

Refined industrial minimalism. Deep charcoal surfaces, crisp typography, and royal blue data accents signal enterprise-grade professionalism for B2B buyers and operations managers.

## Differentiation

Dual-axis chart aesthetic dominates the admin overview: a bright blue order-volume line overlays a translucent green revenue area on a deep charcoal canvas. Glassmorphism card variants add depth without clutter. A floating chatbot widget anchors the bottom-right corner for instant support escalation.

## Color Palette

| Token | Dark OKLCH | Role |
|-------|-----------|------|
| background | 0.08 0.01 260 | Deep charcoal base (#0F0F15) |
| foreground | 0.94 0.008 50 | Primary text |
| card | 0.14 0.015 50 | Elevated surface |
| primary | 0.65 0.18 260 | Royal blue accent (charts, CTAs) |
| accent | 0.60 0.14 260 | Blue highlights |
| muted | 0.18 0.015 50 | Inactive/secondary |
| destructive | 0.55 0.22 25 | Error/cancel states |

## Typography

- Display: Inter — dashboard headings, chart titles, metric labels
- Body: DM Sans — body text, form fields, data tables, UI labels
- Mono: Geist Mono — order IDs, tracking codes, barcode data
- Scale: h1 `text-3xl md:text-4xl font-bold tracking-tight`; h2 `text-xl font-semibold`; label `text-xs font-semibold uppercase tracking-widest`; body `text-sm`

## Elevation & Depth

Admin surfaces use layered depth: base charcoal (#0F0F15) → card overlays (#1A1A22) → glassmorphism panels (backdrop-blur with white 5% inset highlight). Charts lift via `shadow-chart`; glass cards use `shadow-glass` with subtle border glow.

## Structural Zones

| Zone | Dark Mode | Notes |
|------|-----------|-------|
| Header | Charcoal card (`0.14`), thin border-bottom | Logo left, nav center, profile right |
| Content | Charcoal base (`0.08`), alternating card sections | Dual-axis chart hero, metric grid, sidebar charts |
| Footer | Elevated card (`0.14`), border-top | Company info, timestamp |
| Modal/Popover | Dark card (`0.16`), shadow-elevated | Role assignment, confirmation toasts |
| Chatbot Widget | Floating bottom-right, glassmorphism | 380px width, 520px height, rounded-xl |

## Spacing & Rhythm

Dense professional layout: 32px section gaps, 16px card padding, 12px table cell padding. Tight line-height (1.5) for data density. Mobile-first at `sm:` breakpoint.

## Component Patterns

- Buttons: Royal blue filled primary on dark, subtle border on hover. Minimal radius (`4px`).
- Cards: Solid dark default; glassmorphism variant with `backdrop-blur-md`, white/5 border, and `shadow-glass`.
- Badges: Royal blue accent background for admin roles, muted gray for standard users. Mono font for IDs.
- Tables: Subtle horizontal dividers only. Sticky header with dark background.
- Charts: Dual-axis line + area combo. Blue line (`chart-1`), green area (`chart-2`), charcoal grid lines.

## Motion

- Entrance: `slideIn` for chatbot widget (0.4s ease-out). Fade (150ms) for modals and toasts.
- Hover: Royal blue accent brightens on interactive elements. Table rows lift subtly on hover.
- Decorative: None — functional transitions only.

## Constraints

- No gradients on primary surfaces. Glassmorphism limited to cards and chatbot widget.
- Royal blue primary used for charts, active nav, and high-value CTAs only.
- All text meets AA+ contrast on #0F0F15.
- Barcodes hidden from customer view; shown only in admin order details.

## Signature Detail

A thin royal blue left-border accent on active sidebar navigation items, and a translucent glassmorphism chatbot widget with a soft pulse animation on the support avatar — unmistakable enterprise polish.
