# AGENTS.md — Veridata Pro Website

This file documents the current repository state, architecture, conventions, and spec-driven development workflow for `VeriDataWeb` (`https://veridatapro.com`). Read this before proposing or executing changes.

---

## 1. Project Overview & Tech Stack

- **Architecture:** Pure static multi-page HTML5 + CSS3 + vanilla JavaScript (ES modules where needed).
- **Frameworks / Bundlers / Package Managers:** None. There is no `package.json`, `node_modules/`, build pipeline, or JS/CSS transpiler.
- **Hosting & Serverless Backend:** Cloudflare Pages static hosting from the repository root.
  - `_redirects`: 301 redirect rules for retired routes.
  - `functions/contact.js`: Cloudflare Pages Function exporting `onRequestPost` for `POST /contact`. Accepts `application/json` or `application/x-www-form-urlencoded` payloads (`name`, `email`, `company`, `message`, `lang`, `topic`), maps `topic` via a `Map` (`ai`, `integration`, `partnership`), and forwards emails via the Resend API (`https://api.resend.com/emails`).
    - Environment variables: `RESEND_API_KEY` (required), `CONTACT_TO_EMAIL` (default: `hello@veridatapro.com`), `CONTACT_FROM_EMAIL` (default: `onboarding@resend.dev`).
- **External Runtime Dependencies (CDN):**
  - Google Fonts: `Public Sans` (weights `400`, `500`, `600`, `700`) and `IBM Plex Mono` (weights `400`, `500`, `600`). Legacy `privacy.html` also loads `Material Symbols Outlined`.
  - Case studies use local inline SVG and the Web Animations API. Keep static steps available without JavaScript.

### Build, Lint & Dev Commands

- **Build command:** None (static files are deployed directly from root).
  - *Manual cache-busting:* Active commercial pages load `../assets/css/sales.css?v=003a`. Whenever `assets/css/sales.css` is modified, update the `?v=` query parameter across all 30 referencing HTML files (10 per locale, including `leadership.html`).
- **Local dev preview:** Must be served over HTTP (not `file://`) because `assets/js/main.js` fetches `components/header.html` and `components/footer.html` dynamically:
  - Static HTTP server: `python3 -m http.server 8000` (preview at `http://localhost:8000/en/`).
  - Cloudflare Pages local emulation (to test `_redirects` and `POST /contact`): `npx wrangler pages dev .` (requires Wrangler if installed).
- **Lint / Automated tests:** None configured. Run these checks manually after edits:
  - Locale filename parity:
    ```bash
    diff <(ls en | sort) <(ls pt | sort) && diff <(ls en | sort) <(ls es | sort)
    ```
  - `sales.css` cache-buster parity across locales:
    ```bash
    rg -n "sales\.css" en pt es
    ```
  - Metadata / residual copy / link checks with `rg`, plus visual inspection over local HTTP at desktop (`>= 1200px`) and mobile (`<= 860px`, `<= 620px`) breakpoints.

---

## 2. Directory Structure & Key Files

```text
.
├── AGENTS.md                           # This guide (baseline state + spec workflow)
├── specs/                              # Approved and draft specs before any code changes
│   ├── 001-enterprise-repositioning.md  # Implemented
│   └── 002-high-trust-commercial-redesign.md  # Implemented
├── .agents/skills/veridata-design-system/SKILL.md  # Brand visual guidelines ("Sturdy & Clear")
├── index.html                          # Root browser language redirector (window.enableLanguageRedirect = true)
├── _redirects                          # Cloudflare Pages 301 redirects
├── sitemap.xml                         # Clean-URL sitemap with en / pt-BR / es / x-default hreflang alternates
├── robots.txt                          # Allows all crawlers, points to sitemap.xml
├── llms.txt                            # Plain-text summary for AI crawlers/assistants
├── Veridata_Pro_Reference_Architectures.{docx,pdf}  # Reference architecture documents
├── components/
│   ├── header.html                     # Shared desktop nav + mobile <dialog id="mobile-menu">
│   ├── footer.html                     # Shared deep naval-ink footer (brand, tagline, social, services, company, legal)
│   └── critical-support.html           # Legacy unreferenced partial (not loaded by any page)
├── functions/
│   └── contact.js                      # Cloudflare Pages Function (POST /contact → Resend)
├── assets/
│   ├── css/
│   │   ├── styles.css                  # ~8,880 lines: :root tokens, legacy pages, shared header/footer
│   │   ├── sales.css                   # ~1,542 lines: Crisp Architectural Light & Deep Ink commercial layout system
│   │   └── case-studies.css            # Editorial spreads, responsive maps and controls
│   ├── js/
│   │   ├── main.js                     # ~174 lines: lang redirect, header/footer fetch + i18n, nav active states, mobile dialog, sticky scroll & reveal
│   │   ├── contact-form.js             # ~42 lines: ?topic= preselect + async POST /contact + status feedback
│   │   └── case-studies.js             # Playback and stage selection
│   └── images/                         # 10 actively referenced assets, 14 unreferenced legacy/diagram assets
├── en/                                 # 12 English HTML pages (lang="en") — source of truth
├── pt/                                 # 12 Portuguese HTML pages (lang="pt-BR") — exact filename mirror
└── es/                                 # 12 Spanish HTML pages (lang="es") — exact filename mirror
```

