# Spec 002 — High-Trust Commercial Redesign

- **Status:** Implemented (branch `feat/002-high-trust-redesign`)
- **Branch:** `feat/002-high-trust-redesign`
- **Target Repo:** `uguazelli/VeriDataWeb` (`https://veridatapro.com`)
- **Primary Buyer:** Consulting firms (delivery leads, practice directors, partner architects) and mid-market/enterprise engineering leaders (VPs of Engineering, Heads of Architecture, Enterprise Integration Leads).
- **Last Updated:** 2026-12-24

---

## 1. Objective, Visual Direction & Scope Boundaries

### Goal
Elevate the live Veridata Pro commercial website from its Spec 001 editorial baseline into a high-trust, architectural engineering presentation (**Crisp Architectural Light & Deep Ink**) across all 30 active pages (`en/`, `pt/`, `es/`), introducing bespoke enterprise visual assets, structured capability/engagement/dossier components, inline HTML/CSS/SVG system blueprints, a unified `leadership.html` layout, a high-trust `contact.html` intake experience, and a deep naval-ink `.site-footer`.

### Visual Direction: Crisp Architectural Light & Deep Ink
- **Palette shift:** Move from warm cream paper (`#F4F1EA` / `#FFFCF7`) to crisp architectural light (`#F6F8FA` paper, `#FFFFFF` elevated surfaces, `#EDF1F5` cool slate bands) anchored by deep naval ink (`#0A1822` / `#102331`) for hero, authority, and footer bands.
- **Color discipline:**
  - **Precision Teal (`#0F5E5C` / `#38A39D`):** System indicators, eyebrow markers, inline links, active nav states, architectural node accents, and focus outlines.
  - **Terracotta (`#C44D20` / `#A33D16`):** Strictly reserved for primary conversion CTAs (`.btn-primary`). Maximum one terracotta CTA button per section/viewport band.
  - **Surfaces & Geometry:** Thin crisp structural rules (`1px solid var(--rule)`), subtle elevated cards with hairline borders and restrained ambient shadow, square-ish architectural geometry (`4px`–`8px` radii). No SaaS purple/neon gradients, no glassmorphic blur blobs, no stock-photo clichés.
- **Typography:**
  - Primary UI & editorial display/body: `Public Sans` (weights `400`, `500`, `600`, `700`).
  - Technical eyebrows, indices, metadata, telemetry, and stack chips: `IBM Plex Mono` (weights `400`, `500`, `600`).
  - Google Fonts `<link>` updated on all 30 active pages:
    ```html
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    ```
- **Cache-busting:** All 30 active pages (10 per locale, **including `leadership.html`**) load:
  ```html
  <link rel="stylesheet" href="../assets/css/sales.css?v=002a">
  ```

### Strict Scope Boundaries & Non-Goals
- **Untouched files:** `en/pricing.html`, `pt/pricing.html`, `es/pricing.html`, `en/privacy.html`, `pt/privacy.html`, `es/privacy.html`, `_redirects`, and `functions/contact.js` MUST NOT be modified.
- **Zero fabrication:** Never invent client names, logos, testimonials, percentages, SLAs, or metrics. Use only factual credentials and pre-existing verified claims already on disk (`15+` years, Deloitte, Accenture, Ubisoft, CSL, MuleSoft, AWS, API-Led).
- **Preserve routes & anchors:** All existing filenames, clean canonical URLs, `hreflang` alternates, `?topic=ai|integration|partnership` form preselection, and case study anchor IDs (`#detailView-mulesoft-plasma`, `#detailView-interior-logistics`, `#detailView-chatwoot-crm`) remain intact.
- **Pure static stack:** HTML5 + CSS3 + vanilla JS only; no frameworks, build tools, or npm packages.

---

## 2. Exact CSS Token Table (`assets/css/styles.css` & `assets/css/sales.css`)

All Wave 2 workers MUST use these exact CSS custom properties (no ad-hoc hex colors in page markup or inline styles).

