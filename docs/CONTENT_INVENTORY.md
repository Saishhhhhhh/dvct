# DVCT Website — Content & Asset Inventory

**Document status:** Working inventory (Phase 0 / Phase 1)  
**Source of truth:** `DVCT_WEBSITE_BUILD_SPEC.md` (v1.0, 29 Dec 2026)  
**Project lead:** Saish Chavan (internal reference only — not for public display without approval)

This inventory tracks every brand, legal, portfolio, technology, and media item required before production launch. Items marked **Pending** must not be fabricated or published as verified facts.

---

## 1. Brand, Legal & Contact Identity

| Item | Current Status | Owner | Notes / Action Required |
|---|---|---|---|
| Brand name (`DVCT — DV Communication & Technology`) | Confirmed in brief | Stakeholders | Confirm final legal styling and capitalization |
| Parent company (`Digital Vigyapan` / `https://digitalvigyapan.in/`) | Confirmed in brief | Stakeholders | Confirm exact wording: `"A technology division of Digital Vigyapan"` |
| Temporary wordmark | In use (text-based) | Design / Stakeholders | Supply approved SVG/PNG wordmark (light & dark variants) + clearspace guide |
| Color palette (`#102333`, `#0C223A`, `#075C9C`, `#087C80`) | Proposed in spec | Design / Stakeholders | Approve proposed "Precision & trust" palette |
| Typography (`Manrope` + `Source Sans 3`) | Proposed in spec | Design / Stakeholders | Open-source licensed; confirm sign-off |
| Official domain | Pending | Stakeholders | Needed for canonical URLs, `sitemap.xml`, `robots.txt`, OG metadata |
| Public contact email & phone | Pending | Stakeholders | Omit from footer/contact until verified; form runs in development preview |
| Physical office address | Pending | Stakeholders | Do not invent office locations |
| Legal entity name | Pending | Stakeholders / Legal | Required for Privacy Policy, Terms, and footer copyright |
| Privacy Policy (`/privacy`) & Terms (`/terms`) | Pending | Legal / Stakeholders | Required before collecting real enquiry data |

---

## 2. Portfolio & Case Studies

| Project | Public URL | Current Status | Missing Approvals & Assets |
|---|---|---|---|
| **LinAI** | `https://linai.app/` | Identified; public product features known | Confirm DVCT's exact engineering role, ownership, architecture, module status, metrics (if any), and permission to publish. Supply sanitized desktop/mobile screenshots. |
| **Chutney.agency** | `https://chutney.agency/` | Identified by DVCT team | Confirm project type, problem, scope, features, stack, outcomes, and permission to publish. Supply approved screenshots. |
| **Custom E-commerce Dashboards** | N/A (private/custom) | Identified by DVCT team | Confirm client attribution (or anonymization), actual workflows, integrations, sanitized screenshots (no PII/order IDs/tokens), and results. |

---

## 3. Capabilities & Technologies

| Item | Current Status | Notes |
|---|---|---|
| Core capabilities: Web engineering, SaaS & product engineering, AI & automation, Cloud & DevOps (AWS), E-commerce & dashboards | User-described | Confirm granular service boundaries and deliverables |
| Conditional capabilities: Mobile applications, Product design, Custom software & integrations | Subject to scope confirmation | Confirm availability and examples before full marketing emphasis |
| Technology stack listing | Candidate list in spec | AWS is user-stated. Confirm full verified stack (frontend, backend, data, AI, mobile/commerce) and logo usage permissions. Never label vendor usage as a formal partnership. |

---

## 4. Visual & Media Assets

| Asset | Requirement | Current Status |
|---|---|---|
| Hero editorial visual | Original or licensed authentic engineering photo (1600px+ wide) or approved product screen composition | **Pending** — Using clean typographic/editorial architectural composition in Phase 1 |
| LinAI screenshots | Approved, sanitized desktop & mobile product screens | **Pending** — Text-led editorial preview in Phase 1 |
| Chutney.agency screenshots | Approved site/app screenshots | **Pending** — Text-led editorial preview in Phase 1 |
| E-commerce dashboard screenshots | Approved, sanitized dashboard screens | **Pending** — Text-led editorial preview in Phase 1 |
| AI & automation diagram | Original, restrained horizontal workflow diagram | **Included (Illustrative)** — Explicitly labeled as illustrative architecture |
| Team portraits | Real portraits with consent | **Pending** — Omitted until approved; no stock photos pretending to be employees |
| Social / OG share image (`1200×630`) | Branded Open Graph image | **Pending** — Add once approved logo/domain are ready |

---

## 5. Conditional Sections & Routes (Hidden Until Approved)

| Section / Route | Condition to Enable | Current Status |
|---|---|---|
| `/insights` & `/insights/[slug]` | At least 2 genuine, authored articles approved | **Hidden** (Phase 1 & P0) |
| `/partners` | Verified formal partnerships with evidence & logo permission | **Hidden** |
| `/careers` | Confirmed open roles, work arrangement, and application channel | **Hidden** |
| CMS / Admin (`/admin` or headless CMS) | Approved CMS choice (e.g., Payload/Sanity) and editorial workflow | **Deferred to Phase 2/3** |
| Live Enquiry Backend (`POST /api/enquiries`) | Approved recipient, storage/retention policy, and anti-spam config | **Preview mode** until configured |
