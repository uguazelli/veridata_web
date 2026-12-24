# Spec 001 — Enterprise Repositioning

- **Status:** Implemented
- **Target Repo:** `uguazelli/VeriDataWeb` (`https://veridatapro.com`)
- **Primary Buyer:** Consulting firms (delivery leads, practice directors, partner architects) and mid-market/enterprise engineering leaders (VPs of Engineering, Heads of Architecture, Enterprise Integration Leads) who need senior integration architecture and production AI delivery.
- **Last Updated:** 2026-12-24

---

## Objective & Non-Goals

Reposition Veridata Pro across copy, information architecture, case study emphasis, localization (EN / PT / ES), and SEO/Open Graph metadata around one primary buyer: consulting firms and mid-market/enterprise engineering leaders hiring senior hands-on engineering for **enterprise integration architecture** and **production AI workflows**.

### Non-Goals (Preserve Existing Design & Stack)
- Keep the static HTML5 + CSS3 + vanilla JS architecture and Cloudflare Pages hosting (`functions/contact.js`, `_redirects`).
- Preserve the current warm editorial design system in `assets/css/styles.css` and `assets/css/sales.css` (`#101820` ink bands, `#F4F1EA` / `#FFFCF7` paper, teal system accents, terracotta primary CTAs, Public Sans, thin rules over shadows).
- Do not introduce frameworks, build tools, SaaS gradients, or speculative redesigns.
- Do not fabricate metrics, client names, testimonials, certifications, or unverified case study claims.
- Do not delete unreferenced images in `assets/images/` or refactor `privacy.html`.

---

## 1. Homepage Hero (`en/index.html`, mirrored to `pt/`, `es/`)

### Required Removals
- Remove `"small businesses"` from hero lede, `<meta name="description">`, JSON-LD `Organization.description`, `ai-deployment.html`, `integrations.html`, and `llms.txt`.
- Remove `"entering store orders in Odoo"` from the homepage hero lede.
- Remove `Odoo` from the homepage primary service card and homepage `<meta name="description">`.

### Proposed EN Copy (Preserves `.sales-home-copy` 2-span H1 + lede structure)

- **H1:**
  ```html
  <h1><span>Enterprise integration.</span> <span>Reliable AI in production.</span></h1>
  ```
- **Lede:**
  > Senior MuleSoft, SAP CPI, and AWS architecture paired with governed AI workflows across your ERP, CRM, and cloud systems. Start with one workflow, own delivery end-to-end, or rescue a stalled rollout.
- **Actions:**
  - Primary CTA (`.btn-primary`): `Discuss your project` → `contact.html`
  - Secondary link (`.sales-link`): `Book a call` → `https://calendly.com/veridata/discovery`