| Token | Value | Role / Usage |
|---|---|---|
| `--sans` | `"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Headings (`700`), UI/links (`600`), body (`400`/`500`) |
| `--mono` | `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace` | Eyebrows, indices, telemetry, stack chips, blueprint labels, engagement meta |
| `--paper` | `#F6F8FA` | Primary page & architectural light section background |
| `--surface` | `#FFFFFF` | Elevated cards, inputs, panels, light headers |
| `--surface-2` | `#EDF1F5` | Cool slate alternating bands, soft containers, chip fills |
| `--ink` | `#0A1822` | Deep naval ink: hero band, authority closing band, `.site-footer`, primary headings on light |
| `--ink-elevated` | `#102331` | Elevated panels/cards on dark ink surfaces (telemetry card, dark blueprint nodes) |
| `--ink-rule` | `rgba(255, 255, 255, 0.14)` | Hairline borders inside dark `--ink` bands |
| `--ink-text` | `#F1F5F9` | Primary text on `--ink` bands |
| `--ink-muted` | `#B8C7D4` | Secondary body copy on `--ink` bands (WCAG AA compliant on `#0A1822`) |
| `--text` | `#1C2A35` | Primary body copy on light surfaces |
| `--text-muted` | `#4A5A68` | Secondary copy, card descriptions, captions on light surfaces |
| `--text-dim` | `#5F707E` | Tertiary metadata, mono labels on light surfaces |
| `--rule` | `#D8E0E8` | Standard `1px` hairline border on light surfaces |
| `--rule-strong` | `#B9C5D1` | Emphasized top rules, card hover borders, input borders |
| `--accent` | `#0F5E5C` | Precision teal: links, active nav, eyebrow indicator on light, focus outlines |
| `--accent-live` | `#38A39D` | Bright teal: eyebrow indicator on dark, live status dots, dark-band highlights |
| `--accent-soft` | `rgba(15, 94, 92, 0.08)` | Subtle teal tint for accent blueprint nodes & badges |
| `--cta` / `--sales-action` | `#C44D20` | Terracotta primary CTA background & border ONLY |
| `--cta-strong` / `--sales-action-hover` | `#A33D16` | Terracotta primary CTA hover/active background & border |
| `--blue` | `#1A56B5` | Rare focus/data reference accent |
| `--radius-sm` | `4px` | Stack chips, inputs, telemetry badges, square indicators |
| `--radius-md` | `6px` | Buttons, elevated cards, blueprint panels, media frames |
| `--shadow-card` | `0 1px 2px rgba(10, 24, 34, 0.05), 0 4px 12px rgba(10, 24, 34, 0.04)` | Subtle architectural elevation on `.capability-card`, `.engagement-card`, `.proof-dossier`, `.credential-card` |
| `--shadow-ink` | `0 12px 32px rgba(4, 12, 18, 0.36)` | Elevated dark telemetry overlay & hero media frame |

---

## 3. Exact Component & HTML Class Contract

Wave 2 workers (`design-system`, `en-redesign`, `pt-redesign`, `es-redesign`) MUST adhere strictly to these class names and DOM structures so styling, responsiveness, accessibility, and localization align 1:1.

### 3.1 `.sales-eyebrow`
Used above section headings (`h1`, `h2`) to establish architectural hierarchy.
- **Visual:** `IBM Plex Mono`, `0.75rem`, `font-weight: 500`, `letter-spacing: 0.08em`, `text-transform: uppercase`, `display: inline-flex; align-items: center; gap: 0.5rem`.
- **Indicator:** `::before` pseudo-element renders a `6px × 6px` square (`border-radius: 1px`) filled with `var(--accent)` on light bands and `var(--accent-live)` on `--ink` bands.
```html
<p class="sales-eyebrow">ENTERPRISE INTEGRATION &amp; PRODUCTION AI</p>
```

