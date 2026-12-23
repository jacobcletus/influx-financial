# SEO keyword map & content plan

## Page-level keyword map

Every indexable page, grouped by role. Primary keyword is what the page's
title, H1 and first paragraph should center on; supporting terms are
secondary phrases the copy should naturally cover. Intent flags whether the
searcher is informational (comparing/learning) or transactional (ready to
enquire) — it should match the page's call to action.

### Core

| Page | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/` | mortgage broker melbourne | home loan broker, mortgage and accounting, mortgage broker near me | Transactional |
| `/services` | mortgage broker services melbourne | lending and accounting services, mortgage broker services list | Transactional |
| `/why-influx` | why use a mortgage broker | best mortgage broker melbourne, mortgage broker vs bank | Informational → Transactional |
| `/how-it-works` | how does a mortgage broker work | mortgage broker process, what to expect from a broker | Informational |

### Services (lending)

| Page | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/services/home-loans` | home loans melbourne | compare home loans, home loan broker | Transactional |
| `/services/first-home-buyers` | first home buyer melbourne | first home loan, first home buyer help victoria | Transactional |
| `/services/refinancing` | refinance home loan melbourne | mortgage refinance, loyalty tax | Transactional |
| `/services/investment-loans` | investment property loan melbourne | investment loan structure | Transactional |
| `/services/construction-loans` | construction loan melbourne | building loan, knockdown rebuild finance | Transactional |
| `/services/commercial-loans` | commercial loan broker melbourne | commercial property finance | Transactional |
| `/services/asset-finance` | asset finance melbourne | equipment finance, chattel mortgage | Transactional |
| `/services/vehicle-finance` | car finance melbourne | vehicle finance broker, novated vs chattel mortgage | Transactional |
| `/services/self-employed-loans` | self employed home loan | low doc home loan, business owner mortgage | Transactional |
| `/services/debt-consolidation` | debt consolidation loan | consolidate debt into mortgage | Transactional |
| `/services/accounting-tax` | tax planning melbourne | accountant and mortgage broker, business accounting melbourne | Transactional |

### Tools & conversion

| Page | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/calculators` | home loan repayment calculator | mortgage calculator australia | Transactional |
| `/book-consultation` | free mortgage consultation melbourne | book a mortgage broker appointment | Transactional |
| `/faq` | mortgage broker questions | how do mortgage brokers get paid | Informational |

### Resources hub + articles

| Page | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/resources` | home loan guides melbourne | mortgage broker blog, home buying guides | Informational |
| `/resources/how-much-deposit-do-you-need` | how much deposit do I need | 20% deposit rule, LMI, 5% deposit scheme | Informational |
| `/resources/fixed-vs-variable-home-loans` | fixed vs variable home loan | split loan, which is better fixed or variable | Informational |
| `/resources/what-is-pre-approval` | home loan pre-approval | mortgage pre-approval australia, conditional approval | Informational |
| `/resources/home-loan-documents-checklist` | home loan documents checklist | what documents for home loan | Informational |
| `/resources/what-does-refinancing-cost` | cost of refinancing a home loan | discharge fees, break costs | Informational |
| `/resources/offset-accounts-explained` | offset account explained | offset vs redraw | Informational |
| `/resources/tax-time-for-property-owners` | tax for property owners | rental property deductions, depreciation schedule | Informational |
| `/resources/first-home-buyer-guide-craigieburn` | first home buyer craigieburn | buying in craigieburn, 3064 first home buyer | Informational (local) |
| `/resources/house-and-land-finance-melbourne-north` | house and land finance melbourne | building in mickleham, construction loan stages | Informational (local) |

**Overlap watch:** planned article #12 below ("House-and-land packages: how
the finance actually settles") targets the mechanics of house-and-land
finance nationally, while the published
`house-and-land-finance-melbourne-north` article is the local-suburb angle
(Mickleham/Craigieburn/Kalkallo). Keep them differentiated when #12 is
written — link them to each other rather than letting them compete for the
same query.

### Company & trust

