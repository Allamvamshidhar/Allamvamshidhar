# Topic maps: Fixed Assets, Accounting Rules (SLA), Cross-module Scenarios

Draft 2026-12-17, awaiting approval. The same build rules apply as for GL, AP, AR and CM: Oracle Help Center 26D is the only source, every fact is cited, and field knowledge is tagged.

Numbers in brackets are line numbers in `sources/<book>.links.tsv`:
- a = faalm, Using Assets
- i = faias, Implementing Assets
- s = faisl, Implementing Subledger Accounting
- u = fausl, Using Subledger Accounting
- h = faiac, Implementing Accounting Hub

---

## Module 1: Fixed Assets (`fa`), about 40 topics

Vision Group asset books:
- VISION IN CORP (INR, April–March)
- VISION US CORP (USD, January–December) and its tax book VISION US FED
- VISION GULF CORP (AED)

These book names are invented for the course and are labelled as examples.

### Process
| ID | Topic | Level | Sources |
|---|---|---|---|
| 1A.1 | Asset lifecycle, the Assets landing page and the watchlist | basic | a3, a4, a7 |
| 1A.2 | How Assets accounting works: Create Accounting for Assets, SLA, journal review | intermediate | a83, a92, a121, a147, a148 |
| 1B.1 | Adding assets manually: CIP, capitalized, expensed, draft mode | basic | a5, a6, a31, a53–55 |
| 1B.2 | Mass Additions from Payables: queues, split, merge, post | intermediate | a8–16 |
| 1B.3 | Assets from receipts (expense and inventory) and from Project Costing | advanced | a21–26 |
| 1B.4 | Legacy conversion and source line preparation in workbooks | intermediate | a27–30 |
| 1B.5 | Fixing posting errors | intermediate | a33 |
| 1B.6 | Assets in secondary ledgers and reporting currencies | advanced | a17–20, a32, a149–152 |
| 1C.1 | Adjusting cost, life, method and category | intermediate | a57–60, a85, a86, a91 |
| 1C.2 | Source lines and source line transfers (CIP to capitalized) | intermediate | a61–65, a89 |
| 1C.3 | Suspending depreciation, unplanned depreciation, units of production | advanced | a66–75, a88, a90 |
| 1C.4 | Mass adjustments, depreciation rules and descriptive details | intermediate | a70, a81, a82, a84, a118, a119, a130 |
| 1D.1 | How depreciation is calculated and reviewed; transactions after depreciation | intermediate | a134, a145, a151, a93 |
| 1D.2 | Deferred depreciation, subcomponents and depreciation override | advanced | a135–139, a144 |
| 1D.3 | What-if depreciation analysis | intermediate | a140–142 |
| 1E.1 | Transfers, assignment changes and unit adjustments | basic | a113–117, a129 |
| 1E.2 | Transferring assets to another book (same or different ledger) | advanced | a120–128 |
| 1F.1 | Tax books: initial and periodic mass copy, previous-year tax import | intermediate | a76–80 |
| 1G.1 | Retiring assets: full, partial, cost and units; gain or loss | basic | a178–181 |
| 1G.2 | Reinstating retirements | intermediate | a182–184, a193 |
| 1G.3 | Mass retirements and installed base synchronization | advanced | a185–192, a194 |
| 1H.1 | CIP: capitalize and reverse capitalize | intermediate | a131–133 |
| 1I.1 | Group assets and member assets | advanced | a44–52 |
| 1J.1 | Leased assets: create, classify, interest | advanced | a34–39 |
| 1J.2 | Lease payment invoices and lease termination | advanced | a40–43 |
| 1K.1 | Impairments and impairment reversals | advanced | a159–168 |
| 1K.2 | Revaluation | advanced | a169–177 |
| 1L.1 | Physical inventory | intermediate | a153–158 |
| 1M.1 | Asset transaction approvals | advanced | a95–109 |
| 1M.2 | Transaction Console | intermediate | a110–112 |
| 1N.1 | Reports, reconciliation reports and OTBI | intermediate | a195–202 |
| 1N.2 | Assets period close: depreciation, accounting, reconciliation to GL | intermediate | a83, a92, a93, a198 |

### Configuration
| ID | Topic | Level | Sources |
|---|---|---|---|
| 2A.1 | Rapid implementation and the three key flexfields (category, asset key, location) | intermediate | i3–8 |
| 2A.2 | Descriptive flexfields and assignment attributes | advanced | i8–10, i15 |
| 2B.1 | Asset locations and deriving location from the Payables ship-to | intermediate | i11–14 |
| 2C.1 | System controls, corporate and tax books, rule-based invoice transfer | intermediate | i16–21 |
| 2C.2 | Group asset setup in the corporate book | advanced | i22–24 |
| 2D.1 | Fiscal years, asset calendars, prorate and retirement conventions | intermediate | i25–28 |
| 2E.1 | Capitalization and low-value thresholds | intermediate | i29–33 |
| 2F.1 | Depreciation methods, including life in periods and annuity | advanced | i34–42 |
| 2G.1 | Asset categories, lease categories, cash-generating units, price indexes | intermediate | i43–51, i65, i66 |
| 2H.1 | Profile options, segregation of duties, enabling override and revaluation, aliases | advanced | i52–64 |
| 2I.1 | Security: Asset Accountant and Asset Accounting Manager roles | intermediate | oafrm |
| 3.1 | What's New 26A–26D, 27A and opt-in expirations for Assets | intermediate | readiness pages |