### 3.2 Homepage Hero Stage (`.hero-stage`, `.hero-media-frame`, `.telemetry-overlay`)
Full-bleed deep naval ink (`--ink`) hero band replacing the split cream/white hero on `index.html`.
- `.hero-stage`: 2-column grid (`minmax(0, 1.12fr) minmax(0, 0.98fr)`) inside `.sales-wrap`, collapsing to 1 column at `<= 960px`.
- `.hero-media-frame`: Framed container (`border: 1px solid var(--ink-rule); border-radius: var(--radius-md); background: var(--ink-elevated); overflow: hidden; position: relative; box-shadow: var(--shadow-ink)`). Holds `<picture>` / `<img>` using `../assets/images/hero-architecture.webp` (`1200×900`, `srcset` with `hero-architecture-small.webp 640w`, `fetchpriority="high"`).
- `.telemetry-overlay`: Anchored bottom-left/bottom-inset glass-slate readout card (`background: rgba(16, 35, 49, 0.88); backdrop-filter: blur(8px); border: 1px solid var(--ink-rule); border-radius: var(--radius-sm)`) displaying factual architecture boundaries (no fabricated live metrics — e.g., `STACK: MULESOFT · SAP CPI · AWS`, `CONTROL: DETERMINISTIC + AUDIT TRAIL`).
```html
<section class="sales-home-intro">
  <div class="sales-wrap">
    <div class="hero-stage">
      <div class="sales-home-copy">
        <p class="sales-eyebrow">ENTERPRISE ARCHITECTURE · PRINCIPAL-LED</p>
        <h1><span>Enterprise integration.</span> <span>Reliable AI in production.</span></h1>
        <p class="sales-lede">...</p>
        <div class="sales-actions">
          <a class="btn-primary" href="contact.html">Discuss your project</a>
          <a class="sales-link" href="https://calendly.com/veridata/discovery" target="_blank" rel="noopener">Book a call</a>
        </div>
      </div>
      <div class="hero-media-frame">
        <img src="../assets/images/hero-architecture.webp"
             srcset="../assets/images/hero-architecture-small.webp 640w, ../assets/images/hero-architecture.webp 1200w"
             sizes="(max-width: 960px) 100vw, 48vw"
             width="1200" height="900" fetchpriority="high" decoding="async" alt="...">
        <div class="telemetry-overlay" aria-label="Architecture scope">
          <span class="telemetry-row"><strong>SYSTEMS</strong> MuleSoft · SAP CPI · AWS</span>
          <span class="telemetry-row"><strong>GOVERNANCE</strong> Deterministic · Auditable</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

### 3.3 Authority Trust Strip (`.trust-strip`, `.trust-grid`, `.trust-item`)
Immediately below the homepage hero (above-the-fold on `1440px` desktop), on `--surface-2` (`#EDF1F5`) with `1px solid var(--rule)` top and bottom borders.
- `.trust-grid`: 4-column CSS grid (`repeat(4, minmax(0, 1fr))`), collapsing to 2 columns at `<= 960px` and 1 column at `<= 540px`.
- `.trust-item`: Hairline left divider (`border-left: 1px solid var(--rule)` on siblings), containing a mono label (`span` / `dt`) and concise factual value (`strong` / `dd`).
- **Four factual items (exact EN copy):**
  1. `15+ YEARS` — `Enterprise integration & cloud delivery`
  2. `CERTIFIED ARCHITECT` — `MuleSoft & AWS certified principal`
  3. `ENTERPRISE PEDIGREE` — `Deloitte · Accenture · Ubisoft · CSL`
  4. `DIRECT OWNERSHIP` — `Principal-led from design to handover`
```html
<section class="trust-strip" aria-label="Engineering credentials">
  <div class="sales-wrap">
    <dl class="trust-grid">
      <div class="trust-item"><dt>15+ YEARS</dt><dd>Enterprise integration &amp; cloud delivery</dd></div>
      <div class="trust-item"><dt>CERTIFIED ARCHITECT</dt><dd>MuleSoft &amp; AWS certified principal</dd></div>
      <div class="trust-item"><dt>ENTERPRISE PEDIGREE</dt><dd>Deloitte · Accenture · Ubisoft · CSL</dd></div>
      <div class="trust-item"><dt>DIRECT OWNERSHIP</dt><dd>Principal-led from design to handover</dd></div>
    </dl>
  </div>
</section>
```

### 3.4 Capability Cards (`.capability-grid`, `.capability-card`, `.capability-index`, `.stack-chips`, `.stack-chip`)
Replaces flat `.sales-offers` on `index.html` (and reusable for 2-column capability spotlights).
- `.capability-grid`: 2-column grid (`repeat(2, minmax(0, 1fr))`), `gap: 1.5rem`, using CSS subgrid (`grid-template-rows: subgrid; grid-row: span 4`) on desktop (`> 760px`) so indices, headings, descriptions, and bottom chip/CTA rows align horizontally across both cards.
- `.capability-card`: Elevated `--surface` (`#FFFFFF`), `1px solid var(--rule)`, `border-radius: var(--radius-md)`, `box-shadow: var(--shadow-card)`, `padding: 1.75rem`, hover border shifts to `var(--accent)` with subtle top-accent bar or `.sales-arrow` highlight.
- `.capability-index`: `IBM Plex Mono`, `0.75rem`, `color: var(--accent)`, e.g. `01 / PRODUCTION AI` and `02 / ENTERPRISE INTEGRATION`.
- `.stack-chips` / `.stack-chip`: Flex wrap row of compact monospace tags (`background: var(--surface-2); border: 1px solid var(--rule); border-radius: var(--radius-sm); font-family: var(--mono); font-size: 0.75rem; padding: 0.25rem 0.55rem`).
```html
<div class="capability-grid">
  <a class="capability-card" href="ai-deployment.html" data-reveal>
    <span class="capability-index">01 / PRODUCTION AI</span>
    <h3>Production AI &amp; Agent Workflows</h3>
    <p>Deploy AI workflows with deterministic controls, human approvals, and audit trails—integrated directly into your existing ERP, CRM, and cloud systems.</p>
    <div class="capability-foot">
      <ul class="stack-chips" aria-label="Core controls">
        <li class="stack-chip">Schema Guardrails</li>
        <li class="stack-chip">Human Approval</li>
        <li class="stack-chip">Audit Trails</li>
      </ul>
      <svg class="sales-arrow" ...></svg>
    </div>
  </a>
  ...
</div>
```