### Hero Visual Asset Flag (Founder Decision Required)
- `assets/images/operations-studio.webp` (and `-small.webp`) currently depicts an interior-design craft studio (kraft parcels, fabric swatches, clipboard). That imagery visually reinforces the retired SMB/interior-design angle.
- **Options:** (a) Leave unchanged in Spec 001 to keep scope strictly copy/IA/SEO and replace in Spec 002; or (b) replace during Spec 001 with an enterprise architecture/engineering visual (must align with `.agents/skills/veridata-design-system/SKILL.md`). See [Open Decisions](#6-open-decisions--placeholders-for-founder-approval).

---

## 2. Homepage Services, Partner Positioning & Downstream Core Pages

### 2.1 Homepage Primary Service Cards (`.sales-offers` in `en/index.html`)

| Card | Href | Proposed EN H2 | Proposed EN Description |
|---|---|---|---|
| 1 | `ai-deployment.html` | `Production AI & Agent Workflows` | `Deploy AI workflows with deterministic controls, human approvals, and audit trails—integrated directly into your existing ERP, CRM, and cloud systems.` |
| 2 | `integrations.html` | `Enterprise Integration & Automation` | `API-led architecture and resilient automation across MuleSoft, SAP CPI, and AWS—built for traceability, recovery, and clear ownership.` |

### 2.2 Homepage "For Consulting Firms" & Founder Bio (`.sales-split` + `.sales-founder`)

Connect the hero execution promise directly to the consulting delivery model and Ugo Guazelli's enterprise track record:

- **Left column (`For Consulting Firms`):**
  - **H2:** `For Consulting Firms`
  - **Body:** `Built for delivery leads and practice directors who need senior hands-on engineering on complex client accounts. We embed alongside your architects, own an enterprise integration or production AI workstream end-to-end, or step in to rescue a stalled MuleSoft, SAP CPI, or AWS rollout.`
  - **Link:** `See how we partner with consulting firms` → `consulting-partners.html`
- **Right column (`.sales-founder` — `Ugo Guazelli`):**
  - **H2:** `Ugo Guazelli`
  - **Body:** `Founder and Principal Engineer—15+ years delivering integration and cloud architecture across Deloitte, Accenture, Ubisoft, MuleSoft, and AWS. Every client and partner engagement stays hands-on with principal-level engineering judgment from architecture through production.`
  - **Link:** `View background & credentials` → `leadership.html`

### 2.3 Homepage Closing CTA Band (`.sales-home-close`)

- **H2:** `Have a critical integration or AI workflow to ship?`
- **Body:** `Share the systems involved, where delivery is stalled, or the first workflow you want live. We’ll review the architecture and define a scoped first step.`
- **CTA:** `Discuss your project` → `contact.html`

### 2.4 Navigation & Footer (`components/header.html`, `components/footer.html`, `assets/js/main.js`)

Keep header labels concise to avoid wrapping at the `1100px` desktop breakpoint:
- `nav.ai`: `AI Implementation` → `Production AI` (`ai-deployment.html`)
- `nav.integration`: `Integration & Automation` → `Enterprise Integration` (`integrations.html`)
- Keep `Case Studies` (`case-studies.html`), `For Consulting Firms` (`consulting-partners.html`), and `Discuss your project` (`contact.html`).
- Mirror updated labels in `translations.pt` and `translations.es` inside `assets/js/main.js` (see glossary in Section 5.4).

### 2.5 `en/ai-deployment.html` — Proposed EN Copy

- **Intro (`.sales-intro`):**
  - **H1:** `Production AI & Agent Workflows`
  - **Lede:** `Move one high-value AI workflow into production with deterministic controls, human approvals, and audit trails—integrated directly into your ERP, CRM, and cloud systems.`
  - **CTA:** `Discuss a production AI workflow` → `contact.html?topic=ai`
- **Section 1 — Built for production, not demos (`.sales-rows`):**
  1. **Deterministic controls & guardrails:** `Wrap model calls in schema validation, policy rules, bounded tool permissions, and explicit fallback paths before any action touches ERP, CRM, or financial records.`
  2. **Human approvals & auditability:** `Route low-confidence or high-impact actions through structured review queues. Log prompts, retrieved sources, tool calls, decisions, and overrides so teams can audit behavior and investigate incidents.`
  3. **Integration into existing systems:** `Connect workflows into the systems your team already operates—APIs, ERP, CRM, ticketing, and AWS event pipelines—instead of shipping isolated chat interfaces.`
- **Section 2 — `#forward-deployed` (`.sales-soft`):**
  - **H2:** `Senior forward-deployed delivery`
  - **Body:** `A principal engineer embeds directly with your engineering team or consulting delivery lead. We start with one scoped workflow, evaluate it against real production inputs and edge cases, own rollout end-to-end, and document monitoring, escalation, and ownership before handover.`
  - **Link:** `How we work` → `how-we-work.html`

### 2.6 `en/integrations.html` — Proposed EN Copy

- **Intro (`.sales-intro`):**
  - **H1:** `Enterprise Integration & Automation`
  - **Lede:** `Connect ERP, CRM, commerce, and cloud systems through resilient API-led architecture. Replace brittle point-to-point scripts, rescue stalled rollouts, and establish clear operational ownership.`
  - **CTA:** `Discuss an integration` → `contact.html?topic=integration`
- **Section 1 — `MuleSoft, SAP CPI, and AWS` (`.sales-rows`):**
  1. **MuleSoft (API-led architecture):** `Design, build, or remediate Experience, Process, and System APIs linking commerce, finance, CRM, and core backends—with traceability, retry rules, and transaction recovery.`
  2. **SAP CPI:** `Build and stabilize integration flows between SAP and surrounding order, billing, and operations systems, surfacing exceptions cleanly for operational review instead of failing silently.`
  3. **AWS & cloud integration:** `Architect event-driven serverless pipelines using API Gateway, Lambda, EventBridge, SQS, and managed databases for high-reliability system coordination and async workloads.`
- **Section 2 — `Specialized ERP & industry integrations` (`.sales-soft`):**
  - Keep **Healthcare systems** (`healthcare-integration.html` + `case-studies.html#detailView-mulesoft-plasma`).
  - Add a secondary row/link for **Odoo integration** (`odoo-integration.html`): `Already running Odoo? We build clean external integration layers for e-commerce, fulfillment, and finance without brittle core customizations.` → `Explore Odoo integration` (`odoo-integration.html`).

### 2.7 `en/consulting-partners.html` — Proposed EN Copy

- **Intro (`.sales-intro`):**
  - **H1:** `For Consulting Firms`
  - **Lede:** `Senior hands-on engineering for consulting delivery teams. Own an enterprise integration or production AI workstream end-to-end, embed alongside your architects, or rescue a stalled rollout.`
  - **CTA:** `Discuss a client engagement` → `contact.html?topic=partnership`
- **Section 1 — `Where we join your delivery team` (`.sales-rows`):**
  1. **Own a workstream end-to-end:** `Agree on scope, acceptance criteria, and architecture boundaries, then deliver a production AI workflow or a MuleSoft, SAP CPI, or AWS integration into production.`
  2. **Embed alongside your architects:** `Pair with your engineers to design, build, test, and document APIs, event flows, and AI guardrails on active client accounts.`
  3. **Rescue a stalled rollout:** `Diagnose integration bottlenecks, reliability gaps, or stuck AI pilots; define the smallest viable production release; and stay through handover.`
- **Section 2 — `Share the account context` (`.sales-soft`):**
  - Keep existing tone, linking to `contact.html?topic=partnership` and `case-studies.html`.

### 2.8 `en/leadership.html` — Scoped Copy Alignment

Preserve the existing `styles.css` layout and all factual career history (Deloitte, CSL, Ubisoft, Accenture, Alithya, certifications). Make only these scoped updates:
1. Terminal `ready` line: change `Odoo · n8n · AWS · MuleSoft · AI · migrations` → `MuleSoft · SAP CPI · AWS · Production AI · API-led`.
2. Timeline `2022 — Now` (`Veridata Pro`): reorder so enterprise integration (`MuleSoft architecture, SAP CPI, AWS-native workflows, custom APIs, production AI`) leads ahead of ERP integration.
3. Stat cards (4 cards): replace `Odoo / Business Systems` so primary cards reflect `15+ / Years Experience`, `MuleSoft / Enterprise Architecture`, `AWS / Cloud & Event-Driven`, and `[PLACEHOLDER: choose 4th card — e.g., "SAP CPI / Enterprise Integration" vs. "API-Led / System Design" — confirm exact SAP CPI wording before publishing]`.
4. Closing CTA H2: standardize `VeriData` → `Veridata Pro`.
5. Note on `SAP CPI`: `[PLACEHOLDER: confirm whether SAP CPI should appear on leadership.html stat card or remain scoped to Veridata Pro service capabilities only]`.

### 2.9 `en/contact.html` & `functions/contact.js`

Keep option values `ai`, `integration`, and `partnership` unchanged so existing `?topic=` URLs keep working. Update visible/email labels:
- `ai`: `Production AI & Agent Workflows`
- `integration`: `Enterprise Integration & Automation`
- `partnership`: `Consulting firm partnership`

---

## 3. Odoo Repositioning (Dedicated Secondary Page)

### Removal from Primary Pitch
Remove Odoo from:
- `index.html` (hero lede, service card, `<meta name="description">`, JSON-LD `Organization.description`)
- `integrations.html` (primary H2, `<meta name="description">`; move to secondary specialization section)
- `consulting-partners.html` (primary workstream copy)
- `leadership.html` (terminal lead, stat card, timeline ordering)
- `llms.txt` (primary service bullet; keep as a dedicated secondary page link)

### Recommended Route & Redirects
- **Recommended:** Rename `{en,pt,es}/odoo.html` → `{en,pt,es}/odoo-integration.html` (consistent with `{en,pt,es}/healthcare-integration.html`).
- Add 301 redirects in `_redirects`:
  ```text
  /en/odoo /en/odoo-integration 301
  /en/odoo.html /en/odoo-integration 301
  /pt/odoo /pt/odoo-integration 301
  /pt/odoo.html /pt/odoo-integration 301
  /es/odoo /es/odoo-integration 301
  /es/odoo.html /es/odoo-integration 301
  ```
- Update `assets/js/main.js` line 67: `const integrationPages = ['odoo-integration', 'healthcare-integration'];`
- Update `sitemap.xml` and `llms.txt` to point to `/odoo-integration`.
- *Alternative (see Open Decisions):* Keep `/odoo` slug unchanged and rewrite `odoo.html` in place if strict URL preservation is preferred.

### Proposed EN Copy for `/en/odoo-integration`

- **Intro (`.sales-intro`):**
  - **H1:** `Odoo Integration Architecture`
  - **Lede:** `For companies already running Odoo that need reliable e-commerce, fulfillment, and finance integrations—built as a clean integration layer without brittle Odoo core customizations.`
  - **Actions:** `Discuss an Odoo integration` (`contact.html?topic=integration`) · `Enterprise Integration & Automation` (`integrations.html`)
- **Section 1 — `Where we integrate Odoo` (`.sales-rows`):**
  1. **E-commerce & order workflows:** `Connect storefronts and B2B order portals to Odoo with idempotent order ingestion, inventory sync, and exception queues so failed orders do not disappear silently.`
  2. **Finance, invoicing & reconciliation:** `Synchronize billing, payments, and accounting or tax systems with clear audit trails, retry handling, and exception reconciliation.`
  3. **Fulfillment, warehouse & 3PL:** `Hand confirmed orders off to warehouses or shipping carriers and return tracking and fulfillment status reliably back into Odoo.`
- **Section 2 — `Why keep integrations out of Odoo core` (`.sales-soft`):**
  - **Body:** `Embedding point-to-point integration scripts directly inside custom Odoo modules makes version upgrades fragile and obscures failed transactions. We isolate integration logic in a maintainable external API or event layer with clear retry rules, monitoring, and upgrade safety. Note: Veridata Pro focuses on integration architecture and automation around existing Odoo deployments—not Odoo licensing or core ERP implementation.`

---

## 4. Featured Case Study Alignment

### Evaluation of Current Case Studies (`case-studies.html`)

| Anchor ID | Current Title | Stack | Enterprise Fit Assessment |
|---|---|---|---|
| `#detailView-interior-logistics` | *One ERP for a logistics team* (**currently on homepage**) | AWS (Route 53, Amplify/React, API Gateway, Cognito + Postgres RBAC, Hono/Lambda, RDS Proxy, Aurora Serverless v2, EventBridge/SQS/S3/SNS/SES) | Strong AWS serverless engineering, **weak homepage lead as written** ("interior-design deliveries" signals SMB/boutique rather than enterprise integration). Contains 5× `"Dilema:"` typos in EN. |
| `#detailView-mulesoft-plasma` | *Plasma donor registration connected to registry checks* (buried at #3) | MuleSoft 3-tier API-Led, Salesforce Health Cloud, Mobile App, Oracle DMS, Data360 Identity Engine, Amazon SES | **Strongest immediate enterprise fit already on disk.** Matches primary MuleSoft + compliance + API-led pitch directly. |
| `#detailView-chatwoot-crm` | *Customer records synchronized across CRMs* (at #2) | n8n, Chatwoot, EspoCRM, HubSpot | **Misaligned ahead of MuleSoft.** Foregrounding `n8n` conflicts with enterprise positioning (and `.agents/skills/veridata-design-system/SKILL.md` excludes Zapier/Make/n8n territory). Contains 3× `"Dilema:"` typos in EN. |

### Homepage `.sales-proof` Slot Options

#### Option A (Recommended — Ship Now Using Existing MuleSoft Case)
Promote `#detailView-mulesoft-plasma` to the homepage `.sales-proof` slot and reorder `case-studies.html` to `(1) #detailView-mulesoft-plasma`, `(2) #detailView-interior-logistics` (reframed below), `(3) #detailView-chatwoot-crm` (or archived per founder decision).

- **Proposed EN Homepage `.sales-proof` Copy (Option A):**
  - **H2:** `API-led integration for regulated donor operations`
  - **Body:** `A 3-tier MuleSoft architecture connected Salesforce Health Cloud, mobile registration, and a legacy Oracle database—enforcing PII-safe identity resolution and real-time compliance updates.`
  - **Link:** `Read the MuleSoft architecture case` → `case-studies.html#detailView-mulesoft-plasma`
  - **`.sales-flow` (3 rows):**
    - `Experience layer` — `Unified Salesforce Health Cloud and mobile registration via Donor Experience API`
    - `Process & system APIs` — `Decoupled business logic and legacy Oracle DMS access across 3 MuleSoft tiers`
    - `Compliance & events` — `Hashed PII-safe registry checks and real-time event-driven deferral updates`
- **Proposed Reframing of `#detailView-interior-logistics` on `case-studies.html` (preserving anchor ID):**
  - **H2:** `Event-driven serverless ERP coordination on AWS`
  - **Summary:** `Multi-party operations needed a single system to coordinate clients, vendors, and delivery handoffs. The architecture combined API Gateway, Lambda, RDS Proxy, Aurora Serverless v2, and EventBridge/SQS to isolate permissions, manage connection pooling, and decouple async workloads.`
  - Fix all 5× `"Dilema:"` → `"Dilemma:"` (and 3× in `#detailView-chatwoot-crm` if retained).

#### Option B (Alternative — Keep & Reframe Logistics ERP on Homepage)
If founder prefers keeping `#detailView-interior-logistics` on the homepage:
- **H2:** `Event-driven ERP coordination on AWS`
- **Body:** `A serverless AWS platform unified clients, vendors, and internal operations around shared workflows—built for isolated access control, resilient queuing, and predictable database scaling.`
- **Link:** `Read the AWS architecture case` → `case-studies.html#detailView-interior-logistics`
- **`.sales-flow` (3 rows):**
  - `API & auth layer` — `Route 53, API Gateway, and Cognito identity with PostgreSQL-backed RBAC`
  - `Resilient data access` — `Hono on Lambda behind RDS Proxy and bounded Aurora Serverless v2`
  - `Async coordination` — `EventBridge and SQS decoupling long-running document and notification jobs`

#### Option C / Future Slot — Production AI & Agent Workflow Case Study Template
No production AI case study exists in the repository today. Use this placeholder template (populate before publishing; do not fabricate):

```markdown
- Anchor ID: #detailView-production-ai-[PLACEHOLDER: slug]
- Title: [PLACEHOLDER: Plain engineering headline naming workflow & system]
- Client / Sector Context: [PLACEHOLDER: Anonymized industry & team size, e.g., mid-market / regulated enterprise]
- Systems Integrated: [PLACEHOLDER: e.g., SAP / Salesforce / ServiceNow / AWS / internal APIs]
- Operational Problem & Failure Mode: [PLACEHOLDER: What manual work or brittle handoff failed before]
- Architecture & Controls: [PLACEHOLDER: Deterministic validation rules, human approval gate, audit logging, fallback path]
- Verified Outcome: [PLACEHOLDER: Confirmed operational result — qualitative or verified metric only]
- Architecture Diagram: [PLACEHOLDER: Nodes & edges for Mermaid diagram]
```

### Audit Flag — Existing Quantitative Claims Already on Disk
Confirm whether each existing number currently in the repo is verified and approved to remain as written, or should be softened to qualitative phrasing:
- `case-studies.html` (`#detailView-interior-logistics`): `"1.5 to 3 seconds"` → `"under 150ms"` cold starts; `"cutting database operational costs by over 60%"`.
- `case-studies.html` (`#detailView-chatwoot-crm`): `"achieving 100% data integrity"`.
- `case-studies.html` (`#detailView-mulesoft-plasma`): `"Achieved 100% compliance"`; `"suspended in under 1 second"`.
- `leadership.html`: `"15+ enterprise APIs"` at Deloitte; `"66%"` infrastructure cost reduction at Ubisoft Montreal.

---

## 5. Localization (EN / PT / ES), SEO & Open Graph

### 5.1 Affected Files Matrix

| Area | Files | Change Summary |
|---|---|---|
| Shared chrome | `components/header.html`, `components/footer.html` | Update nav labels (`Production AI`, `Enterprise Integration`); keep link targets |
| Shared JS | `assets/js/main.js` | Sync `translations.pt` / `translations.es` nav keys; update `integrationPages` if renaming `odoo.html` → `odoo-integration.html` |
| Backend function | `functions/contact.js` | Update `topics` Map display labels (`ai`, `integration`, `partnership`) |
| Homepage | `{en,pt,es}/index.html` | Hero, service cards, proof block, consulting/founder split, closing CTA, JSON-LD, meta + OG/Twitter |
| Core services | `{en,pt,es}/ai-deployment.html`, `{en,pt,es}/integrations.html` | Repositioned copy, JSON-LD `Organization` + `Service`, meta + OG/Twitter |
| Consulting | `{en,pt,es}/consulting-partners.html` | Remove Odoo from primary pitch, tie to hero/enterprise delivery, add `Service` JSON-LD, OG/Twitter |
| Odoo page | `{en,pt,es}/odoo.html` → `{en,pt,es}/odoo-integration.html` (if rename approved) | Reframed secondary page for existing Odoo teams, add `Service` JSON-LD, OG/Twitter |
| Case studies | `{en,pt,es}/case-studies.html` | Reorder per approved Option A/B, reframe interior-logistics, fix `"Dilema:"` typos, OG/Twitter |
| Leadership | `{en,pt,es}/leadership.html` | Terminal/timeline/stat-card order, `VeriData` → `Veridata Pro`, OG/Twitter |
| Contact | `{en,pt,es}/contact.html` | Topic `<option>` labels, meta + OG/Twitter |
| Supporting pages | `{en,pt,es}/healthcare-integration.html`, `{en,pt,es}/how-we-work.html` | Standardize meta title separator (`\| Veridata Pro`), add OG/Twitter tags (keep body scoped) |
| Crawl & routing | `_redirects`, `sitemap.xml`, `llms.txt` | Odoo 301s (if renamed), update `sitemap.xml` URLs, rewrite `llms.txt` around enterprise buyer |
| Documentation | `AGENTS.md` | Update baseline snapshot after implementation lands |

### 5.2 Proposed EN SEO Metadata Table

| Page | `<title>` | `<meta name="description">` |
|---|---|---|
| `index.html` | `Enterprise Integration & Production AI \| Veridata Pro` | `Senior MuleSoft, SAP CPI, and AWS integration architecture and governed production AI workflows for consulting firms and engineering leaders.` |
| `ai-deployment.html` | `Production AI & Agent Workflows \| Veridata Pro` | `Ship reliable AI workflows integrated into ERP, CRM, and cloud systems with deterministic controls, human approvals, and audit trails.` |
| `integrations.html` | `Enterprise Integration & Automation \| Veridata Pro` | `API-led MuleSoft, SAP CPI, and AWS integration architecture built for traceability, failure recovery, and clear operational ownership.` |
| `consulting-partners.html` | `For Consulting Firms \| Veridata Pro` | `Senior hands-on integration and production AI delivery for consulting firms—own a workstream, embed with architects, or rescue a stalled rollout.` |
| `odoo-integration.html` | `Odoo Integration Architecture \| Veridata Pro` | `Clean e-commerce, fulfillment, and finance integrations for companies already running Odoo—without brittle core customizations.` |
| `case-studies.html` | `Architecture Case Studies \| Veridata Pro` | `Real integration and AWS system architectures—MuleSoft API-led healthcare integration, serverless ERP coordination, and delivery tradeoffs.` |
| `healthcare-integration.html` | `Healthcare Systems Integration \| Veridata Pro` | `Connect clinical systems, labs, and registries with API-led architecture, record matching, traceability, and explicit failure recovery.` |
| `how-we-work.html` | `How We Work \| Veridata Pro` | `Scope one outcome, deliver directly inside your existing systems with senior engineers, and hand over monitored, documented operations.` |
| `leadership.html` | `Leadership \| Veridata Pro` | `Ugo Guazelli — Founder and Principal Engineer at Veridata Pro. 15+ years delivering enterprise integration and cloud architecture across Deloitte, Accenture, Ubisoft, MuleSoft, and AWS.` |
| `contact.html` | `Discuss Your Project \| Veridata Pro` | `Talk to Veridata Pro about enterprise integration architecture, production AI workflows, or a consulting delivery partnership.` |

*(Mirror exact localized equivalents in `pt/` and `es/` during implementation.)*

### 5.3 Open Graph & Twitter Card Template (Currently Missing Site-Wide)

Add to `<head>` on all 10 active pages per locale (`en_US`, `pt_BR`, `es_ES`), matching each page's `<title>`, `<meta name="description">`, and canonical URL:

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Veridata Pro">
<meta property="og:title" content="[Page Title] | Veridata Pro">
<meta property="og:description" content="[Page Description]">
<meta property="og:url" content="https://veridatapro.com/[locale]/[clean-slug]">
<meta property="og:locale" content="[en_US | pt_BR | es_ES]">
<meta property="og:locale:alternate" content="[other two locales]">
<meta property="og:image" content="https://veridatapro.com/assets/images/[PLACEHOLDER: og-veridata-pro.png]">
<meta property="og:image:alt" content="Veridata Pro — Enterprise Integration &amp; Production AI">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="[Page Title] | Veridata Pro">
<meta name="twitter:description" content="[Page Description]">
<meta name="twitter:image" content="https://veridatapro.com/assets/images/[PLACEHOLDER: og-veridata-pro.png]">
```

> **Placeholder / Asset Gap:** No `1200×630` social share card exists in `assets/images/`. Either generate/provide a branded `1200×630` `assets/images/og-veridata-pro.png` (Public Sans 700, `#101820` ink background, teal accent) during Spec 001 implementation, or temporarily use `logo.png` with `twitter:card="summary"`.

### 5.4 JSON-LD & `llms.txt` Sync
- Replace `Organization.description` across `{en,pt,es}/{index,ai-deployment,integrations}.html`:
  - EN: `"Veridata Pro partners with consulting firms and enterprise engineering teams to deliver MuleSoft, SAP CPI, and AWS integration architecture and governed production AI workflows."`
- Update `Service.name` in `ai-deployment.html` (`Production AI & Agent Workflows`) and `integrations.html` (`Enterprise Integration & Automation`); add `Service` JSON-LD to `consulting-partners.html` and `odoo-integration.html`.
- Rewrite `llms.txt` to remove `"small businesses"`, lead with consulting firms + enterprise engineering leaders, highlight MuleSoft/SAP CPI/AWS + production AI, and keep Odoo listed as a secondary integration service.

### 5.5 EN / PT-BR / ES Terminology Glossary

| EN (Source of Truth) | PT-BR (`você` / `sua equipe`) | ES (`tú` / `tu equipo`) |
|---|---|---|
| Production AI & Agent Workflows | IA em Produção e Fluxos com Agentes | IA en Producción y Flujos con Agentes |
| Production AI (nav) | IA em Produção | IA en Producción |
| Enterprise Integration & Automation | Integração Corporativa e Automação | Integración Empresarial y Automatización |
| Enterprise Integration (nav) | Integração Corporativa | Integración Empresarial |
| For Consulting Firms | Para Consultorias | Para Consultoras |
| API-led architecture | arquitetura orientada a APIs (API-led) | arquitectura orientada a APIs (API-led) |
| Deterministic controls | controles determinísticos | controles deterministas |
| Human approvals | aprovações humanas | aprobaciones humanas |
| Audit trails | trilhas de auditoria | registros de auditoría |
| Rescue a stalled rollout | destravar uma implantação parada | rescatar un despliegue estancado |
| Odoo Integration Architecture | Arquitetura de Integração Odoo | Arquitectura de Integración Odoo |

*(Keep platform names exact across all locales: `MuleSoft`, `SAP CPI`, `AWS`, `Odoo`, `Salesforce Health Cloud`, `ERP`, `CRM`, `API`.)*

---

## 6. Open Decisions & Placeholders for Founder Approval (Resolved)

Founder approved **all recommended** options prior to implementation:

1. **Homepage Featured Case Study — Approved: Option A:**
   - Promoted `#detailView-mulesoft-plasma` to the homepage `.sales-proof` slot across `en/`, `pt/`, and `es/`.
   - Reordered `case-studies.html` to `#detailView-mulesoft-plasma` (#1), `#detailView-interior-logistics` reframed as AWS event-driven serverless ERP coordination (#2), and `#detailView-chatwoot-crm` (#3).
2. **`#detailView-chatwoot-crm` (n8n) Case Study — Approved: Keep at position #3:**
   - Retained at position #3 on `case-studies.html` with anchor ID `#detailView-chatwoot-crm` preserved.
3. **Odoo Route Slug — Approved: Rename `/odoo` → `/odoo-integration`:**
   - Renamed `{en,pt,es}/odoo.html` → `{en,pt,es}/odoo-integration.html` (matching `/healthcare-integration`) with 301 redirects in `_redirects` for both extensionless and `.html` paths across `/en/`, `/pt/`, and `/es/`, plus `sitemap.xml`, `llms.txt`, and `assets/js/main.js` updates.
4. **Homepage Hero Image (`operations-studio.webp`) — Approved: Keep unchanged for Spec 001:**
   - Retained `operations-studio.webp` / `operations-studio-small.webp` unchanged for Spec 001; visual replacement deferred to Spec 002.
5. **Open Graph Image (`og:image`) — Approved: Branded `1200×630` PNG:**
   - Generated branded `1200×630` `assets/images/og-veridata-pro.png` and referenced it in Open Graph and Twitter Card tags across all 30 active pages (10 per locale).
6. **Existing Quantitative Metrics & Production AI Template — Approved: Preserve existing metrics; defer AI case study:**
   - Preserved all pre-existing metrics on disk (no new fabricated metrics). Production AI case study template (Section 4, Option C) deferred to Spec 002.
7. **`leadership.html` 4th Stat Card — Approved: `API-Led / Enterprise Integration`:**
   - Replaced `Odoo / Business Systems` and ordered the 4 stat cards as `15+` (Years Experience), `MuleSoft` (Enterprise Architecture), `AWS` (Cloud & Event-Driven), and `API-Led` (Enterprise Integration).

---

## 7. Acceptance Criteria & Verification Plan (Post-Implementation)

Once approved and implemented, run these checks before marking Spec 001 `Implemented`:

1. **No SMB residue:** `rg -ni "small business|pequenas empresas|pequeñas empresas|pyme" en pt es llms.txt` returns zero matches.
2. **Odoo removed from primary pitch:** `rg -ni "odoo" {en,pt,es}/index.html {en,pt,es}/consulting-partners.html components/ llms.txt` matches only the secondary link in `llms.txt` (if listed there).
3. **Locale file parity:** `diff <(ls en | sort) <(ls pt | sort) && diff <(ls en | sort) <(ls es | sort)` exits `0`.
4. **OG & Twitter coverage:** Every active page in `en/`, `pt/`, `es/` (10 × 3 = 30 pages, excluding `pricing.html` redirect stub and optionally confirming `privacy.html`) includes `og:type`, `og:title`, `og:description`, `og:url`, `og:locale`, `og:image`, and `twitter:card`.
5. **Typo cleanup:** `rg -n "Dilema:" en/case-studies.html` returns zero matches.
6. **Brand spelling consistency:** `rg -n "VeriData" en pt es components llms.txt` returns zero matches in updated files (only `components/critical-support.html` remains unreferenced).
7. **Manual HTTP verification:** Serve via `python3 -m http.server 8000` (or `wrangler pages dev .`), verify desktop (`>= 1100px`) header does not wrap, mobile `<dialog>` menu works, language switcher preserves route/query/hash across EN/PT/ES, Mermaid diagrams expand cleanly, and `contact.html?topic=ai|integration|partnership` preselects correctly.
8. **Update `AGENTS.md`:** Refresh Section 3 to reflect the live post-Spec 001 state and update this spec's Status to `Implemented`.