| Page | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/about` | influx financial mortgage broker | melbourne mortgage broker and accountant, our story | Branded / Informational |
| `/team` | — (branded/E-E-A-T page) | jose poly mortgage broker, joe anto accountant | N/A — supports author trust signals, not a keyword target |
| `/contact` | mortgage broker mickleham | mortgage broker craigieburn, influx financial contact | Local / Transactional |
| `/case-studies` | mortgage broker client stories | melbourne mortgage broker reviews | Informational — thin until real case studies are approved and published; do not target competitively until then |

### Local area pages (added December 2026)

| Page | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/mortgage-broker-mickleham` | mortgage broker mickleham | home loans mickleham, house and land finance mickleham | Local / Transactional |
| `/mortgage-broker-craigieburn` | mortgage broker craigieburn | refinance craigieburn, home loans craigieburn, first home buyer craigieburn | Local / Transactional |
| `/mortgage-broker-kalkallo` | mortgage broker kalkallo | cloverton home loan, construction loan kalkallo, untitled land finance | Local / Transactional |
| `/mortgage-broker-donnybrook` | mortgage broker donnybrook | olivine house and land finance, off the plan valuation, home loans donnybrook | Local / Transactional |
| `/mortgage-broker-northern-suburbs-melbourne` | mortgage broker melbourne northern suburbs | mortgage broker north melbourne suburbs, broker near craigieburn | Local hub / Transactional |

Copy lives in `src/data/suburbs.ts`; layout in
`src/components/sections/SuburbLanding.astro`. These two pages now own the
"mortgage broker <suburb>" searches, so `/contact` goes back to being a
branded contact page and links to the Mickleham page. To add another suburb,
add an entry to `suburbs.ts` and its key to `suburbOrder` — the dynamic
route `src/pages/mortgage-broker-[suburb].astro` builds the page. Only add
a suburb when there is something true and specific to say about it.

Rules that keep these pages ranking (Dec 2026):
- Each suburb owns ONE angle no other page uses (Craigieburn = refinancing
  and established stock; Kalkallo = untitled land and sunset dates;
  Donnybrook = off-the-plan valuations and the station; Mickleham = the
  office). Never reuse a paragraph or FAQ answer between suburbs.
- Suburb links live in three places only: the hub page, the homepage
  "local areas" band, and each page's two or three `neighbours`. The
  footer carries one link to the hub, never a list of suburbs.
- Reviews on a suburb page come from testimonials tagged `suburb:` and
  `approved: true`. Never invented.
- All 12 suburb pages were written 24 Dec 2026. Angles in use, one per
  suburb: Roxburgh Park = long-held loans and equity; Greenvale =
  self-employed and large blocks; Wollert = turnkey and townhouses;
  Beveridge = site costs; Epping = shift and healthcare income; Wallan =
  acreage and zoning; Doreen = upgraders and bridging; Mernda = low
  deposit and family guarantee.
- `/malayalee-mortgage-broker` (primary: malayalee mortgage broker;
  supporting: malayali mortgage broker, malayalam home loan australia) is
  national, not local. `/jose-poly` targets the branded name search.

### Legal & utility (no keyword target — indexed for trust/compliance, not rankings)

`/privacy-policy`, `/terms`, `/disclaimer`, `/404`.

**Known gap:** `/credit-guide` and `/complaints` are referenced throughout
`docs/OWNER-CHECKLIST.md` and the original site plan as required legal
routes but do not exist yet as pages. They carry no keyword target (they're
compliance documents, not ranking plays) but should be built and linked
from the footer once the owner supplies the credit guide content and AFCA
membership number — see `docs/OWNER-CHECKLIST.md` items 1–4.