### 3.5 System Architecture Blueprint Panel (`.blueprint-panel`, `.blueprint-head`, `.blueprint-flow`, `.blueprint-node`, `.blueprint-node.is-accent`, `.blueprint-arrow`)
Pure HTML/CSS/SVG architectural schematic block used on `index.html`, `ai-deployment.html`, `integrations.html`, `odoo-integration.html`, and `healthcare-integration.html` to visually demonstrate system boundaries without heavy external runtime dependencies.
- `.blueprint-panel`: Framed schematic container (`background: var(--surface); border: 1px solid var(--rule-strong); border-radius: var(--radius-md); padding: 1.5rem`). Also supports `.blueprint-panel.is-dark` (`background: var(--ink-elevated); border-color: var(--ink-rule); color: var(--ink-text)`) when placed inside dark bands.
- `.blueprint-head`: Flex header (`justify-content: space-between; align-items: center; padding-bottom: 1rem; margin-bottom: 1.25rem; border-bottom: 1px solid var(--rule)`) with mono title and optional spec tag.
- `.blueprint-flow`: Horizontal responsive pipeline (`display: flex; align-items: stretch; gap: 0.75rem`), stacking vertically (`flex-direction: column`) at `<= 820px`.
- `.blueprint-node`: Equal-flex architectural node (`flex: 1; padding: 1rem; border: 1px solid var(--rule); border-radius: var(--radius-sm); background: var(--paper)`), containing a mono layer label (`span`), title (`strong`), and concise detail (`p`).
- `.blueprint-node.is-accent`: Highlighted governance/orchestration layer (`border-color: var(--accent); background: var(--accent-soft)`).
- `.blueprint-arrow`: Inline SVG connector (`→` on desktop, rotates `90deg` on `<= 820px`, `aria-hidden="true"`).
```html
<div class="blueprint-panel" data-reveal>
  <div class="blueprint-head">
    <span class="sales-eyebrow">REFERENCE TOPOLOGY</span>
    <span class="stack-chip">3-TIER API-LED</span>
  </div>
  <div class="blueprint-flow">
    <div class="blueprint-node">
      <span>EXPERIENCE LAYER</span>
      <strong>Salesforce &amp; Mobile</strong>
      <p>Channel-specific contracts &amp; auth boundaries</p>
    </div>
    <span class="blueprint-arrow" aria-hidden="true">→</span>
    <div class="blueprint-node is-accent">
      <span>PROCESS &amp; GOVERNANCE</span>
      <strong>MuleSoft Orchestration</strong>
      <p>PII-safe hashing, retries &amp; compliance events</p>
    </div>
    <span class="blueprint-arrow" aria-hidden="true">→</span>
    <div class="blueprint-node">
      <span>SYSTEM LAYER</span>
      <strong>Oracle DMS &amp; Registry</strong>
      <p>Decoupled core access &amp; audit logging</p>
    </div>
  </div>
</div>
```

### 3.6 Commercial Engagement Models (`.engagement-grid`, `.engagement-card`, `.engagement-meta`)
Used on `index.html`, `consulting-partners.html`, and `how-we-work.html` to make hiring paths scannable for consulting delivery leads and VPs of Engineering.
- `.engagement-grid`: 3-column grid (`repeat(3, minmax(0, 1fr))`), collapsing to 1 column at `<= 860px`.
- `.engagement-card`: Elevated `--surface` card (`border: 1px solid var(--rule); border-top: 3px solid var(--accent); border-radius: var(--radius-md); padding: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; box-shadow: var(--shadow-card)`).
- `.engagement-meta`: `IBM Plex Mono`, `0.75rem`, `color: var(--accent)` top label.
- **Three standardized models (EN):**
  1. `01 · Scoped Production Workflow` — Deliver one governed AI workflow or critical integration into production with clear acceptance criteria and handover.
  2. `02 · Dedicated Workstream Ownership` — Embed alongside your architects or own a MuleSoft, SAP CPI, or AWS workstream end-to-end on active client accounts.
  3. `03 · Stalled Rollout Rescue` — Diagnose integration bottlenecks, reliability gaps, or stuck AI pilots, define the smallest viable release, and stabilize operations.