### Design Tokens (Live CSS in `assets/css/styles.css` & `assets/css/sales.css`)

| Role | Token / Selector | Value |
|---|---|---|
| Typeface (UI / Editorial) | `--sans` | `"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (`400`, `500`, `600`, `700`) |
| Typeface (Mono / Technical) | `--mono` | `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (`400`, `500`, `600`) |
| Paper / Surface | `--paper` / `--surface` / `--surface-2` | `#F6F8FA` / `#FFFFFF` / `#EDF1F5` |
| Ink / Dark Surface | `--ink` / `--ink-elevated` | `#0A1822` / `#102331` |
| Text (Light Surfaces) | `--text` / `--text-muted` / `--text-dim` | `#13222E` / `#4A5B68` / `#647684` |
| Rules | `--rule` / `--rule-strong` | `#DCE3E9` / `#BCC8D3` |
| Teal (system, links, active nav) | `--accent` / `--accent-live` | `#0F5E5C` / `#38A39D` |
| Emerald CTA on light surfaces | `--cta` / `--cta-strong` | `#0D6E66` / `#09544E` |
| Emerald CTA on ink | `--cta-on-ink` / `--cta-on-ink-hover` | `#11847B` / `#159A8F` |
| Controls / buttons and inputs / cards / frames / pills | `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-xl` / `--radius-pill` | 8px / 11px / 16px / 20px / 999px |
| Rare focus/data blue | `--blue` | `#1A56B5` |

> **Note on design skill alignment:** `.agents/skills/veridata-design-system/SKILL.md` establishes the "Sturdy & Clear" rules (teal = system, emerald = action, ink dark bands for authority, thin rules over shadows, Public Sans 700 headlines, rounded geometry, no SaaS gradients). Spec 002 shifted the live website palette to **Crisp Architectural Light & Deep Naval Ink** (`#F6F8FA` / `#FFFFFF` / `#0A1822`) with `IBM Plex Mono` for technical labels and indices. Always match the live CSS tokens in `styles.css` and `sales.css` when updating website pages.

### JavaScript Modules & Shared Components

- `assets/js/main.js`:
  - Redirects `/` to `./{en|pt|es}/index.html` when `window.enableLanguageRedirect = true` (falls back to `en`).
  - Holds `translations.pt` and `translations.es` for `data-i18n` and `data-i18n-label` attributes in `components/header.html` and `components/footer.html` (EN strings are inline defaults), including `footer.tagline` and `footer.book`.
  - `loadComponent()` fetches `header.html` and `footer.html` using `window.resRoot` (`'../'`), rewrites `[data-relative-src]` image paths, translates chrome, and initializes navigation.
  - `setupNavigation()` marks `aria-current="page"` and `.active`, maps `integrationPages = ['odoo-integration', 'healthcare-integration']` to highlight `integrations.html`, rewrites `[data-language]` switcher links preserving page/query/hash, and drives `<dialog id="mobile-menu">` (desktop breakpoint `min-width: 1200px`).
  - Adds `.is-scrolled` sticky-header scroll state and runs an `IntersectionObserver`-based `[data-reveal]` scroll reveal (respecting `prefers-reduced-motion`).
- `assets/js/contact-form.js`: Reads `?topic=` from query string (`ai`, `integration`, `partnership`) to preselect `#topic`, submits form JSON via `fetch(inquiry.action, { method: 'POST' })`, and displays localized `data-sending` / `data-success` / `data-error` text.
- `assets/js/case-studies.js` runs a single sequence on entry, pauses offscreen and respects reduced motion. Version both case-specific CSS and JS together across all locales (currently `004a`).
- `functions/contact.js`: Maps `topic` keys to email labels (`ai` → `Production AI & Agent Workflows`, `integration` → `Enterprise Integration & Automation`, `partnership` → `Consulting firm partnership`).