Topic clusters: each service page is a hub; articles link up to their hub and
sideways to related articles; hubs link down to their articles ("Helpful
reading") and across to related services.

## Published articles (9)

1. How much deposit do you really need? → `/resources/how-much-deposit-do-you-need`
2. Fixed vs variable home loans → `/resources/fixed-vs-variable-home-loans`
3. Pre-approval explained → `/resources/what-is-pre-approval`
4. Home loan documents checklist → `/resources/home-loan-documents-checklist`
5. What does refinancing actually cost? → `/resources/what-does-refinancing-cost`
6. Offset accounts explained → `/resources/offset-accounts-explained`
7. Tax time for property owners → `/resources/tax-time-for-property-owners`
8. First home buyer guide, Craigieburn → `/resources/first-home-buyer-guide-craigieburn`
9. House-and-land finance, Melbourne's north → `/resources/house-and-land-finance-melbourne-north`

## 20 planned articles

| # | Suggested title | Intent | Primary keyword | Secondary keywords | URL | Internal links | CTA |
|---|---|---|---|---|---|---|---|
| 1 | Stamp duty for first home buyers in Victoria: how concessions work | Info | stamp duty first home buyer victoria | stamp duty exemption, FHB concession | `/resources/stamp-duty-first-home-buyers-victoria` | FHB service, deposit article | Check my eligibility |
| 2 | Guarantor home loans: how parents can help without handing over cash | Info | guarantor home loan | family guarantee, security guarantor | `/resources/guarantor-home-loans-explained` | FHB service, deposit article | Book consultation |
| 3 | Buying at auction in Victoria: finance rules you can't ignore | Info | buying at auction finance | unconditional purchase, auction pre-approval | `/resources/buying-at-auction-finance` | Pre-approval article, FHB page | Get pre-approved |
| 4 | The First Home Guarantee: how the scheme actually works | Info | first home guarantee | 5% deposit scheme, home guarantee scheme | `/resources/first-home-guarantee-explained` | FHB page | Check my eligibility |
| 5 | Rentvesting: buying an investment property while you rent | Info | rentvesting | rent and invest, first property investment | `/resources/rentvesting-explained` | Investment loans | Strategy session |
| 6 | When your fixed rate ends: a 90-day action plan | Info/trans | fixed rate ending | revert rate, fixed rate expiry | `/resources/fixed-rate-ending-action-plan` | Refinancing service, refinance costs article | Loan health check |
| 7 | Cashback offers: genuine saving or shiny distraction? | Info | refinance cashback | cashback home loan | `/resources/refinance-cashback-offers` | Refinance costs article | Loan health check |
| 8 | How lenders assess self-employed income (and the add-backs that help) | Info | self employed home loan requirements | add-backs, low doc | `/resources/how-lenders-assess-self-employed-income` | Self-employed service | Financials review |
| 9 | One year of ABN: your realistic loan options | Info | home loan 1 year self employed | new ABN home loan | `/resources/home-loan-one-year-self-employed` | Self-employed service | Book consultation |
| 10 | Using home equity to buy an investment property | Info | using equity to buy investment property | usable equity, equity release | `/resources/using-equity-to-buy-investment-property` | Investment loans, offset article | Equity assessment |
| 11 | Interest-only investment loans: cash flow vs total cost | Info | interest only investment loan | IO vs P&I | `/resources/interest-only-investment-loans` | Investment loans | Strategy session |
| 12 | House-and-land packages: how the finance actually settles | Info | house and land package finance | construction loan stages | `/resources/house-and-land-package-finance` | Construction loans, house-and-land-finance-melbourne-north article | Project review |
| 13 | Progress payments explained for first-time builders | Info | construction loan progress payments | drawdowns, building stages | `/resources/construction-progress-payments` | Construction loans | Project review |
| 14 | Chattel mortgage vs lease: choosing business vehicle finance | Info | chattel mortgage vs lease | business car finance | `/resources/chattel-mortgage-vs-lease` | Asset finance, vehicle finance, accounting | Quick quote |
| 15 | Buying your business premises vs renting: the finance maths | Info | buy commercial property for business | owner occupied commercial loan | `/resources/buying-business-premises` | Commercial loans | Scenario discussion |
| 16 | Credit scores and home loans: what actually matters | Info | credit score home loan | credit enquiries, credit file | `/resources/credit-scores-and-home-loans` | Documents article, pre-approval | Book consultation |
| 17 | Borrowing power: why every calculator gives a different answer | Info | borrowing power calculator accuracy | borrowing capacity | `/resources/borrowing-power-explained` | Calculators page | Real numbers session |
| 18 | Bridging loans: buying before you sell | Info | bridging loan australia | bridging finance | `/resources/bridging-loans-explained` | Home loans, refinancing | Book consultation |
| 19 | Debt recycling: turning home debt into investment debt (carefully) | Info | debt recycling | tax deductible debt | `/resources/debt-recycling-explained` | Investment loans, accounting-tax | Joint strategy session |
| 20 | Mortgage vs super vs offset: where should spare cash go? | Info | pay off mortgage or invest | extra repayments vs super | `/resources/mortgage-super-or-offset` | Offset article, accounting-tax | Book consultation |

Rules: no article ships without genuine usefulness (no filler), a named
author, a review date, general-advice disclaimer, and no time-sensitive
thresholds stated without an authoritative source and last-reviewed date.

Every published article now also carries a `seoTitle` field in its
frontmatter (kept under ~60 characters, distinct from the longer editorial
`title` used as the on-page heading) — new articles should set one too, or
the page falls back to `{title} | Influx Financial`, which is too long for
most of the headline styles above.
