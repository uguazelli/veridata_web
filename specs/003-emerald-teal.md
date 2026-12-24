# Spec 003 — Precision Emerald-Teal CTAs, Soft Modern Geometry & Footer Hover Fix

- **Status:** Implemented
- **Target Repo:** `uguazelli/VeriDataWeb` (`https://veridatapro.com`)
- **Last Updated:** 2026-12-24

---

## Objective

Address three visual & usability issues on the live Spec 002 site without altering copy positioning, routing, SEO/JSON-LD, or functionality:

1. **Eliminate Claude-like Terracotta/Orange (`#C44D20` / `#A33D16`):** Replace all primary CTA buttons, accent dots, and the orange focal point in the three generated `.webp` architectural visuals with a cohesive **Precision Emerald-Teal** action palette matched to Veridata Pro's green `VD` monogram (`logo.png`) and optical teal schematics.
2. **Soften Hard / Boxy Geometry:** Upgrade corner radii from sharp `4px–6px` rectangles (and remove flat `border-top: 3px solid` stripes that flatten top corners) to **Soft Modern Enterprise** geometry (`16px–20px` cards & media frames, `11px` buttons & inputs, `999px` pill stack chips and circular status dots) so surfaces feel comfortable and refined on the eyes.
3. **Fix Unreadable Dark-Footer Link Hover:** Prevent `.site-footer .footer-nav .nav-link:hover` and `.active` from inheriting the global light-theme `.nav-link:hover` pill background (`var(--surface-2)` `#EDF1F5`) underneath `#FFFFFF` white text.

---

## 1. Color & Geometry Token Updates (`assets/css/styles.css` & `assets/css/sales.css`)

### 1.1 Action & Accent Tokens (Zero Orange)

| Token / Role | Previous Value | New Value | Usage |
|---|---|---|---|
| `--cta` (Light surfaces & header CTA) | `#C44D20` (Terracotta) | `#0D6E66` (Deep Precision Emerald-Teal) | Primary buttons on light `--paper`/`--surface` and sticky header (`> 6.0:1` contrast with `#FFFFFF`) |
| `--cta-strong` (Light hover) | `#A33D16` | `#09544E` | Hover/active state on light surfaces |
| `--cta-on-ink` (Dark `#0A1822` bands) | `#C44D20` | `#11847B` (Luminous Emerald-Teal) | Primary buttons on `#0A1822` dark hero & closing authority bands (`> 4.6:1` contrast with `#FFFFFF` + subtle `rgba(94, 214, 204, 0.28)` border highlight) |
| `--cta-on-ink-hover` (Dark hover) | `#A33D16` | `#159A8F` | Hover state on dark `#0A1822` bands |
| `--accent` / `--accent-live` | `#0F5E5C` / `#38A39D` | `#0F5E5C` / `#38A39D` (Unchanged) | System links, eyebrows, active nav indicators, dark-band telemetry |

- Verify zero remaining `#C44D20`, `#A33D16`, `#C64B1B`, `#A83D13`, `#a6441e`, or `#843316` hex values in `assets/css/sales.css` and `:root` / active commercial rules in `assets/css/styles.css`.

### 1.2 Soft Modern Enterprise Corner Radii & Card Borders

| Token / Component | Previous Radius | New Radius | Additional Softening |
|---|---|---|---|
| `--radius-xl` (Major containers: `.hero-media-frame`, `.proof-dossier`, `.blueprint-panel`, `.profile-terminal`, `.diagram-wrap`) | `6px` | `20px` | Smooth `1px` perimeter border + soft ambient shadow |
| `--radius-lg` (Cards: `.capability-card`, `.engagement-card`, `.founder-card`, `.credential-card`, `.intake-guarantees`, `.cert-panel`, `.blueprint-node`, `.sticky-note`) | `6px` | `16px` | Remove flat `border-top: 3px solid` stripes on `.engagement-card`, `.credential-card`, and `.intake-guarantees`/`.cert-panel` so all four corners curve cleanly |
| `--radius-md` / `--button-radius` (Buttons `.btn-primary`, `.btn-secondary`, `.sales-header-cta`, `.telemetry-overlay`, form `input`/`select`/`textarea`) | `6px` (`4px` inputs) | `11px` | Comfortable tactile button & input corners |
| `--radius-sm` (Compact UI controls: language switcher pills, menu buttons) | `4px` | `8px` | Softer interactive hit targets |
| `--radius-pill` (`.stack-chip`, `.pill`, `.sales-eyebrow::before`, bullet indicators) | `1px`–`4px` | `999px` | Soft pill badges and circular `6px` eyebrow/list dots instead of `1px` squares |

