# Spec 004 — Case studies and animated architecture
Status: Implemented

## Reading experience
Redesign the EN, PT and ES case studies pages together. Keep the existing URLs, detailView anchors, metadata, navigation, contact links and shared footer. Replace the dossier stack with a compact three-project index and spacious editorial sections. Lead with the operational outcome, then explain the problem and decision. Keep technology names secondary. Put engineering tradeoffs in individually expandable rows. Preserve technical qualifications and avoid new performance claims.

## Illustrated flows
Show an original, locally rendered SVG illustration beside each story, above technical details. Use ink backgrounds, brushed silver isometric components, emerald paths, clear arrowheads and HTML labels. Replace Mermaid and remote icons. Use a separate mobile layout with readable labels. Keep complete branch descriptions available in localized text.

1. Donor registration. Trace mobile or Health Cloud through the MuleSoft Experience, Process and System APIs to Oracle DMS and Data360. Explain deferral handling separately.
2. ERP. Show API Gateway and Lambda splitting into the database path through RDS Proxy to Aurora and the background path through EventBridge, SQS and a worker to storage and notifications.
3. CRM. Trace Chatwoot validation and tenant routing in n8n. Show the HubSpot no-op and EspoCRM lookup, update, creation and stale mapping paths distinctly.

Animate one short sequence on entry. Let readers replay, pause and select stages with localized captions. Keep static diagrams and content usable without JavaScript. Respect reduced motion and pause offscreen.

## Acceptance
Check all locales at 390, 1100 and 1440px in Chromium. Verify anchors, controls, keyboard access, motion preferences, diagram alignment, overflow, metadata and links. Capture screenshots. Version page-specific assets and refresh AGENTS.md. Keep changes on the feature branch for review.

## Review
Chromium checks covered all three locales at 390, 1100 and 1440px. Verified stage selection, pause and replay, offscreen pause, reduced motion and a static fallback. The Portuguese page now includes the localized closing contact section. Original case anchors and head metadata are preserved.
