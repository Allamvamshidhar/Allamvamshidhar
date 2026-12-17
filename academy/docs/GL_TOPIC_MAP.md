# General Ledger: Topic Map (DRAFT, for approval)

**Source release:** Oracle Fusion Cloud Financials **26D** (newest that loads, checked 2026-12-17; 26D/26C/26B all return 200).
**Main books:** Implementing Enterprise Structures and General Ledger (FAIGL), Using General Ledger (FAUGL), Using Financials for the Public Sector (FAUPS, covers Budgetary Control and Encumbrance), Implementing/Using Subledger Accounting, Implementing Accounting Hub, Security Reference for Financials, Using Functional Setup Manager, Using Common Features, Understanding Enterprise Structures, Using Analytics and Reports for Financials.
**Base URL:** `https://docs.oracle.com/en/cloud/saas/financials/26d/`

Level tags: 🟢 Basic · 🟡 Intermediate · 🔴 Advanced. "↗" = I added it from the docs (it wasn't in your outline). "⚠" = not found in the 26D docs (see the end).

---

## Module 0: Fusion Basics (starter, before GL)

| # | Topic | Level | Main source |
|---|---|---|---|
| 0.1 | What an ERP and a "cloud update" (26A/B/C/D) are | 🟢 | Getting Started with Your Financials Implementation |
| 0.2 | Signing in, the Home page, Navigator, springboard, Redwood vs classic pages | 🟢 | Using Common Features |
| 0.3 | Work areas (General Accounting Dashboard, Journals, Period Close, Financial Reporting Center) | 🟢 | FAUGL › General Accounting Infolets |
| 0.4 | Setup and Maintenance: offerings, functional areas, tasks, scope | 🟢 | Using Functional Setup Manager |
| 0.5 | Scheduled processes: submit, statuses, parameters, process sets, how to read the log and output | 🟢 | Using Common Features; Best Practices for Scheduled Processes |
| 0.6 | ADFdi spreadsheets: install, sign in, upload, the Status column, re-upload | 🟢 | FAUGL › Create Journals in Spreadsheets |
| 0.7 | FBDI: template → CSV/ZIP → Load Interface File for Import → import process | 🟢 | FBDI for Financials (HTML) |
| 0.8 | Reports and analytics in one page: OTBI, BI Publisher, Financial Reporting, Smart View | 🟢 | Using Analytics and Reports for Financials |

## Module G: Glossary
One entry per Oracle term, each linked on first use in every topic. Seeded from all terms in the topics below (about 250 entries expected).

---

## Module GL

Learning path order: **1. How to use (process) → 2. Configuration → 3. What's New → 4. Q&A**. Each section ends with a quiz.

### PATH 1: HOW TO USE (PROCESS)

**1A. GL foundations (concept-first)**
| # | Topic | Level |
|---|---|---|
| 1A.1 | Accounting basics refresher: debits/credits, accruals, trial balance, periods | 🟢 |
| 1A.2 | The accounting cycle in Fusion (subledgers → SLA → GL → close → report) | 🟢 |
| 1A.3 | The sample group: Vision India Pvt Ltd (parent, INR), Vision US Inc (USD), Vision Gulf FZE (UAE, AED), with ledgers, COA and calendar used throughout | 🟢 |
| 1A.4 | Enterprise structure in one picture (concept only; setup is in 2A) | 🟢 |
| 1A.5 | The 4 C's: chart of accounts, calendar, currency, accounting method | 🟢 |

**1B. Journals**
| # | Topic | Level |
|---|---|---|
| 1B.1 | Journal entry components: batch / journal / line, source, category, accounting date, period | 🟢 |
| 1B.2 | Create a manual journal (standard), incl. "How names for batches and journals are derived" | 🟢 |
| 1B.3 | Foreign currency journals: conversion rate types, inverse rate, balance by entered currency, single-currency journals | 🟡 |
| 1B.4 | Statistical journals ↗ (statistical units of measure) | 🟡 |
| 1B.5 | Journal DFFs and attachments (incl. attachments audit ↗) | 🟡 |
| 1B.6 | Create Journal in Spreadsheet (ADFdi): import submission options, balancing validations, Group ID, attachment URLs, 500-line review export limit (FAQ) | 🟢 |
| 1B.7 | FBDI Journal Import → Import Journals: how import data is processed, **error codes for journal import**, correcting errors, Purge Interface Tables | 🟡 |
| 1B.8 | Journal approval: what triggers it, approval rules (spreadsheet vs BPM), participants and attributes, max-amount journal vs line, delegation, Workflow Transaction Console | 🟡 |
| 1B.9 | Posting: manual vs AutoPost, unposted batch statuses (incomplete vs unposted), how balances are calculated, single- vs multi-currency balancing, suspense posting, rounding | 🟢 |
| 1B.10 | Reversals: when a journal becomes reversible, reversal period/date, switch Dr/Cr vs change sign, automatic reversal criteria | 🟡 |
| 1B.11 | Edit / delete / copy rules (approved-not-posted edits, imported-journal edit prevention, categories excluded from manual entry) | 🟡 |
| 1B.12 | Journals copied from primary to secondary ledgers with different calendars ↗ | 🔴 |
| 1B.13 | Recurring journals: types (skeleton, standard, formula), create, schedule | 🟡 |
| 1B.14 | Allocations with Calculation Manager: concepts, Essbase cubes, security, audit | 🟡 |
| 1B.15 | Allocation rules: allocation vs formula components, POV, date-effective rules, generate allocations | 🔴 |
| 1B.16 | Allocation rule sets, variables (runtime prompts), copying/migrating rules | 🔴 |
| 1B.17 | Encumbrance journals and encumbrance types (link to 1F) | 🟡 |

**1C. Period close**
| # | Topic | Level |
|---|---|---|
| 1C.1 | Period statuses (Never Opened, Future Enterable, Open, Closed, Permanently Closed) and what each allows | 🟢 |
| 1C.2 | Open first period, open/close periods, stop GL close while subledger periods are open | 🟢 |
| 1C.3 | Close Monitor and period close components | 🟡 |
| 1C.4 | Currency rates: daily rates spreadsheet, web-service load, historical rates | 🟡 |
| 1C.5 | Revaluation: unrealised gain/loss, income-statement accounts, multiple balancing segments, tracking by segment | 🟡 |
| 1C.6 | Translation: historical rates/amounts, CTA, translation vs reporting currencies, deleting translated balances | 🔴 |
| 1C.7 | Foreign currency valuation accounting for financial services (FX transfer / FX revaluation) ↗ | 🔴 |
| 1C.8 | Consolidation: reporting-only vs balance transfer, multi-level, elimination entries, drill from transferred balances | 🔴 |
| 1C.9 | Year-end close: open first period of new year, retained earnings, Closing Journals (income statement / balance sheet) | 🟡 |
| 1C.10 | Clearing accounts reconciliation: auto vs manual, tolerances, reverse reconciliation, reports ↗ | 🔴 |
| 1C.11 | Subledger-to-GL reconciliation and account reconciliation basics | 🟡 |
| 1C.12 | Optimized maintenance for account balances (26B) ↗ | 🔴 |
| 1C.13 | General Accounting Dashboard, infolets, account groups ↗ | 🟢 |

**1D. Intercompany transactions**
| # | Topic | Level |
|---|---|---|
| 1D.1 | What intercompany is and why balances must net to zero; balancing vs transactions | 🟢 |
| 1D.2 | Outbound / inbound transactions, approval, statuses, resubmitting rejected | 🟡 |
| 1D.3 | Import intercompany transactions; IC DFFs | 🟡 |
| 1D.4 | Invoicing through Receivables/Payables; transaction account definitions (TAD) | 🔴 |
| 1D.5 | Withdraw, reversals, credit memos (incl. 26C batch reversals with standard credit memos) | 🟡 |
| 1D.6 | Intercompany reconciliation | 🟡 |
| 1D.7 | Cross-ledger allocations ↗ | 🔴 |
| 1D.8 | Multitier intercompany operations, automated cross charge of Payables invoices ↗ | 🔴 |

**1E. GL budgets**
| # | Topic | Level |
|---|---|---|
| 1E.1 | Budget upload: flat file vs spreadsheet, how import data is processed, correcting errors, changing amounts to zero | 🟢 |
| 1E.2 | Budget vs actual inquiry and reporting | 🟢 |
| 1E.3 | Integration with EPM Planning / Planning and Budgeting (overview only) | 🟡 |

**1F. Budgetary Control and Encumbrance Accounting** (source: FAUPS)
| # | Topic | Level |
|---|---|---|
| 1F.1 | Budgetary control vs encumbrance accounting; deciding between them | 🟡 |
| 1F.2 | Control budgets, control levels (absolute/advisory/track/none), tolerances | 🟡 |
| 1F.3 | Budget entry; automated funding of expense budgets from revenue (26C) | 🟡 |
| 1F.4 | Funds check vs funds reservation, overrides, validation on requisitions/POs/invoices | 🟡 |
| 1F.5 | Cash control budgets ↗ | 🔴 |
| 1F.6 | Inquiry, reporting and maintenance (incl. permanently close control budget, 26A) | 🟡 |
| 1F.7 | Encumbrance accounting, invoice encumbrance | 🔴 |
| 1F.8 | Budget end process: carry forward, PO carry forward ↗ | 🔴 |

**1G. Subledger Accounting (GL-relevant parts)**
| # | Topic | Level |
|---|---|---|
| 1G.1 | What SLA does: events → Create Accounting → Transfer to GL | 🟢 |
| 1G.2 | Subledger accounting methods, journal entry rule sets, account rules, mapping sets, supporting references | 🔴 |
| 1G.3 | Drilldown GL → subledger; subledger journal adjustments ↗ | 🟡 |
| 1G.4 | Cash basis accounting method for Payables/Receivables (26A) ↗ | 🔴 |

**1H. Inquiry and reporting**
| # | Topic | Level |
|---|---|---|
| 1H.1 | GL balances cubes (Essbase): dimensions, currency types, rebuild/refresh | 🟡 |
| 1H.2 | Inquire on balances, detail balances, account inspector | 🟢 |
| 1H.3 | Smart View: query designer, ad hoc analysis | 🟡 |
| 1H.4 | Financial Reporting Center, Financial Reporting Web Studio / Reporting Web Studio, Narrative Reporting, Workspace | 🟡 |
| 1H.5 | Building a financial report: formulas, ranges, POV, page axis, formats, scheduling | 🔴 |
| 1H.6 | Predefined GL reports: trial balance, journals, account analysis, reconciliation, COA, GL+SLA, workflow rules, approval groups | 🟢 |
| 1H.7 | OTBI GL subject areas | 🟡 |

**1I. Average balance processing** ↗ 🔴 (amount types, average-to-date, effective dates, backdated transactions, non-business days)

### PATH 2: CONFIGURATION

**2A. Enterprise structure**
| # | Topic | Level |
|---|---|---|
| 2A.1 | Enterprise structures overview, business process model, global enterprise guidelines | 🟢 |
| 2A.2 | Enterprise Structures Configurator: design, roll back | 🟡 |
| 2A.3 | Enterprise, locations, legal jurisdictions and authorities | 🟢 |
| 2A.4 | Legal entities, registrations, legal reporting units, party tax profiles | 🟢 |
| 2A.5 | Business units, business functions, override BU account segment values, service provider models, shared service centres | 🟡 |
| 2A.6 | Reference data sharing and sets ↗ | 🟡 |
| 2A.7 | Divisions, departments, cost centres (GL-relevant only) | 🟢 |
| 2A.8 | Diagnostics, Enterprise Structures Setup Report, setup data import/export ↗ | 🟡 |

**2B. Rapid implementation**: every sheet of the enterprise structure + COA spreadsheet, rules, centralised COA management, managing value set values and hierarchies 🟡

**2C. Chart of accounts**
| # | Topic | Level |
|---|---|---|
| 2C.1 | Key flexfields, planning, thick vs thin GL, Essbase character limits | 🟢 |
| 2C.2 | Value sets (every field), BI enablement | 🟡 |
| 2C.3 | Structure and instances, segment labels, balancing segments (single/multiple) | 🟡 |
| 2C.4 | Flexfield deployment ↗ | 🟡 |
| 2C.5 | Related value sets ↗ | 🔴 |
| 2C.6 | Account hierarchies: tree structures, labels, trees and versions, publish, maintenance hierarchies, FBDI import, flattening/audit | 🔴 |
| 2C.7 | Account combinations, dynamic insertion, account aliases, correcting misclassified accounts | 🟡 |
| 2C.8 | Cross-validation rules (UI + spreadsheet) and cross-validation combination sets ↗ | 🔴 |
| 2C.9 | Chart of accounts mapping: segment rules, account rules, multi-source-segment mapping | 🔴 |

**2D. Calendars, currencies, rates**: calendar options and validation, adjusting periods, adding years; currencies, euro derivation; conversion rate types; daily rates setup and security 🟢–🟡

**2E. Ledgers and accounting configuration**
| # | Topic | Level |
|---|---|---|
| 2E.1 | Primary / secondary / reporting currency; ledger vs subledger; ledger ↔ LE ↔ BSV ↔ BU | 🟢 |
| 2E.2 | Create primary ledger; ledger options (every field incl. subledger description language) | 🟡 |
| 2E.3 | Assign legal entities and balancing segments | 🟡 |
| 2E.4 | Secondary ledgers: conversion levels (balance, journal, subledger, adjustment-only), COA mapping | 🔴 |
| 2E.5 | Controlled replication by primary balancing segment values ↗ | 🔴 |
| 2E.6 | Reporting currencies: how balances are calculated; balance initialisation for new ones | 🔴 |
| 2E.7 | Review and submit accounting configuration; balances cube creation; what to do after clone | 🟡 |
| 2E.8 | Ledger sets, data access sets | 🟡 |

**2F. GL options**: accounting automation; journal and reporting sequences; journal approval rules config + notifications (BI Publisher); AutoPost criteria sets; journal reversal criteria; journal sources and categories; lookups; DFFs (date/number validations); GL profile options; processing schedules 🟡

**2G. Intercompany setup**: system options, transaction types, IC period status, organisations ↔ BSVs, customer/supplier assignment, receivables assignments, credit memo processing, balancing rules (precedence, COA rules, clearing options), multitier setup 🟡–🔴

**2H. GL security**: data access set security (full ledger, primary balancing segment, management segment), segment value security (by business function, special considerations per subledger, spreadsheet), GL job roles and privileges, separating Import Journals from FBDI access 🟡

**2I. Budgetary control setup**: enterprise, ledger and BU options, validation options, enablement diagnostic test, encumbrance setup 🔴

**2J. Setup admin**: Setup and Maintenance offerings/functional areas, implementation projects, configuration packages (export/import between environments), migrating allocation rules and financial reports 🟡

**2K. Accounting data archive and purge** ↗ 🔴

### PATH 3: WHAT'S NEW (26A–26D, 27A upcoming)
From `sources/whatsnew/GL_FEATURES.md` (18 entries):
- **26A:** Ledger Agent; Cash basis accounting method for AP/AR; Advanced event model configuration in Accounting Hub; User-defined rate type for agreement-based intercompany; Relocation of Permanently Close Control Budget action
- **26B:** Ledger Agent; Optimized maintenance for account balances; Deep links for budget entries/BC balances; Payroll encumbrance and liquidation
- **26C:** Ledger Agentic Application; Budget Adjustment Assistant; AutoApproved multitier intercompany; Intercompany batch reversals with standard credit memos; Budget entry creation from revenue
- **26D:** Ledger Agentic Application; Budget Adjustment Assistant with policy and approvals; Budget-level control budget management (Visual Builder Add-in for Excel)
- **27A (Upcoming):** no GL-specific feature in the Financials 27A What's New TOC. I'll also check the Opt-In expiry list (it loads) and tag opt-in status per feature.

Each feature is placed in its topic's What's New block, plus a release timeline page.

### PATH 4: Q&A
- Section quizzes (MCQ + scenario), about 8–12 per section
- Module Q&A bank: 150+ questions, weighted to easy-to-miss rules and support scenarios; flashcard mode
- Errors & Solutions library: 40+ entries (see the source issue below)

---

## Items I need you to decide

1. **Customer Connect blocks automated access.** Even with the host allowed, `community.oracle.com/customerconnect/` returns Oracle's firewall error page (`fw_error_www`, HTTP 403) to this container, so I can't read any posts. Options:
   - **(a) Recommended:** build the 40+ errors from Oracle docs (Error Codes for Journal Import, the FAQs like "Why didn't my journal batch post?", "Why didn't AutoPost post…", period/close, allocation, revaluation, IC, cross-validation and budget import sections). Each entry cites the doc; I'll add practitioner fixes only as `⚠ Unverified — field knowledge`. Log the blocker in VERIFICATION.md.
   - (b) You paste or save specific Customer Connect threads into the repo and I cite them as `⚠ Community-sourced`.
2. **Not found in the 26D docs (will go in VERIFICATION.md, not invented):**
   - "Mass changes" and "mass approval" for GL journals: zero hits. I'll drop them unless you know where Oracle documents them.
   - "Auto-accounting rules" in GL: Fusion GL documents **Accounting Automation**, not AutoAccounting (that's a Receivables term). I'll cover Accounting Automation and note the difference.
   - "Establishments": one passing mention only (it's an HCM/legal concept). I'll cover it briefly under legal entities.
   - "Permanently Closed" period status: one mention in FAIGL; I'll check the Common Features / Subledger books for the full status matrix before writing 1C.1.
   - "Financials Questions and Answers" PDF link returns an empty file; I'll use its HTML pages.
3. **Source files in git:** the PDFs (55 MB) and extracted text are Oracle-copyrighted, so I've git-ignored them and committed `sources/fetch.sh` to re-download. Say if you want them committed anyway.