### 3.7 Architectural Proof Dossier (`.proof-dossier`, `.dossier-header`, `.dossier-grid`, `.dossier-col`, `<details class="case-architecture">`)
Used on `index.html` (featured MuleSoft case) and `case-studies.html` (all 3 cases).
- `.proof-dossier`: `--surface` elevated dossier container (`border: 1px solid var(--rule-strong); border-radius: var(--radius-md); padding: clamp(1.5rem, 3vw, 2.25rem); box-shadow: var(--shadow-card)`).
- `.dossier-header`: Top row with eyebrow/sector tag, `<h2>` title, stack chips (`.stack-chips`), and primary link.
- `.dossier-grid`: 3-column structured summary (`grid-template-columns: repeat(3, minmax(0, 1fr))`, `1fr` at `<= 820px`) separated by hairline rules.
- `.dossier-col`: Individual dossier column (`EXPERIENCE LAYER` / `PROCESS & SYSTEM APIS` / `COMPLIANCE & EVENTS`, or `CHALLENGE` / `ARCHITECTURE` / `OUTCOME`).
- `<details class="case-architecture">`: Smooth disclosure using modern CSS `interpolate-size: allow-keywords` + `::details-content` transition (with graceful instant fallback where unsupported), custom rotating SVG chevron (`summary::marker` hidden), and clean architectural decision cards (`.sticky-notes-container` rendered as a 2-column crisp bordered decision grid instead of slanted sticky notes).

### 3.8 Partner & Founder Split (`.partner-founder-grid`, `.founder-card`)
Used on `index.html` (and reusable on `consulting-partners.html`).
- `.partner-founder-grid`: 2-column grid (`minmax(0, 1.05fr) minmax(0, 0.95fr)`), collapsing to 1 column at `<= 860px`.
- `.founder-card`: Framed `--surface` card (`border: 1px solid var(--rule); border-radius: var(--radius-md); padding: 1.75rem; box-shadow: var(--shadow-card)`) featuring a crisp framed portrait (`../assets/images/ugo-guazelli.jpg`, `88px × 88px`, `border-radius: var(--radius-sm)`, `border: 1px solid var(--rule)`), `Ugo Guazelli` heading, role subtitle (`Founder & Principal Engineer`), pedigree chips (`Deloitte`, `Accenture`, `Ubisoft`, `CSL`, `MuleSoft`, `AWS`), bio copy, and link to `leadership.html`.

### 3.9 Unified Leadership Profile (`.profile-hero`, `.profile-grid`, `.credential-grid`, `.credential-card`)
Migrates `{en,pt,es}/leadership.html` onto `sales.css?v=002a` so typography, palette, header spacing, and stat cards match the rest of the commercial site and resolve legacy `.stat-card` text overflow.
- `.profile-hero`: Dark `--ink` intro band with framed portrait (`ugo-guazelli.jpg`), `Ugo Guazelli` H1, mono capability line (`MuleSoft · SAP CPI · AWS · Production AI · API-Led`), and primary contact CTA.
- `.credential-grid`: 4-column responsive grid (`repeat(4, minmax(0, 1fr))`, 2-col at `<= 860px`, 1-col at `<= 500px`) replacing legacy `.stat-card`.
- `.credential-card`: Crisp `--surface` card (`border: 1px solid var(--rule); border-top: 2px solid var(--accent); padding: 1.25rem; min-width: 0`) with `overflow-wrap: break-word` so `15+`, `MuleSoft`, `AWS`, and `API-Led` never clip or overflow at any viewport.
- `.profile-grid`: 2-column layout (`minmax(0, 1.25fr) minmax(0, 0.75fr)`) pairing the structured career timeline (Veridata Pro, Deloitte, CSL, Ubisoft, Accenture, Alithya) alongside certifications & technical stack cards.

### 3.10 High-Trust Contact Intake (`.intake-grid`, `.intake-guarantees`, `.guarantee-list`)
Upgrades `{en,pt,es}/contact.html` while keeping the exact form `action="/contact"`, `name` attributes (`name`, `email`, `company`, `topic`, `message`, `lang`), and `assets/js/contact-form.js` behavior intact.
- `.intake-grid`: 2-column grid (`minmax(0, 1.35fr) minmax(0, 0.85fr)`), collapsing to 1 column at `<= 860px`.
- `.intake-guarantees`: Elevated `--surface-2` / `--surface` panel (`border: 1px solid var(--rule-strong); border-top: 3px solid var(--ink); border-radius: var(--radius-md); padding: 1.75rem`) alongside the form.
- `.guarantee-list`: Structured list of direct principal-engineering intake expectations (no sales handoff, direct principal review, clear scoped first step, NDA-ready) plus Calendly booking link, `hello@veridatapro.com`, and WhatsApp link.