### Routing & Localization Mechanics

- Locale prefixes: `/en/` (`lang="en"`), `/pt/` (`lang="pt-BR"`), `/es/` (`lang="es"`).
- Internal links inside HTML use relative `.html` filenames (e.g., `integrations.html`, `contact.html?topic=integration`, `../assets/...`).
- `<link rel="canonical">`, `<link rel="alternate" hreflang="...">`, `sitemap.xml`, `_redirects`, and `llms.txt` use clean extensionless URLs (`https://veridatapro.com/en/integrations`).
- Page body copy, `<title>`, `<meta name="description">`, JSON-LD, and form strings are stored statically inside each locale's HTML file. Only shared header/footer chrome is translated at runtime in `assets/js/main.js`.

### Image Assets Inventory (`assets/images/`)

- **Actively referenced (10):** `favicon.ico`, `logo.png` (500×500), `linkedin.png` (512×512), `whatsapp.png` (512×512), `hero-architecture.webp` (1200×900), `hero-architecture-small.webp` (640×480), `ai-governance-visual.webp` (1120×700), `integration-topology-visual.webp` (1120×700), `ugo-guazelli.jpg` (800×800), `og-veridata-pro.png` (1200×630, refreshed OG/Twitter preview card).
- **Unreferenced legacy/diagram assets (14):** `aws_serverless_erp_architecture.png`, `csl_mulesoft_martech_architecture.png`, `healthcare_integration.png`, `integrations.jpg`, `integrations.png`, `lambda_nodejs_architecture.png`, `mulesoft_apiled_architecture.png`, `odoo_integrations.jpg`, `odoo_integrations.png`, `operations-studio.webp`, `operations-studio-small.webp`, `revops.png`, `team_collaboration.png`, `verigate_security_architecture.png`.

---

## 3. Current Content Architecture (Post-Spec 002)

> Reflects the live repository after `specs/001-enterprise-repositioning.md` (`Implemented`) and `specs/002-high-trust-commercial-redesign.md` (`Implemented`).

### Navigation & Footer

- **Header (`components/header.html`):**
  - Brand: `Veridata Pro` (`index.html`)
  - Links: `Production AI` (`ai-deployment.html`) · `Enterprise Integration` (`integrations.html`) · `Case Studies` (`case-studies.html`) · `Tools` (`/tools/`) · `For Consulting Firms` (`consulting-partners.html`)
  - Controls: Language switcher (`EN | PT | ES`) · CTA (`Discuss your project` → `contact.html`)
- **Footer (`components/footer.html`):**
  - Brand + LinkedIn (`linkedin.com/company/veridatapro`) + WhatsApp (`wa.me/5491170823016`)
  - Services: `Production AI`, `Enterprise Integration`
  - Company: `For Consulting Firms`, `Case Studies`, `Tools`, `How We Work`, `About` (`leadership.html`), `Privacy Policy` (`privacy.html`)
  - Legal/Contact: `© 2026 Veridata Pro`, `Registered in Wyoming, USA`, `hello@veridatapro.com`

### Existing Pages (12 per locale — 36 total)