---

## 2. Dark Footer Hover & Active State Fix (`assets/css/styles.css`)

### Root Cause
In `assets/css/styles.css`, global rules at lines `3816` and `6159` apply `background-color: var(--surface-2)` (`#EDF1F5`) and `border-color: var(--rule-strong)` to `.nav-link:hover, .nav-link.active`. The footer override at line `8813` (`.site-footer .footer-nav .nav-link:hover`) changed `color: #FFFFFF` without resetting `background-color`, producing unreadable white text on a light `#EDF1F5` pill.

### Required CSS Fix
In `.site-footer .footer-nav .nav-link` and `.site-footer .footer-nav .nav-link:is(:hover, :focus-visible, .active)`:
- Explicitly enforce `background: transparent; background-color: transparent; border-color: transparent; box-shadow: none; border-radius: 0; padding: 0;`.
- Default text color: `#C9D6E0`.
- `:hover` and `.active`: `color: #FFFFFF;` with `text-decoration: underline; text-decoration-color: var(--accent-live); text-underline-offset: 0.26em;`.

---

## 3. Architectural Image Asset Update (Remove Orange Focal Dot)

Update the three bespoke `.webp` visuals so their central focal control node uses **illuminated emerald-teal & brushed silver** instead of the terracotta/orange dot (keeping exact dimensions and `fetchpriority` behavior):
- `assets/images/hero-architecture.webp` (`1200×900`) & `assets/images/hero-architecture-small.webp` (`640×480`)
- `assets/images/ai-governance-visual.webp` (`1120×700`)
- `assets/images/integration-topology-visual.webp` (`1120×700`)

*(Note: `assets/images/og-veridata-pro.png` already uses `#0A1822` + `#38A39D` teal with zero orange; verify and keep intact.)*

---

## 4. Cache-Busting & Affected Files

Bump `sales.css?v=002a` → `sales.css?v=003a` across all 30 active HTML pages (`10 × 3` in `en/`, `pt/`, `es/`) so Cloudflare/browser caches immediately pick up the new geometry and CTA palette:

- `assets/css/styles.css`
- `assets/css/sales.css`
- `assets/css/case-studies.css`
- `assets/images/hero-architecture.webp`, `assets/images/hero-architecture-small.webp`, `assets/images/ai-governance-visual.webp`, `assets/images/integration-topology-visual.webp`
- `{en,pt,es}/{index,ai-deployment,integrations,consulting-partners,odoo-integration,healthcare-integration,how-we-work,case-studies,leadership,contact}.html` (cache-buster `?v=003a` update only; zero copy changes)
- `AGENTS.md` (update design tokens table & cache-buster note after verification)

---

## 5. Verification Plan

1. **Zero orange audit:** `rg -ni "#C44D20|#A33D16" assets/css/` returns `0` matches; visual inspection of all `.webp` images confirms zero orange focal dots.
2. **Cache-buster & locale parity:** `rg -c "sales\.css\?v=003a" en pt es` confirms `30/30` active pages; `diff` confirms exact EN/PT/ES parity.
3. **Headless Chromium verification (1440px, 1100px, 390px):**
   - Hover `.site-footer .footer-nav .nav-link` via Playwright `.hover()` and assert computed `backgroundColor` is `rgba(0, 0, 0, 0)` (transparent) and `color` is `rgb(255, 255, 255)` with high contrast against `#0A1822`!
   - Assert computed `borderRadius` on `.capability-card` / `.engagement-card` (`16px`), `.hero-media-frame` / `.proof-dossier` (`20px`), `.btn-primary` (`11px`), and `.stack-chip` (`999px`).
   - Capture before/after screenshots of hero button, rounded cards, and hovered footer link.

## Verification notes

All 30 pages changed only the sales stylesheet query. Chromium confirmed the requested footer hover and radii at 1440, 1100 and 390px. All four WebPs retain their original dimensions.

White on the specified ink-band button measures 4.55:1 normally and 3.47:1 on hover. The latter falls below 4.5:1 for normal text. The existing OG preview has a small orange indicator and remains unchanged as requested.