### 3.11 Deep Naval Ink Footer (`.site-footer`, `.footer-tagline`)
Updates `components/footer.html`, `assets/css/styles.css`, and `assets/js/main.js`:
- `.site-footer` styled on `background: var(--ink)` (`#0A1822`), `color: var(--ink-text)`, `border-top: 1px solid var(--ink-rule)`.
- Crisp white wordmark (`color: #FFFFFF`) and high-contrast logo presentation.
- `.footer-tagline`: Concise mono/editorial tagline below the brand mark (`data-i18n="footer.tagline"`), e.g., `Senior enterprise integration & production AI engineering.`
- Direct contact block with styled `hello@veridatapro.com` and Calendly link (`data-i18n="footer.book"`, `https://calendly.com/veridata/discovery`), plus Wyoming registration and copyright.

### 3.12 Scroll Reveal (`[data-reveal]`)
Progressive, motion-safe reveal for secondary cards and blueprint panels:
- **CSS (`sales.css`):**
  ```css
  @media (prefers-reduced-motion: no-preference) {
    .js-reveal [data-reveal] {
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
                  transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .js-reveal [data-reveal="visible"] {
      opacity: 1;
      transform: translateY(0);
    }
  }
  ```
- **JS (`assets/js/main.js`):** Adds `document.documentElement.classList.add('js-reveal')` only when `IntersectionObserver` is supported and `prefers-reduced-motion: reduce` is not active; observes `[data-reveal]` elements (`rootMargin: '0px 0px -40px 0px'`, `threshold: 0.08`) and sets `el.dataset.reveal = 'visible'` once intersected, then unobserves. Never hide above-the-fold hero elements with `[data-reveal]`.

---

## 4. Bespoke Visual Assets Table (`assets/images/`)

Generated by `visual-assets` on branch `feat/002-high-trust-redesign` following the Crisp Architectural Light & Deep Ink palette (`#0A1822`, `#0F5E5C`, `#38A39D`, `#C44D20` minimal accent). Zero stock clichés, zero fabricated client logos or fake metrics.

| File | Dimensions | Aspect | Where Used | Visual Direction |
|---|---|---|---|---|
| `assets/images/hero-architecture.webp` | `1200×900` | `4:3` | `{en,pt,es}/index.html` `.hero-media-frame` (replaces `operations-studio.webp`) | Architectural isometric/schematic dark naval ink (`#0A1822`) enterprise systems topology with crisp precision-teal (`#38A39D`) data conduits linking API, ERP, and governed AI nodes |
| `assets/images/hero-architecture-small.webp` | `640×480` | `4:3` | `{en,pt,es}/index.html` responsive `srcset` (`640w`) | Downscaled crisp WebP variant of `hero-architecture.webp` |
| `assets/images/ai-governance-visual.webp` | `1120×700` | `16:10` | `{en,pt,es}/ai-deployment.html` | Crisp architectural visual depicting deterministic policy gates, human review checkpoint, and structured audit trail connecting AI workflows to enterprise APIs |
| `assets/images/integration-topology-visual.webp` | `1120×700` | `16:10` | `{en,pt,es}/integrations.html` | Crisp architectural visual depicting 3-tier API-led connectivity and event-driven messaging across MuleSoft, SAP CPI, and AWS |
| `assets/images/og-veridata-pro.png` | `1200×630` | `1.91:1` | `og:image` / `twitter:image` across all 30 active pages | Updated branded social card on `#0A1822` deep naval ink with precision teal `#38A39D` architectural grid accent, `Public Sans` 700 headline, and crisp Veridata Pro mark |

*(Note: Retain `operations-studio.webp` and other legacy unreferenced images untouched on disk per repository convention; do not delete them in this spec.)*

---

## 5. EN / PT-BR / ES Commercial UI Glossary Additions

Extends the Spec 001 glossary (`specs/001-enterprise-repositioning.md` §5.5). Platform names (`MuleSoft`, `SAP CPI`, `AWS`, `Odoo`, `Salesforce Health Cloud`, `ERP`, `CRM`, `API`) remain exact across all locales.

### 5.1 New `assets/js/main.js` i18n Keys (Shared Chrome)
| Key | EN (Inline default in `footer.html`) | PT-BR (`translations.pt`) | ES (`translations.es`) |
|---|---|---|---|
| `footer.tagline` | `Senior enterprise integration & production AI engineering.` | `Engenharia sênior em integração corporativa e IA em produção.` | `Ingeniería senior en integración empresarial e IA en producción.` |
| `footer.book` | `Book a discovery call` | `Agendar conversa inicial` | `Agendar llamada inicial` |