| File | Clean URL (`en` shown) | Current H1 / Role | CSS Stack | JSON-LD / SEO Status |
|---|---|---|---|---|
| `index.html` | `/en/` | `Enterprise integration. Reliable AI in production.` (Homepage) | `styles.css` + `sales.css` | `Organization` JSON-LD + OG/Twitter |
| `ai-deployment.html` | `/en/ai-deployment` | `Production AI & Agent Workflows` (Primary service + `#forward-deployed`) | `styles.css` + `sales.css` | `Organization` + `Service` JSON-LD + OG/Twitter |
| `integrations.html` | `/en/integrations` | `Enterprise Integration & Automation` (MuleSoft, SAP CPI, AWS + specialized healthcare & Odoo integrations) | `styles.css` + `sales.css` | `Organization` + `Service` JSON-LD + OG/Twitter |
| `consulting-partners.html` | `/en/consulting-partners` | `For Consulting Firms` (Partner delivery models) | `styles.css` + `sales.css` | `Organization` + `Service` JSON-LD + OG/Twitter |
| `odoo-integration.html` | `/en/odoo-integration` | `Odoo Integration Architecture` (Secondary ERP integration page) | `styles.css` + `sales.css` | `Organization` + `Service` JSON-LD + OG/Twitter |
| `healthcare-integration.html` | `/en/healthcare-integration` | `Healthcare systems integration` (Secondary industry page) | `styles.css` + `sales.css` | Title + meta description + OG/Twitter |
| `case-studies.html` | `/en/case-studies` | `Systems in production` (3 illustrated flows and 11 engineering decisions) | `styles.css` + `case-studies.css` + `sales.css` | Title + meta description + OG/Twitter |
| `how-we-work.html` | `/en/how-we-work` | `How we work` (3-step delivery overview) | `styles.css` + `sales.css` | Title + meta description + OG/Twitter |
| `leadership.html` | `/en/leadership` | `Ugo Guazelli` (Founder bio, timeline, certifications; credential cards: `15+`, `MuleSoft`, `AWS`, `API-Led`) | `styles.css` + `sales.css?v=003a` | `Organization` + `Person` + `WebPage` JSON-LD + OG/Twitter |
| `contact.html` | `/en/contact` | `Discuss your project` (Form + Calendly + email + WhatsApp) | `styles.css` + `sales.css` | Title + meta description + OG/Twitter |
| `pricing.html` | `/en/pricing` (301 → `/en/how-we-work`) | Redirect stub (`noindex,follow`) | None | Meta refresh redirect |
| `privacy.html` | `/en/privacy` | `PRIVACY POLICY AND DATA TERMS OF USE` | `styles.css` (legacy layout) | Title + meta description only |

> **SEO / Open Graph coverage:** All 10 active pages per locale (30 pages total, excluding `pricing.html` redirect stub and legacy `privacy.html`) include Open Graph (`og:*`) and Twitter Card (`twitter:*`) meta tags referencing `https://veridatapro.com/assets/images/og-veridata-pro.png` (`1200×630`). `Organization` JSON-LD appears on `index.html`, `ai-deployment.html`, `integrations.html`, `consulting-partners.html`, `odoo-integration.html`, and `leadership.html`, with `Service` JSON-LD on `ai-deployment.html`, `integrations.html`, `consulting-partners.html`, and `odoo-integration.html`.

### Existing Service Offerings & Homepage Positioning

- **Homepage (`index.html`):** Targets consulting firms (delivery leads, practice directors, partner architects) and mid-market/enterprise engineering leaders. Leads with MuleSoft, SAP CPI, and AWS architecture paired with governed production AI workflows on a deep naval-ink `.hero-stage` featuring `hero-architecture.webp` / `hero-architecture-small.webp`; spotlights `#detailView-mulesoft-plasma` in `.proof-dossier`; pairs *For Consulting Firms* with Ugo Guazelli's founder bio (15+ years, Deloitte, Accenture, Ubisoft, CSL, MuleSoft, AWS).
- **Primary services:**
  1. *Production AI & Agent Workflows* (`ai-deployment.html`): Single-workflow production AI with deterministic controls, human approvals, and audit trails delivered via senior forward-deployed engineering.
  2. *Enterprise Integration & Automation* (`integrations.html`): MuleSoft, SAP CPI, and AWS API-led/event-driven integration, with secondary links to *Healthcare systems* (`healthcare-integration.html`) and *Odoo integration* (`odoo-integration.html`).
- **Partner track:** *For Consulting Firms* (`consulting-partners.html`) — own a workstream end-to-end, embed alongside architects, or rescue a stalled MuleSoft, SAP CPI, or AWS rollout.

### Integration tools (Spec 005)

The standalone `/tools/` hub and four browser apps use `?lang=en|pt|es` via `tools/shared/language.js`. These pages have no build, backend or registration step. Keep files and calculator inputs local. Preserve the original XLSX and DOCX as public downloads. Compare changes to each score.js against the corresponding VeridataClientTools backend/tests/golden fixtures.

### Existing Case Studies (`case-studies.html`)

