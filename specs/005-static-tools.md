# Spec 005 — Static integration tools
Status: Implemented

Add a portable /tools/ directory linked from the desktop and mobile site menus in English, Portuguese and Spanish. Run MuleSoft footprint scoring, API readiness, flat file validation and Odoo mapping in browser JavaScript. Offer the existing migration workbook and audit document as unchanged direct downloads. No identity gate, submissions, analytics, backend, frameworks or build step. Preserve the separate website contact workflow.

Compare scoring to the source golden fixtures, verify downloads byte for byte and exercise all four tools plus navigation at mobile and desktop sizes.

## Verification

Adapted the original JavaScript scoring engines from VeridataClientTools before f7d0901 to browser ES modules. All 15 MuleSoft and 9 API readiness golden outputs matched. Chromium exercised the four tools, including editing assessment answers, at EN 1440px, PT 390px and ES 1100px. Both downloads matched their originals byte for byte. Tools are public and ungated.