### 5.2 New Commercial Section & Component Copy Glossary
| Element | EN (Source of Truth) | PT-BR (`você` / `sua equipe`) | ES (`tú` / `tu equipo`) |
|---|---|---|---|
| Hero eyebrow | `ENTERPRISE ARCHITECTURE · PRINCIPAL-LED` | `ARQUITETURA CORPORATIVA · LIDERANÇA PRINCIPAL` | `ARQUITECTURA EMPRESARIAL · LIDERAZGO PRINCIPAL` |
| Trust item 1 | `15+ YEARS` — `Enterprise integration & cloud delivery` | `15+ ANOS` — `Integração corporativa e arquitetura em nuvem` | `15+ AÑOS` — `Integración empresarial y arquitectura en la nube` |
| Trust item 2 | `CERTIFIED ARCHITECT` — `MuleSoft & AWS certified principal` | `ARQUITETO CERTIFICADO` — `Principal certificado em MuleSoft e AWS` | `ARQUITECTO CERTIFICADO` — `Principal certificado en MuleSoft y AWS` |
| Trust item 3 | `ENTERPRISE PEDIGREE` — `Deloitte · Accenture · Ubisoft · CSL` | `HISTÓRICO CORPORATIVO` — `Deloitte · Accenture · Ubisoft · CSL` | `TRAYECTORIA EMPRESARIAL` — `Deloitte · Accenture · Ubisoft · CSL` |
| Trust item 4 | `DIRECT OWNERSHIP` — `Principal-led from design to handover` | `RESPONSABILIDADE DIRETA` — `Liderança sênior do desenho à operação` | `PROPIEDAD DIRECTA` — `Liderazgo senior del diseño a la entrega` |
| Capability index 1 | `01 / PRODUCTION AI` | `01 / IA EM PRODUÇÃO` | `01 / IA EN PRODUCCIÓN` |
| Capability index 2 | `02 / ENTERPRISE INTEGRATION` | `02 / INTEGRAÇÃO CORPORATIVA` | `02 / INTEGRACIÓN EMPRESARIAL` |
| Engagement model 1 | `01 · Scoped Production Workflow` | `01 · Fluxo em Produção com Escopo Fechado` | `01 · Flujo en Producción con Alcance Definido` |
| Engagement model 2 | `02 · Dedicated Workstream Ownership` | `02 · Liderança Dedicada de Frente Técnica` | `02 · Liderazgo Dedicado de Frente Técnico` |
| Engagement model 3 | `03 · Stalled Rollout Rescue` | `03 · Resgate de Implantação Parada` | `03 · Rescate de Despliegue Estancado` |
| Blueprint eyebrow | `REFERENCE TOPOLOGY` | `TOPOLOGIA DE REFERÊNCIA` | `TOPOLOGÍA DE REFERENCIA` |
| Intake guarantees heading | `What happens next` | `O que acontece a seguir` | `Qué sucede a continuación` |
| Intake guarantee 1 | `Direct review by a principal engineer—no sales handoff` | `Análise direta com engenheiro principal — sem repasse comercial` | `Revisión directa con un ingeniero principal — sin traspaso comercial` |
| Intake guarantee 2 | `Response within one business day with initial architecture questions` | `Resposta em até um dia útil com perguntas iniciais de arquitetura` | `Respuesta en un día hábil con preguntas iniciales de arquitectura` |
| Intake guarantee 3 | `Clear, scoped first step before any long-term commitment` | `Primeiro passo claro e delimitado antes de qualquer compromisso longo` | `Primer paso claro y acotado antes de cualquier compromiso largo` |
| Intake guarantee 4 | `NDA-ready for consulting partner accounts and regulated environments` | `Pronto para NDA em contas de consultoria e ambientes regulados` | `Listo para NDA en cuentas de consultoras y entornos regulados` |

---

## 6. Page-by-Page Rollout Matrix (30 Active Pages)

All 10 active pages per locale (`en/`, `pt/`, `es/`) receive:
- `Public Sans` (400/500/600/700) + `IBM Plex Mono` (400/500/600) font import.
- `../assets/css/sales.css?v=002a` stylesheet reference.
- Preserved canonicals, `hreflang`, OG/Twitter meta tags (pointing to updated `og-veridata-pro.png`), and JSON-LD.