1. **`#detailView-mulesoft-plasma`** — *Plasma donor registration connected to registry checks* (**featured on homepage**): MuleSoft 3-tier API-Led Connectivity (Salesforce Health Cloud, Mobile App, Oracle DMS, Data360 Identity Engine, Amazon SES) with PII-safe hashed identity resolution and real-time event-driven deferral auditing.
2. **`#detailView-interior-logistics`** — *Event-driven serverless ERP coordination on AWS* (anchor ID preserved): Custom serverless ERP on AWS (Route 53, Amplify/React, API Gateway, Cognito AuthN + PostgreSQL RBAC, Hono on Lambda, Secrets Manager, RDS Proxy, Aurora Serverless v2, EventBridge/SQS/Worker Lambda/S3/SNS/SES).
3. **`#detailView-chatwoot-crm`** — *Customer records synchronized across CRMs* (anchor ID preserved): Multi-tenant n8n workflow syncing Chatwoot → EspoCRM / HubSpot with race-condition deduplication and stale ID mapping recovery.

### Retired Routes (`_redirects`)

`pricing` → `how-we-work`, `tools` → `/tools/?lang=<locale>`, `ai-whatsapp-crm-assistant` → `ai-deployment`, `forward-deployed-engineering` → `ai-deployment#forward-deployed`, `odoo` → `odoo-integration` (all 301, with and without `.html`, across `/en/`, `/pt/`, `/es/`).

---

## 4. Coding, Copywriting & Localization Conventions

- **Copywriting voice:** Grounded, direct, senior engineering tone. Name specific systems, architecture boundaries, failure modes, controls, and ownership. Avoid hype words ("revolutionary", "10x", "supercharge", "game-changing", "seamless magic", generic SaaS fluff).
- **Brand naming:** Standardize on `Veridata Pro` in visible copy, metadata, and JSON-LD (clean up legacy `VeriData` / `Veridata` occurrences inside files you edit).
- **Visual discipline:** Preserve the Crisp Architectural Light & Deep Naval Ink design system (`styles.css` + `sales.css?v=003a`). One emerald CTA button per section/view (`#0D6E66` / `#09544E`); precision teal (`#0F5E5C` / `#38A39D`) for system accents, links, and active indicators; deep naval ink bands (`#0A1822` / `#102331`) for hero, closing authority, and footer; thin rules over heavy shadows; `Public Sans` + `IBM Plex Mono` only.
- **Localization sync (EN / PT / ES):**
  - `en/` is the source of truth. Every copy, layout, metadata, route, or schema change must be mirrored in `pt/` (`lang="pt-BR"`) and `es/` (`lang="es"`) in the same session/PR.
  - Whenever `components/header.html` or `components/footer.html` text changes, update `translations.pt` and `translations.es` in `assets/js/main.js`.
  - Write natural, engineering-grade PT-BR (`você` / `sua equipe`) and ES (`tú` / `tu equipo`) — do not produce stiff literal translations. Keep platform names exact (`MuleSoft`, `SAP CPI`, `AWS`, `Odoo`, `Salesforce Health Cloud`, `ERP`, `CRM`, `API`).
  - Keep `canonical`, `hreflang` (`en`, `pt-BR`, `es`, `x-default`), `og:locale` (`en_US`, `pt_BR`, `es_ES`), `sitemap.xml`, `_redirects`, and `llms.txt` synchronized.
- **HTML & JS standards:** Semantic HTML5, accessible ARIA labels (`aria-label`, `aria-current`, `role="status"`), `defer` scripts, graceful fallbacks (e.g., static architecture maps), relative `.html` internal links, clean URLs in canonicals/sitemaps.

---

## 5. Spec-Driven Development Rules

All future changes in this repository follow these rules:

1. **Write and approve a spec before editing code:** Never modify `en/`, `pt/`, `es/`, `assets/`, `components/`, `functions/`, `_redirects`, `sitemap.xml`, `robots.txt`, `llms.txt`, or `index.html` without an approved spec file under `/specs/` (named `NNN-short-slug.md`).
2. **Lifecycle:** `Draft` → User Review & Approval → `Approved` → Implementation → Verification (locale parity, links, SEO/OG checks, HTTP visual check) → `Implemented` (update spec status + `AGENTS.md`).
3. **Keep changes strictly scoped:** Implement only what the approved spec lists. Do not refactor unrelated legacy pages, delete unreferenced assets, or change design tokens outside the spec.
4. **Never fabricate facts or proof:** Do not invent metrics, percentages, client names, logos, testimonials, or case studies. Use explicit `[PLACEHOLDER: ...]` markers for missing details and obtain founder confirmation before publishing.
5. **Keep `AGENTS.md` current:** Update this file whenever pages, routes, components, service offerings, case studies, CSS tokens, or scripts change.
