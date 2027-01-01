# Prathist Gowda Ashwath Narayana — AJO / CJA / AEP Portfolio

[![CI](https://github.com/prathistgowda/prathistgowda.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/prathistgowda/prathistgowda.github.io/actions/workflows/ci.yml)
[![Live Site](https://img.shields.io/badge/Live%20Site-Open-0ea5e9?style=flat-square)](https://prathistgowda.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

Portfolio site: speaking photo, dark bento layout, sticky glass navigation, inspectable evidence (**11 flagship systems · 143 flagship tests · 10 live demos · CI**), interactive project explorer (including Case studies / CJA / Healthcare filters), a severity-filtered failure-mode lab combining the simulators, synthetic benchmark tables with method, a guided break-it tour with expected verdicts, public-evidence status stated exactly, evidence chain flow **XDM → Identity → Consent → AJO → CJA**, and current-focus topics covering agentic governance, consent propagation/suppression proof, identity resolution, real-time decisioning, failure injection, and trusted measurement. Projects are grouped inside the company where the work happened, newest first: Credit One Bank (Aug 2024–Present), Sagility (Jul 2023–May 2024), New England College (Apr–Jul 2023), Rippling (Jan 2021–Jul 2022), and Altumind (Jan 2020–Jan 2021) — each year-appropriate to its role. Synthetic systems rebuilt from project patterns — the simulators themselves were not used in those projects; no client data/official endorsement.

Resume: [PrathistGowda-Resume.pdf](PrathistGowda-Resume.pdf) (also linked from the live site). Discovery layer: canonical URL, OpenGraph/Twitter cards with speaking photo, JSON-LD `ProfilePage`/`Person`, favicon, web manifest, `robots.txt`, and image sitemap. Project board: [AEP/AJO/CJA Flagship Portfolio](https://github.com/users/prathistgowda/projects/1).

Flagship synthetic tools, grouped by company:

### Credit One Bank · Aug 2024–Present

| Project | Live demo | Focus |
|---|---|---|
| [Credit One Bank AJO Campaigns, Journeys, Custom Actions & Waterfall Proof](https://github.com/prathistgowda/bank-ajo-campaign-journey-waterfall-proof) | [Open](https://prathistgowda.github.io/bank-ajo-campaign-journey-waterfall-proof/) | Production campaigns/journeys, custom-action idempotency, send-time consent, person-based CJA waterfall reconciliation; company named as project context only, synthetic |
| [The Sendoff Was Still in SFMC](https://github.com/prathistgowda/sfmc-to-ajo-migration-proof) | Article + proof repo | Custom-action email sendoff into SFMC migrated to native AJO: suppression truth, feedback, reconciliation before cutover |
| [AJO Journey Failure Simulator](https://github.com/prathistgowda/ajo-journey-failure-simulator) | [Open](https://prathistgowda.github.io/ajo-journey-failure-simulator/) | Journey composition failure, consent, retries, volume, fallback |
| [Identity Graph Breakpoint Simulator](https://github.com/prathistgowda/identity-graph-breakpoint-simulator) | [Open](https://prathistgowda.github.io/identity-graph-breakpoint-simulator/) | Split profiles, wrong merges, merge policy, CJA inflation |
| [XDM Ingestion Contract Validator](https://github.com/prathistgowda/xdm-ingestion-contract-validator) | [Open](https://prathistgowda.github.io/xdm-ingestion-contract-validator/) | identityMap, timestamp, consent, DULE, AJO/CJA readiness |
| [Consent Propagation & Suppression Proof Engine](https://github.com/prathistgowda/consent-propagation-suppression-proof-engine) | [Open](https://prathistgowda.github.io/consent-propagation-suppression-proof-engine/) | Opt-out during waits, idSpecific scope, propagation latency, pre-send gate, CJA suppression proof |

### Sagility · Jul 2023–May 2024

| Project | Live demo | Focus |
|---|---|---|
| [Sagility Healthcare AEP/AJO Readiness](https://github.com/prathistgowda/sagility-healthcare-aep-ajo-readiness) | [Open](https://prathistgowda.github.io/sagility-healthcare-aep-ajo-readiness/) | Illustrative 300K+ healthcare-profile scale, HIPAA-aware handling, Web SDK, identity/consent/DULE, suppression, CJA proof; employer named only, no client/PHI/confidential details |

### New England College · Apr–Jul 2023

| Project | Live demo | Focus |
|---|---|---|
| [NEC Athletics CJA Journey Analytics](https://github.com/prathistgowda/nec-athletics-cja-journey-analytics) | [Open](https://prathistgowda.github.io/nec-athletics-cja-journey-analytics/) | College-side CJA reporting, cross-domain identity, fallout/waterfall/cohort, attribution; figures illustrative/synthetic, not official NEC data |

### Rippling · Jan 2021–Jul 2022

| Project | Live demo | Focus |
|---|---|---|
| [Rippling ACC → AJO/AEP Migration](https://github.com/prathistgowda/rippling-acc-to-ajo-aep-migration) | [Open](https://prathistgowda.github.io/rippling-acc-to-ajo-aep-migration/) | ACC v7 typology/targeting/templates rebuilt as early AJO/AEP journeys, segment-timing honesty, opt-out reconciliation, CJA feedback proof; employer named only, synthetic |
| [Rippling Initial AJO / CJA / AEP Issues Proof](https://github.com/prathistgowda/rippling-initial-ajo-cja-aep-issues-proof) | [Open](https://prathistgowda.github.io/rippling-initial-ajo-cja-aep-issues-proof/) | Early-adoption issues: duplicate entry, consent after wait, identity split, waterfall reconciliation; employer named only, synthetic |

### Altumind · Jan 2020–Jan 2021

| Project | Live demo | Focus |
|---|---|---|
| [Altumind Launch / Analytics Consent Proof](https://github.com/prathistgowda/altumind-launch-analytics-consent-proof) | [Open](https://prathistgowda.github.io/altumind-launch-analytics-consent-proof/) | Launch data layer/rules under GDPR consent, Workspace funnel proof, Campaign Classic seed/suppression; employer named only, healthcare generic, synthetic |

## Run locally

```bash
npm test
npm start
```

Open <http://localhost:4173>. No dependencies; responsive and accessible static HTML/CSS/JS.

## Boundaries

Synthetic examples only. Companies are named as project context only; no client code, customer data, confidential implementation details, fake metrics, testimonials, client logos, or official endorsement.


## Expert standard

Every flagship states problem, system and evidence — read each for decision, failure seam, proof to demand, and hold/rollback trigger (11 flagship systems · 143 tests · 10 live demos). Projects stay inside their company and role dates: Credit One Bank (Aug 2024–Present), Sagility, NEC, Rippling and Altumind; no later-era features are attributed to earlier roles.

## Experience mapping

Portfolio proof layer for the resume: AJO/CJA/AEP systems, certifications (AD0-E606, AD0-E604, Real-Time CDP Collaboration, PMI CJA, PMI & LL Adobe Analytics), MS Computer Information Systems (New England College) and BE Electronics & Communication Engineering (VTU).

Companies are named as project context only; no client data is published here, and examples are synthetic and labelled.