Assets also gets the usual deliverables: section quizzes, an errors library (only errors with a documented fix), a Q&A bank of 150+ questions, glossary terms, VERIFICATION notes and a 20-fact self-check.

---

## Module 2: Accounting Rules and Mappings (`sla`), about 16 topics

This module goes deeper than GL 1G.2, which gives one topic to accounting methods, rule sets, account rules and mapping sets. It covers how a field on a transaction ends up as a GL account or description, and how rules change values. The ledger topics link back to GL 2E (primary, secondary and reporting currency ledgers) instead of repeating them.

| ID | Topic | Level | Sources |
|---|---|---|---|
| 1A.1 | From transaction to journal: event model, event classes, sources | basic | h127, h128, s3 |
| 1A.2 | One transaction, several ledgers: primary, secondary and reporting currency accounting in SLA | intermediate | s4, s5, h61, h176; links to GL 2E.1/2E.4/2E.6 |
| 1B.1 | Accounting methods and assigning them to ledgers | intermediate | s4, s5, h131, h132 |
| 1B.2 | Journal entry rule sets and journal line rules: conditions, accounting class, merge | intermediate | s6–9 |
| 1B.3 | Account rules: account, segment and value-set rules; conditions; overriding one segment | advanced | s10–12 |
| 1B.4 | Mapping sets: mapping a source value (for example supplier type or item category) to a segment; import mappings; use across applications | advanced | s13–15, h159 |
| 1B.5 | Description rules, conditions and user-defined formulas | intermediate | s16–20 |
| 1B.6 | Supporting references and balances | advanced | s21–24, u17, u24 |
| 1B.7 | Accounting attribute assignments and accounting class usages | advanced | s3, s27 |
| 1B.8 | Transaction Account Builder: deriving default accounts on transactions | advanced | s26 |
| 1B.9 | Chart of accounts mapping: segment rules vs account rules | intermediate | h43–45; links to GL 2C.9 |
| 1C.1 | Running accounting: Create Accounting, the execution report, the online engine | basic | u4, u5, u9, u12 |
| 1C.2 | Accounting exceptions, diagnostics and transfer-to-GL problems | intermediate | u10, u11, u13 |
| 1C.3 | Manual subledger journals, adjustments and reversals | intermediate | u14, u15, u23 |
| 1C.4 | Accrual reversals and multiperiod accounting | advanced | u6, u7, u29–31, s35 |
| 1C.5 | Third-party control accounts, SLA balances and reports | advanced | u18, u25–28, u32–39 |
| 2A.1 | SLA options, profile options, performance, security, migrating rules | advanced | s25, s28–34 |

Each rule topic ends with a worked Vision Group example taken from Oracle's own examples. Two examples:
- A mapping set that sends Vision US supplier type "Contractor" to a different natural account.
- An account rule condition that overrides the cost center segment for one business unit.

---

## Module 3: Cross-module Scenarios (`xs`), about 15 topics

Each scenario is a step-by-step walk-through in plain words. It shows which module does each step, the accounting at each step, the order that matters, and what blocks you. It links to the module topics instead of repeating them. Steps without a 26D source are tagged.

| ID | Scenario | Modules |
|---|---|---|
| 1.1 | Cancel an invoice that's already paid and reconciled: reverse the reconciliation in CM, void the payment (choosing to cancel, hold or leave the invoice), cancel the invoice, then account and check GL | CM → AP → SLA → GL |
| 1.2 | Void a payment when its original period is closed: void accounting date and reissue | AP → GL |
| 1.3 | Partially paid invoice that must go: credit memo instead of cancel | AP |
| 1.4 | Duplicate invoice paid twice: supplier refund or credit memo, applied and reconciled | AP → CM |
| 1.5 | Prepayment to a supplier, then the invoice, then a return | AP |
| 2.1 | Customer check bounced after reconciliation: unreconcile, reverse the receipt, reopen the invoice | CM → AR |
| 2.2 | Customer overpaid: on-account, refund through Payables, reconcile | AR → AP → CM |
| 2.3 | Netting a party that is both customer and supplier | AR ↔ AP |
| 2.4 | Foreign currency invoice paid later: realized gain or loss, then month-end revaluation | AP/AR → GL |
| 3.1 | Payables invoice to depreciating asset: invoice line, Mass Additions, asset, depreciation, GL | AP → FA → GL |
| 3.2 | Invoice cancelled or corrected after the asset was created | AP → FA |
| 3.3 | Wrong category or cost found after depreciation ran | FA → GL |
| 4.1 | Intercompany charge between Vision India and Vision US | GL IC → AP/AR |
| 4.2 | Wrong account on a posted subledger journal: what can and can't be redone | SLA → GL |
| 4.3 | Month-end close order across modules and what each close blocks | AP, AR, CM, FA → GL |

The scenarios module has a quiz but no separate errors library. Its errors live in each module's library.

---

## Build order

FA one section at a time (1A … 3), committing and pushing after each. Then the FA Q&A bank and checks. Then the SLA module, then Scenarios (the scenarios link to FA, so it goes last).