| Page | Key Spec 002 Upgrades |
|---|---|
| `index.html` | Deep ink `.hero-stage` with `hero-architecture.webp` + `.telemetry-overlay`; `.trust-strip`; `.capability-grid` (subgrid cards); `.blueprint-panel` preview; `.engagement-grid` (3 models); `.proof-dossier` (MuleSoft plasma case); `.partner-founder-grid` + `.founder-card`; deep ink closing CTA |
| `ai-deployment.html` | Crisp intro with `.sales-eyebrow`; `ai-governance-visual.webp`; `.blueprint-panel` (Input → Policy/Schema Gate → Human Approval → ERP/CRM + Audit Log); structured capability rows + `#forward-deployed` band |
| `integrations.html` | Crisp intro with `.sales-eyebrow`; `integration-topology-visual.webp`; `.blueprint-panel` (Experience → Process → System APIs / Event Bus); MuleSoft / SAP CPI / AWS rows; specialized Healthcare & Odoo links |
| `consulting-partners.html` | Crisp intro with `.sales-eyebrow`; `.engagement-grid` (3 partner delivery models); `.partner-founder-grid` / `.founder-card` proof; account context CTA |
| `case-studies.html` | Crisp intro + `.case-index`; 3 `.proof-dossier` sections (`#detailView-mulesoft-plasma`, `#detailView-interior-logistics`, `#detailView-chatwoot-crm`); upgraded `<details class="case-architecture">` with smooth disclosure & clean architectural decision grid |
| `how-we-work.html` | Crisp intro with `.sales-eyebrow`; 3-step delivery sequence + `.engagement-grid` alignment |
| `odoo-integration.html` | Crisp intro with `.sales-eyebrow`; `.blueprint-panel` (Storefront/3PL/Finance → External Integration Layer → Odoo Core); structured rows |
| `healthcare-integration.html` | Crisp intro with `.sales-eyebrow`; `.blueprint-panel` (Clinical/Mobile → API-Led + PII-Safe Hashing → Registry/DMS); structured rows |
| `leadership.html` | Migrated to `sales.css?v=002a`; `.profile-hero`, 4-col `.credential-grid` (`.credential-card` fixing `.stat-card` overflow), `.profile-grid` timeline & certifications, closing CTA |
| `contact.html` | Crisp intro with `.sales-eyebrow`; `.intake-grid` pairing existing `/contact` form (`contact-form.js` preserved) with `.intake-guarantees` + `.guarantee-list`, Calendly, email, and WhatsApp |

---

## 7. Verification Criteria

Before marking Spec 002 `Implemented`, all automated and visual checks must pass:

### Automated Checks
1. **Locale filename parity:**
   ```bash
   diff <(ls en | sort) <(ls pt | sort) && diff <(ls en | sort) <(ls es | sort)
   ```
2. **Cache-buster parity (30 matches total — 10 per locale):**
   ```bash
   rg -c "sales\.css\?v=002a" en pt es
   ```
   Zero matches for old `?v=7fc5617`.
3. **Font parity (30 matches total):** `IBM+Plex+Mono` and `Public+Sans` loaded on all 30 active pages.
4. **Asset references:** Every referenced image in `en/`, `pt/`, `es/`, and `components/` exists on disk in `assets/images/`; zero references to `operations-studio.webp` remain on `index.html`.
5. **Untouched files check:** `git diff --name-only main` contains zero edits to `{en,pt,es}/pricing.html`, `{en,pt,es}/privacy.html`, `_redirects`, or `functions/contact.js`.
6. **Brand & fabrication check:** Zero occurrences of `VeriData` (legacy casing) in edited pages; zero fabricated client names, logos, or metrics; zero SMB residue.

### Browser / Playwright Visual & Functional Verification
Serve locally over HTTP (`python3 -m http.server 8000`) and verify with Playwright at **`1440px` (desktop)**, **`1100px` (compact desktop breakpoint)**, and **`390px` (mobile)**:
1. **Zero console errors & zero 404 network responses** across `en/`, `pt/`, `es/` key pages (`index.html`, `ai-deployment.html`, `integrations.html`, `consulting-partners.html`, `case-studies.html`, `leadership.html`, `contact.html`).
2. **Zero horizontal overflow (`scrollWidth <= clientWidth`)** at `1440px`, `1100px`, and `390px` on all tested pages—specifically confirming `leadership.html` `.credential-card` items do not clip or overflow.
3. **Desktop nav integrity:** At `1100px` and `1440px`, header nav links remain single-line without wrapping; at `390px`, `<dialog id="mobile-menu">` opens, displays translated links, and closes cleanly.
4. **Interactive elements:**
   - Language switcher preserves path, query, and hash across EN / PT / ES.
   - `case-studies.html` `<details class="case-architecture">` toggles open smoothly and renders Mermaid diagrams + decision cards.
   - `contact.html?topic=ai`, `?topic=integration`, and `?topic=partnership` preselect `#topic` properly.
   - `[data-reveal]` elements transition to visible on scroll and remain visible when `prefers-reduced-motion: reduce` is enabled.
5. **Visual contrast & polish:** Deep ink `#0A1822` hero/footer contrast passes WCAG AA, terracotta `#C44D20` is restricted to primary CTAs, bespoke WebP images render crisply without distortion, and `.site-footer` displays translated `.footer-tagline` and Calendly link in EN, PT, and ES.
