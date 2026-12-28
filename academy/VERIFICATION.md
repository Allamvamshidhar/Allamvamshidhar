# Verification log

Release used: **Oracle Fusion Cloud Financials 26D** (checked 2026-12-17; 26D, 26C, 26B all load).

## Source access issues
| Date | Source | Issue | Action |
|---|---|---|---|
| 2026-12-17 | community.oracle.com/customerconnect | Returns Oracle firewall error page (`fw_error_www`, HTTP 403) to automated requests, even with host allowed | No posts read. User decided: build errors from Oracle docs |
| 2026-12-17 | fafaq/financials-questions-and-answers.pdf | Downloaded file is empty | Use HTML pages instead |
| 2026-12-17 | readiness/erp/<rel>/fin<rel>/ | URL in brief redirects; correct path is `fins<rel>` | Used `fins26a`…`fins27a` |

## Not found in docs (26D)
| Item | Searched | Result |
|---|---|---|
| GL "mass changes" | FAIGL, FAUGL, FAUPS | 0 hits |
| GL "mass approval" | FAIGL, FAUGL, FAUPS | 0 hits |
| "Auto-accounting rules" in GL | FAIGL, FAUGL | GL documents "Accounting Automation"; AutoAccounting is a Receivables term |
| "Establishments" | FAIGL | 1 passing mention only |
| "Permanently Closed" period status | FAIGL, FAUGL | 1 mention in FAIGL; full status matrix still to confirm |

## Ambiguous doc passages
| Topic | Source | Passage | How we wrote it |
|---|---|---|---|
| gl-1b-1 | FAUGL 26D › Journal Entry Components | "If you use reporting currencies or secondary ledgers with a journal or subledger conversion level, select a reporting currencies or secondary ledger for your journal. Creating manual journals is an exception…because their journals propagate directly from their primary ledger." The two sentences pull in opposite directions. | Gotcha says journals for these ledgers flow from the primary, flagged ⚠ ambiguous. Re-check when writing gl-2e-4 (conversion levels). |

## Unverified items (field knowledge)
| Topic | Item | Note |
|---|---|---|
| glossary › Ledger | "4 C's" nickname | Oracle docs say a primary ledger combines chart of accounts, calendar and currency plus a subledger accounting method (FAIGL › How Charts of Accounts, Ledgers… Are Created Using Spreadsheets). The "4 C's" label is practitioner shorthand; the glossary says so. |

## Fact checks
_Phase (e) will record 20 random facts checked against their sources._

## Section 1B part 2 (gl-1b-2 … gl-1b-7), 26D
| Item | Status |
|---|---|
| Create Journal defaults: batch period = latest open period, currency = ledger currency | ⚠ Unverified — field knowledge; not stated in the docs read |
| Default values of "Require manually entered journals balance by currency" and "Limit a journal to a single currency" (Off) | ⚠ Unverified — field knowledge |
| AutoCopy source and approval rules interaction | ⚠ Unverified — field knowledge |
| "Allow mixed statistical and monetary journals" | Confirmed: FAIGL 26D Specify Ledger Options (option text: same line) |
| Freeze Journals values Yes / Partial - Allow Import Correction Only | Confirmed: FAUGL FAQ "How can I prevent edits to journal entries created from journal import?" |
| Import error codes (EP, EU, EF, EC, EM, ER families) | Confirmed: FAUGL "Error Codes for Journal Import"; fixes follow the documented Correct Import Errors / Delete Import Data flow |
| Examples' rates (83.00 INR/USD) and account 62300 Consulting | Illustrative, labelled in the text |

## Section 1B part 3 (gl-1b-8 … gl-1b-13), 26D
| Item | Status |
|---|---|
| Journal source approval checkbox label "Require Journal Approval" | ⚠ Unverified — field knowledge; docs say only that the source must be enabled for approval |
| "Allocation journals aren't routed through the approval process" vs Sample Template 2 rules for the Allocations source | Ambiguous in FAUGL 26D; both shown in the topic. Re-check at gl-1b-15 |
| Deleting unposted journals (Delete in Batch Actions) | ⚠ Unverified — field knowledge; docs read cover only "can't delete posted" |
| Ledger options Enable journal approval, Notify when prior period journal, suspense/rounding/threshold fields | Confirmed: FAIGL 26D Specify Ledger Options example |

## 1B.14–1B.17
| Item | Status |
|---|---|
| Foreign currency encumbrance journals: "How Journals Are Imported" says they can be imported; error EC10 says they can't be created in a foreign currency | Conflict in FAUGL 26D; both shown in gl-1b-17 |
| Predefined encumbrance types (Commitment, Obligation) | ⚠ Unverified — field knowledge |
| Glossary "GL balances cube … one per chart of accounts and calendar" | To confirm at gl-1h-1 |

## 1E GL budgets (gl-1e-1 to 1e-3)
- All facts cite faugl Budget Uploads chapter (Overview, Flat File, How Processed, Spreadsheet, Correct Errors, Change to Zero, Inquire on Detail Balances), faigl customer-specific cube dimension values, faups Load Budgets / Loading Budget from EPM / Budget Scenario.
- Skipped: faups "Set Up Financials Cloud for Loading Budget from EPM" (title not resolved in TOC; not needed).
- Not stated: BUDGET_AMOUNT doc text reads "for account types, expense and assets" (ambiguous); course says only "the amount".
- Errors budget-period-closed and budget-scenario-missing are written from documented rules, not from a quoted error message.
- Glossary: Smart View definition ("Excel add-in") to re-cite from the Smart View topic in 1H.

## 1F Budgetary Control and encumbrance (gl-1f-1 to 1f-8)
- Source: Using Financials for the Public Sector (faups), 26D. Several section titles wrap in the PDF text; read by line number from sources/txt/using-financials-for-the-public-sector.txt and cited by their TOC titles.
- Funds check vs funds reservation definition comes from the "Budgetary Control Implementation: Vision City" example (faups), the only 26D passage found that states it.
- ⚠ Unverified — field knowledge: encumbrance journal lines in 1F.7 (Dr Expense / Cr Encumbrance reserve; reversal at invoice).
- Errors bc-insufficient-funds, bc-pending-lines use the documented status names from "Budgetary Control Validation Failures and Corrective Actions"; bc-period-not-open uses the funds status text from "Budget Period Status Options".
- Browser check (Playwright) passed for 1B.14–1F.8: no console errors, no raw markers, no missing glossary terms.

## 1G Subledger Accounting for GL users (gl-1g-1 to 1g-4)
- Sources: fausl (Create Accounting, Post, Manage Accounting Errors, adjustments, review, Analyze Journal Entry), faisl (Accounting Method, Journal Entry Rule Set, Journal Line Rules, Account Rules, Mapping Sets, Subledger Accounting Options), faups (cash basis definition and use).
- Skipped (login): "How to Achieve Cash Basis Accounting" white paper on Cloud Customer Connect, referenced by faups; not read.
- "Description Rules" cited only for the component's role; its page detail not used.
- sla-invalid-account cause was reworded to the documented wording only ("is invalid, or end dated with an invalid alternate account"); no unverified wording remains.

## 1H Inquiry and reporting, 1I Average balances
- Confirmed (closes open item from 1B.14–17): a GL balances cube is created for each new unique chart of accounts + accounting calendar combination (faigl "Overview of Oracle General Ledger Balances Cubes"). Glossary term already states this.
- Cited by page purpose only, detail not read: faugl "Add Formulas to a Financial Reporting Report", "Set User and Grid Points of View for a Financial Reporting Report", "Schedule Financial Reporting Reports".
- Smart View glossary term re-cited to faugl "Overview of Smart View".
- Not used: the Oracle Smart View for Office user's guide link (EPM docs) referenced by faugl.
- 1I: all facts from faugl Average Balance Processing chapter; reports from "Oracle General Ledger Predefined Reports".

## 2A–2C Enterprise structures, rapid implementation, chart of accounts
- Sources: faigl (enterprise structures, rapid implementation workbook, key flexfields, value sets, structure/instance, balancing segments, deployment, related value sets, hierarchies, cross-validation rules and combination sets, COA mapping) and faesc.
- All account values in Vision Group examples are illustrative.

## 2D Calendars, currencies and rates
- Sources: faigl calendar chapter (options, validation, naming, Add Year, format change, EBS upgrade) and currencies/rate types/daily rates pages.
- Checked live on docs.oracle.com (26D): "Accounting Calendar Options" URL holds the calendar options content (Budgetary Control Only, Period Frequency); "Specify Ledger Options" holds the ledger options fields.
- Rate figures (e.g. CAD 0.73) are illustrative.

## 2E Ledgers and accounting configuration
- Sources: faigl ledgers chapter (primary/secondary/reporting currencies, create primary ledger, Specify Ledger Options, LE and BSV assignment, controlled replication, reporting currency balances, opening first period, balance initialization), "GL Balance Cube Processes Run from User Interface" for Review and Submit, ledger set examples and classifications.
- Skipped (login): Cloud ERP Enterprise Structures White Paper (Doc ID 2415848.1) on My Oracle Support, referenced by the controlled replication pages; not read.
- Vision India ledger option values (accounts, first period Apr-24) are illustrative.

## 2F General Ledger options
- Sources: faugl (journal import FAQs: Freeze Journals, exclude category, Import Using Key), faigl (Specify Ledger Options, journal approval setup, Simplified Workflow Rules Configuration, Journal Reversals, sequences, Accounting Automation, lookups, descriptive flexfields, profile options, processing schedules), oafrm (Financial Application Administrator role privileges).
- No GL-specific profile option names are given: the faigl pages used describe profile options generically, and none were invented.
- Journal source approval checkbox label remains ⚠ Unverified (see 1B note); 2F.1 refers to it generically.
- Cited by page purpose only: "Overview of Financials Configurable Workflow Notifications", "Modify Journal Approval Notifications with Analytics Publisher".

## 2G Intercompany setup
- Sources: faigl intercompany chapter (system options, transaction types, period status, organizations, BSV association, customer/supplier assignment, credit memo configuration, receivables assignments, balancing rules and clearing options).
- Vision Group IC accounts and clearing value 199 are illustrative.

## 2H GL security
- Sources: faigl security chapter (overview, data access sets, segment value security by business function, spreadsheet rules and assignments, role best practices) and oafrm job role pages.
- Task name "Manage Data Access Sets" confirmed in the Getting Started with Your Financials Implementation guide text; no indexed link for that guide, so not cited by URL.
- Skipped (login): Segment Value Security without Business Function Implementation Guide (Doc ID 3054824.1) on My Oracle Support.
- 2H.3 gotcha "GL job role with no data access set shows no ledger data" tagged ⚠ Unverified — field knowledge.

## 2I Budgetary control setup
- Sources: faups enterprise options, Enable Budgetary Control, control budget filter example, journal exceptions, COA/budget mapping, diagnostics, invoice encumbrance setup, cash controls. Usage remains in 1F.

## 2J Setup administration
- Sources: oafsm (offerings, functional areas, implementation projects, setup export/import, CSV packages) and faigl archive and purge chapter.
- Retention years in the example are illustrative.

## GL 3 — What's New 26A–27A (gl-3-1, quiz-3)

- Every feature row cites its Financials What's New readiness page (26A–26D). Pages were fetched live from docs.oracle.com, December 2026.
- 27A: the readiness index listed no GL-specific features at the time of writing; shown as "Upcoming".
- Opt-in expirations come from optincurrent.html and the 26D Opt In page. The local copy of whatsnew/optin.html was stale (it stops at 24C) and was not used.
- Skipped because they need sign-in: Cloud Customer Connect forums, where Oracle says future expirations are announced.
- The 5 quiz questions were checked against the same pages as the topic.

## Self-check: 20 random facts (phase e)

Picked by a seeded random script: 20 topics, one cited sentence each. Each was checked against the live 26D page it cites.

| # | Topic | Claim | Result |
|---|---|---|---|
| 1 | gl-2e-2 | CTA can change only after deleting translated balances | ✓ |
| 2 | gl-1d-6 | IC accounted amounts differ when rates differ | ✓ |
| 3 | gl-1d-1 | Multitier IC covers loans and fund transfers | ✓ (page example is a working-capital loan routed through a clearing org) |
| 4 | gl-2f-6 | User-level profile values override site level | ✓ |
| 5 | gl-2e-8 | Saving a ledger set runs Create Ledger Set | ✓ |
| 6 | gl-1c-7 | Balance sheet FX position and counter-position must differ | ✓ |
| 7 | gl-1h-1 | Cube accounting period = years, quarters, periods from the calendar | ✓ |
| 8 | gl-1e-3 | Funds Reserve from Manage Revisions updates Budgetary Control and GL | ✓ |
| 9 | gl-1c-13 | Run Extract refreshes the AP/AR reconciliation infolets | ✓ |
| 10 | gl-1d-8 | Up to two clearing organizations on a route | ✓ |
| 11 | gl-1b-2 | "Post does save, complete and post in one step" | ✗ Not stated on the cited page or anywhere in the guide. **Fixed:** reworded in two places to what the page says (a journal posts once saved, completed and approved if needed), and the Post button is now cited to Automatic or Manual Journal Posting. |
| 12 | gl-2c-2 | Wrong account type misstates statements and year-end handling | ✓ |
| 13 | gl-1g-3 | XLA_OVERRIDE_SUBLEDGER_JOURNAL_ENTRY_PRIV needed to correct accounts | ✓ |
| 14 | gl-2e-1 | One primary ledger, BSV per legal entity | ✓ |
| 15 | gl-2e-5 | Replicate Journals… Target Ledger blank = all enabled secondaries | ✓ |
| 16 | gl-2e-3 | Extra BSVs go directly to the ledger for adjustments | ✓ |
| 17 | gl-1c-11 | Reconciliation exceptions: incomplete accounting, mismatched amounts, manual journals, other sources | ✓ |
| 18 | gl-1f-2 | Annual budget calendar gives no monthly balances | ✓ |
| 19 | gl-1b-13 | Journals work area plus Create Allocation Rules access | ✓ |
| 20 | gl-2h-3 | FAA maintains financial setup, rules and access | ✓ |

Result: 19 of 20 confirmed. The one failure was fixed; the same wording elsewhere was searched for and none remains.

## GL Q&A bank (qa.js): 197 new items, 209 in total

- Written separately from the section quizzes; none repeats a quiz question. The Q&A bank and flashcards show only qa.js again (the earlier merge with quiz questions was removed).
- Each item is based on a sentence already cited in its topic, and its source is that topic's citation (looked up by number, so a wrong number would fail the build script). No new facts were added. No item uses a fact tagged ⚠ Unverified.
- Spot-check: 8 random items checked against the live 26D pages (qa-gl-025, 031, 037, 051, 095, 114, 150, 179). All confirmed.

# Payables (AP) module

Sources added: FAPPP Using Payables Invoice to Pay, FAIPP Implementing Payables Invoice to Pay, OAPRC Using Procurement (26D). Their tables of contents are in sources/fappp|faipp|oaprc.links.tsv, and doclinks.js was regenerated from them.

## AP 1A — Foundations (ap-1a-1 to 1a-4)

- Every statement is cited to FAPPP, FAESC or OAFRM pages, read from the 26D PDFs.
- Not cited, and marked as such in the text: the debit/credit pattern in ap-1a-1 Accounting is general accounting ("typically… exact accounts come from your setup"). Business unit names, the INV-7781 invoice and supplier names are illustrative.
- Role descriptions are paraphrased from the OAFRM role pages.

## AP 1B — Suppliers (ap-1b-1 to 1b-5, quiz-1B, 5 errors)

- Supplier pages come from OAPRC (Using Procurement). Bank accounts and the validation service come from FAIPP.
- "Merge Suppliers" is in the OAPRC PDF (chapter Supplier Profiles, p. 65) but not in the HTML table of contents. It is cited to the public PDF.
- No navigation paths were invented: Create Supplier, Manage Suppliers, the Sites and Site Assignments subtabs, Autocreate Assignments, Purge Supplier Interface Records, Inactivate Suppliers and Configure Procurement Business Function are all taken from the pages cited.
- Errors library started (FFA.errors.ap) with 5 doc-backed entries: no site assignment, international payment flag, blank View Invoice, no BU data access, prospective supplier.

## AP 1C — Invoices, parts 1–2 (ap-1c-1 to 1c-12)

- Sources: FAPPP (invoice types, landing page, lines, distributions, matching, Match in Full, freight allocation, taxes, payment terms, installments, prepayments, corrections, recurring invoices, import, interface tables, electronic invoices, IDR, incomplete invoice routing, Supplier Portal) and FAIPP (distribution sets, withholding setup, Example of Creating Payment Terms Based on Days).
- "Considerations for Creating Invoices in a Spreadsheet" isn't in the HTML table of contents. It is cited to the public FAPPP PDF.
- Oracle's quantity-correction example table (Invoice Corrections) shows a billed quantity of 150 after a -10 debit memo on 200. That looks like a typo in the source, so the topic doesn't repeat the number.
- The prepayment accounting line in ap-1c-8 (asset on payment, offset against the liability on application) isn't stated on the cited pages. It is tagged ⚠ Unverified — field knowledge.
- Day of Month example dates (10 and 12 March) apply Oracle's own January rule (cutoff 11, day 15, months ahead 0) to a different month.

## AP 1C part 3, quiz-1C and errors (ap-1c-13 to 1c-17)

- Deferred expenses: entries and amounts come from Oracle's own 12,000 USD lease example. Vision India's INR example applies the default proration by periods.
- Assets, Projects, Cost Management and Landed Cost: each flag and transfer process is quoted from its own FAPPP page.
- Payables Agent: FAPPP 26D gives only an overview and points to "Detailed Adoption Guidance: Payables Agent", which isn't in the Help Center books used here. No setup steps are described.
- The IDR setup page mentions an error that points to a My Oracle Support note. Per the brief (login required), it isn't used.
- Quiz 1C: 21 questions. Errors: 9 new doc-backed entries (14 for AP so far). Fix steps that go beyond the cited page are kept to direct consequences of it.

## AP 1D — Validation and holds (ap-1d-1 to 1d-5, quiz-1D, 6 errors)

- Sources: FAPPP (validation, tolerances, PO quantity tolerance, price-correction weighted average, Types of Holds, Holds and Releases, How Invoice Holds Work, user-defined holds, tax calculation holds, Fix an Account Hold, hold routing, consolidated notifications, Matching Hold Detail Report) and FAIPP (Setting Up Tolerance Validation for PO Quantity).
- The Types of Holds tables come out garbled in PDF text extraction. Only hold names, the hold family and the accounting/manual-release flags that read clearly are used; per-hold fix text is generalized.
- The tolerance example (5% received: 105 passes, 106 holds) is worked out from Oracle's definition, not quoted from it.
- "Fix an Account Hold" is the TOC title of the page whose URL slug is how-can-i-fix-the-accounting-hold-error.
- AP errors: 20 so far.

## AP 1E — Invoice approval (ap-1e-1 to 1e-3, quiz-1E, 3 errors)

- Sources: FAPPP (How Invoices Are Approved, Considerations for Approval Actions, force-approve FAQ, One Time Payments approvals FAQ, approval rules spreadsheet, Payables workflow notifications, Financials configurable notifications, Exclude Approval for Invoices Imported from a Specific Source) and FAIPP (Attributes for Invoice Approval Rules).
- The predefined thresholds (1000) carry no currency in the source, so none is added.
- AP errors: 23.

## AP 1F part 1 — Payments (ap-1f-1 to 1f-5, 5 errors)

- Sources: FAPPP chapter Payments (PPR processing and template, pay through dates, maximize credits, credits up to zero, installment not selected, payment types and actions, Electronic Payments, Check Payments, positive pay, separate remittance advice, skipped and spoiled documents, transmission and validation errors, terminate, locked documents, reprint numbering).
- The Electronic and Check Payments walkthroughs use Oracle demo data (BofA-204, 129Group, check numbers 373001–373100). Only the setup steps and field names are reused; Vision US borrows the check number range for illustration.
- AP errors: 28.

## AP 1F part 2 — Payments (ap-1f-6 to 1f-11, quiz-1F, 4 errors)

- Sources: FAPPP (cross-currency payments and user rates, missing cross-currency rates, third-party payments, centralized processing, bank account and profile assignment, company-code bank lookup, payment approval, interest invoices and calculation, payment statuses, void, stop payment, escheatment, ISO 20022 grouping, validations, acknowledgments, 2019 templates) and FAIPP (How You Set Up Payment Approval).
- "Automatic Population of Payment Process Profiles by Company Codes" is in the TOC, but its PDF text couldn't be isolated, so it isn't cited. Only the bank account lookup page is used.
- The escheatment accounting table is Oracle's, for Offset Segments None and Account for Payment at issue and clearing. The topic says so.
- The 1F.11 example (automatic void after an L2 rejection) relies on the Disbursement Acknowledgment Automatic Voiding Option. The outcome depends on how that option is set.
- AP errors: 32. Quiz 1F: 20.

## AP 1G and 1H — Accounting; period close and reconciliation (ap-1g-1 to 1g-3, ap-1h-1 to 1h-3, quizzes 1G and 1H, 4 errors)

- Sources: FAPPP (How Invoices and Payments Are Accounted, Variance Accounts, perpetual vs period-end accrual FAQ, missing conversion rates, cross-currency accounting, Considerations for Closing a Payables Period, cancel unsubmitted invoices, Period Close Exceptions, Unaccounted Transactions and Sweep, Prepare Payables to GL Reconciliation, reconciliation report considerations and overview, Trial Balance, Posted Invoice and Payment Registers, Open Items Revaluation) and FAIPP (Guidelines for Payment Accounting Options).
- The Oracle sources name the period-end accrual process differently: "Create Period End Accruals" on Variance Accounts and "Create Uninvoiced Receipt Accruals" in the FAQ. The topic uses the FAQ's name, which is the one it cites.
- The 1G.3 Vision US choice is labelled illustrative.
- ap-1h-2 links to GL 1C.11 (gl-1c-11) for the GL side of the reconciliation.
- AP errors: 36.

## AP 1I — Reports and analytics (ap-1i-1 to 1i-4, quiz-1I)

- Sources: FAPPP (Oracle Fusion Payables Predefined Reports, PPR Status reports, Payment File Register reports, US 1099 Report overview, single 1099 return, US 1099 Invoice Exceptions overview, Payables Subject Areas).
- The report descriptions paraphrase the predefined reports table. The aging buckets and the discount terms in the examples are illustrative.
- Process part (sections 1A–1I) is complete: 56 topics.

## AP 2A–2C — Common, invoice and payment options (6 topics, 3 quizzes, 2 errors)

- Sources: FAIPP (Guidelines for Common Options, Default Distributions, Accruing Expense Items, Configure Escheatment Options, gain/loss FAQ, Automatic Offsets, Offset Segments and the balanced-liability example, Guidelines For Invoice Options, Document Sequencing, Attachment Security, Discount and Interest Allocation Methods, Payment Accounting Options, currency conversion FAQ) and FAPPP (Centralized Payment Processing; chronological voucher example).
- FAIPP 26D has no full field table for Manage Payment Options. ap-2c-1 lists only the three documented settings (payment accounting, currency conversion, minimum days to escheat) and adds no other fields.
- The document sequencing table repeats only the rows that read clearly in the source.
- The account numbers in the ap-2a-1 example are illustrative.
- AP errors: 38.

## AP 2D Payables configuration (ap-2d-1 to ap-2d-8)
- Sources: faipp (Payables calendars, Payment Terms and Reference Data Sharing, Distribution Sets, Invoice Tolerances, Setting Up Tolerance Validation for PO Quantity, Invoice Holds and Releases, TAD configuration/activation, auditing objects, lease accounting sources); fappp (Overview of Transaction Account Definition, holds routing).
- The 26D docs don't give a full field table for Manage Payables Calendars. Only the generation inputs Oracle names are listed.
- The Vision Group examples (calendar start dates, set names, hold names, tolerance names) are illustrations, not Oracle data.
- Two errors were added: ap-term-not-available and ap-tad-no-account. Their causes are taken from Oracle's documented conditions. The fixes are conservative.

## AP 2E Tax reporting and withholding (ap-2e-1 to ap-2e-3)
- Sources: these faipp pages: Withholding Tax Options, Income Tax Reporting Options, Define Payables Setup for Withholding Tax, Withholding Tax Codes, Withholding Tax Code Rate Types, Withholding Tax Classifications, Withholding Tax Certificates and Exceptions, How can I set thresholds for withholding taxes?, How You Use US 1099 Reporting, Guidelines for Reporting Limit Methods for Income Tax Regions, and Reporting Entities.
- The India and Gulf examples show only Oracle's generic withholding setup. No country-specific statutory rates are claimed. Localization (for example India TDS) is out of scope for this module.
- The Oracle source page for the 1099 setup step calls it "Manage Tax Options", while the options page calls it "Manage Tax Reporting and Withholding Tax Options". The topics use the options-page name.

## AP 2F Invoice processing and approval setup (ap-2f-1, ap-2f-2)
- Sources: faipp pages How Integrated Invoice Imaging Works for Oracle Cloud Implementations, Considerations for Receiving Invoice Images from Email, How Invoices Are Approved, and Attributes for Invoice Approval Rules.
- The approval attribute list in the topic is a selection. Oracle's page lists every attribute.
- One gotcha is tagged ⚠ Unverified: the 1000 threshold in the predefined rule is stated without a currency.
- The imaging limit of 170 characters is Oracle's own worked example for five attributes.

## AP 2G Disbursements setup (ap-2g-1 to ap-2g-6)
- Sources: faipp chapters 7–9: Payment Methods, Usage Rules, Payment Method Defaulting, Payment Process Profiles, Payment System Accounts, formats, validations, Analytics Publisher templates, transmission, payment systems, PGP, payment approval setup, Granting Payment Function Access, system security, encryption, and PII removal.
- **Skipped (login required):** the Payments Wallet Migration note, which Oracle's transmission configuration page links to. It's a My Oracle Support note. The topic only says that Oracle requires the step.
- ⚠ Unverified, in ap-2g-2: 26D has no complete field table for Create Payment Process Profile. The topic says so instead of listing fields.
- The Granting Payment Function Access steps use Authorization Policy Manager (/apm), as the 26D page states. They are summarised, not reproduced.
- Glossary: added "Payment method".

## AP 2H and 2I (ap-2h-1, ap-2h-2, ap-2i-1)
- Sources: faipp pages Overview of Invoice and Payment Configuration for Rapid Implementation, Guidelines for Common Options for Payables and Procurement, Overview of Public Business Events, Business Events for Payables and Payments, and both Enable … Business Events Profile Option pages. Also oafrm job role pages for Accounts Payable Specialist, Supervisor, Invoice Supervisor, Payment Supervisor and Manager.
- The role descriptions are paraphrased. The full duty and privilege tables are in oafrm and are not reproduced.
- The required roles to enable the business events profile options didn't come through in the PDF text extraction, so they are left out.
- ⚠ Unverified, in ap-2i-1: the segregation-of-duties advice is field knowledge.

## AP 3 What's New (ap-3-1)
- Fetched live on 2026-12-17 from the Financials What's New readiness pages for 26A, 26B, 26C, 26D and 27A (their toc.js and feature pages), plus Current Opt-In Expirations.
- 22 Payables and Payments features were picked by functional area: ERP Agents › Payables/Payments Agent, Payables Invoice Processing, Payment Processing, Touchless Payables, Virtual Card, and Collaboration Messaging features that touch invoices.
- Lease, Expenses, Receivables and Federal features were left out. They belong to other modules.
- 27A features are tagged Upcoming.
- The Payables Agent 26B enablement wording is summarised. Oracle's page says it's enabled by default and also describes a service request step, so readers are pointed to the page.

## AP Q&A bank (191 questions)
- academy/site/content/ap/qa.js holds 191 standalone questions, separate from the section quizzes. They're tagged support, interview and easy-to-miss.
- Each question is written from a fact already cited in its topic, and it cites the same 26D source (or What's New page).
- Questions were paraphrased, and answer positions were shuffled with a fixed seed.

## AP self-check: 20 random cited facts (seed 27)
I picked 20 cited sentences at random from rendered AP topics. Each was checked against the 26D source text in academy/sources/txt. All 20 are supported by the cited page. The results:

| # | Topic | Cited page | Result |
|---|---|---|---|
| 1 | ap-1c-13 | deferred-expenses.html | Supported |
| 2 | ap-2a-1 | default-distributions.html | Supported |
| 3 | ap-2d-4 | setting-up-tolerance-validation-for-po-quantity.html | Supported |
| 4 | ap-1i-3 | oracle-fusion-payables-predefined-reports.html | Supported |
| 5 | ap-1i-1 | oracle-fusion-payables-predefined-reports.html | Supported |
| 6 | ap-1d-1 | how-invoices-are-validated.html | Supported |
| 7 | ap-2d-2 | payment-terms-and-reference-data-sharing.html | Supported |
| 8 | ap-2g-6 | enable-encryption-of-sensitive-payment-information.html | Supported |
| 9 | ap-1a-4 | payables-security.html | Supported |
| 10 | ap-1c-9 | invoice-corrections.html | Supported |
| 11 | ap-1e-3 | exclude-approval-for-invoices-imported-from-a-specific-source.html | Supported |
| 12 | ap-2h-1 | guidelines-for-common-options-for-payables-and-procurement.html | Supported |
| 13 | ap-1c-17 | overview-of-payables-agent.html | Supported |
| 14 | ap-1e-1 | considerations-for-approval-actions.html | Supported |
| 15 | ap-2d-3 | distribution-sets.html | Supported |
| 16 | ap-1f-2 | how-you-can-apply-credits-up-to-zero-amount-payments.html | Supported |
| 17 | ap-1d-4 | how-can-i-fix-the-accounting-hold-error.html | Supported |
| 18 | ap-1g-2 | how-cross-currency-payments-are-accounted.html | Supported |
| 19 | ap-1f-3 | payment-actions-types-and-statuses.html | Supported |
| 20 | ap-2b-2 | document-sequencing-in-payables.html | Supported |

Notes:
- #16: the source phrases the condition as "the sum of the selected installments is negative after grouping". The topic's "credits exceed the invoices" matches that.
- #11: the source also says auto approval doesn't work for invoices created by REST API.

## Cash Management 1A/1B (banks, branches, accounts)

Sources: Using Receivables Credit to Cash (faofc) and Implementing Receivables Credit to Cash (fairp), both 26D, plus the Cash Manager job role in the Security Reference.

| Claim | Source | Status |
|---|---|---|
| Dashboard infotiles: Cash Balance, Unreconciled, At Risk, 5 Day Forecast, Missing Statements | faofc: Overview of the Cash Management Dashboard | Supported |
| Bank → branch → account model; access by BU, function and user; Payroll accounts identified by legal entity | faofc: How Bank, Branch, and Account Components Work Together | Supported |
| One GL cash account per bank account; BU access limited to BUs on the owning legal entity's ledger; secure by users and roles defaults to No; CE_MANAGE_BANK_ACCOUNT_SECURITY_PRIV | fairp: Considerations When You Create Accounts | Supported |
| Zengin upload: file type, ZenginResults.txt, only sequence code 1 branch rows processed, no automatic end dating | faofc: Bulk Maintenance of Banks and Bank Branches in Japan | Supported |
| Address upload through Import Management, 50,000-record limit | faofc: How You Upload Addresses for Existing Banks and Bank Branches | Supported |
| Errors cm-bu-not-available, cm-bank-account-not-visible, cm-import-too-many-records | Same pages as above | Supported |

Glossary: "Bank statement" added (faofc: Automatic Reconciliation). Receipts are deferred to the Receivables module (approved scope).

## Cash Management 1C (bank statements, external transactions)

| Claim | Source | Status |
|---|---|---|
| Formats, extensions, retrieve/load/import phases, prerequisites, SFTP_GET/HTTPS GET, Load and Import Bank Statement parameters, Statement ID and intraday rules | faofc: How You Process Electronic Bank Statements | Supported |
| Load Error / Import Error / Import Warning, Retry behaviour, troubleshooting Q&A (duplicates, code maps, balance codes) | faofc: Overview of Bank Statement Processing and Troubleshooting | Supported |
| Spreadsheet statement import rules, balance codes CLAV/CLBD/OPAV/OPBD, CE_TRX_TYPE values, whole-import failure after load | faofc: How Bank Statements Import Data is Processed | Supported |
| External transaction sources, difference accounts by matching type, conversion rate type, opt-in Assign User Exchange Rate | faofc: Overview of External Cash Transactions | Supported |
| External transactions import and Correct Import Errors | faofc: How External Transactions Import Data is Processed | Supported |
| 8 errors (cm-stmt-duplicate … cm-ext-trx-import-errors) | Same pages | Supported |

## Cash Management 1D (reconciliation, receipts/payments bridge)

| Claim | Source | Status |
|---|---|---|
| Autoreconciliation prerequisites, parameters, Mark Reviewed | faofc: Automatic Reconciliation | Supported |
| Manual reconciliation: clears first, all matching types, 10,000 limit, reversal vs adjustment example | faofc: How You Manually Reconcile a Bank Statement | Supported |
| Exception types and order Ambiguous → Date → Amount | faofc: Overview of Reconciliation Exceptions | Supported |
| Mass reconciliation steps, 180-day default, tolerance applied; source codes BS/AP/AR/PR/XT/ORA_GL | faofc: How Mass Reconciliation…; How Bank Statement Reconciliation Data is Imported | Supported |
| Rejected payments opt-in, 6-month look-back | fappp: Overview of Reconciling Rejected Payments | Supported |
| CE_GL_RECON_ENABLED + opt-in Exclude Reversal Journal Entries | fappp: How can I exclude reversal journal entries… | Supported |
| Standard/factored remittance, factoring entries, Conversion Rate Type not User | faofc: Considerations for Remitting Receipts | Supported |
| Clear Receipts Automatically, clearance method Automatic | faofc: Automatic Clearing of Receipts | Supported |
| Direction of the standard remitted-receipt clearing entry | faofc: Automatic Clearing of Receipts says "credits cash, debits remittance"; factoring table shows DR Cash | Closed in Receivables 1H: faofc Receivables Accrual Accounting Entries shows clearing as DR Cash, DR Bank Charges, CR Remittance; cm-1d-5 updated |
| 5 errors (cm-autorecon-nothing … cm-receipts-not-auto-cleared) | Same pages | Supported |

## Cash Management 1E (transfers, ad hoc payments)

| Claim | Source | Status |
|---|---|---|
| Manage Bank Account Transfers fields, statuses, Settle transaction through Payments fields, actionable/nonactionable payment statuses | faofc: How You Transfer Funds Between Bank Accounts | Supported |
| Cancel conditions and steps; external transactions voided | faofc: Cancel Bank Account Transfers | Supported |
| Ad hoc payment fields, statuses, Resolve Document Validation Errors | faofc: How Ad Hoc Payments Are Made | Supported |
| Attachments, parallel approval (BankAcctTransferRequestForAction, Parallel assignment), From-currency transfers controlled release, payment attributes, memo | faofc: Additional Governance for Bank Account Transfers and Ad Hoc Payments | Supported |
| Accounting through Create Accounting; two vs one external transactions; reconcile before accounting; FX by SLA | faofc: When does the accounting for bank transfers / ad hoc payments take place? | Supported |
| 3 errors (cm-transfer-cancel-blocked, cm-transfer-not-accounted, cm-adhoc-validation-error) | Same pages | Supported |

## Cash Management 1F (cash positioning and forecasting)

| Claim | Source | Status |
|---|---|---|
| Cash position dimensions, Essbase/Smart View, balance types, Smart View version | faofc: Cash Positioning | Supported |
| Extraction/Transfer/Deletion programs, page locks, four currencies, conversion rate rules and 1-year look-back, cube dimensions, setup pages | faofc: Overview of Cash Positioning and Forecasting | Supported |
| Cash Position Data Import template tabs, NO_*_VALUE defaults, Correct … Import Errors spreadsheets | faofc: How Cash Position Import Data is Processed | Supported |
| Forecast sources, overdue invoices in current date columns | faofc: Considerations for Cash Forecasting | Supported |
| Four Cash Balances FAQs (cube creation, prior-day closing balance, reporting currency change, missing rates) | faofc FAQ pages (titles as cited) | Supported |
| Predictive Cash Forecasting horizons and integration | faofc: Overview of Predictive Cash Forecasting | Supported |
| 4 errors (cm-cube-missing-accounts … cm-cash-position-import-errors) | Same pages | Supported |

## Cash Management 1G (reports, OTBI)

| Claim | Source | Status |
|---|---|---|
| Predefined report areas, Scheduled Processes steps, Bank Statement Analysis Report | faofc: Oracle Fusion Cash Management Predefined Reports | Supported |
| Bank Statement Report parameters, users, type Analytics Publisher | faofc: Cash Management Bank Statement Report | Supported |
| Cash in Transit exclusions, parameters, type Oracle BI | faofc: Cash in Transit Report | Supported |
| Cash to GL comparison, From/To Accounting Period, unique GL cash account advice | faofc: Cash to General Ledger Reconciliation Report (the overview table lists one Accounting Period; the report page's From/To is used) | Supported |
| Four real-time subject areas, folder structure, Bank Statement Balance Detail attributes | faofc: Cash Management Subject Areas, Folders, and Attributes | Supported |

## Cash Management 2A (rapid implementation, profile options)

| Claim | Source | Status |
|---|---|---|
| Rapid implementation tasks, data needed, XML file, best practices (primary ledger, use, Cash and Cash Clearing account) | fairp: Overview of Cash Management Rapid Implementation | Supported |
| Four profile options, defaults, levels, effects, CE_EMP_UNSPECIFIED_BANK/BRANCH, No only if no reconciled journals | fairp: Cash Management Profile Options | Supported |
| 2 errors (cm-journal-recon-cannot-disable, cm-duplicate-employee-banks) | Same page | Supported |
| A legal-entity upload error was drafted and removed: Oracle gives this only as a best practice, not an error | — | Dropped |

## Cash Management 2B (statement processing setup)

| Claim | Source | Status |
|---|---|---|
| Parse rule fields, syntax, tokens, Oracle examples | fairp: Overview of Parse Rule Sets | Supported |
| Transaction codes, single normalized set, code map groups | fairp: Overview of Bank Statement Transaction Codes | Supported |
| BAI2 configurable code mapping steps, 856→275 / 868→575 | fairp: How You Map Configurable BAI2 Transaction Codes | Supported |
| UCM wildcard transmission configuration steps | fairp: How You Set Up Wildcard Support for Bank Statement Processing Using UCM Protocol | Supported |
| Cash Management payee and bank account fields, usage rules (Enable for use in Cash Management; Bank Account Transfer, Ad Hoc Payment), defaulting rules | fairp: How You Set Up Oracle Fusion Payments for Cash Management | Supported |
| Error cm-bai2-wrong-flow | fairp BAI2 page | Supported |
| Error cm-payment-method-not-for-cm: fix supported; cause is inferred | fairp Payments setup page | Cause tagged ⚠ Unverified — field knowledge |

## Cash Management 2C/2D (reconciliation setup, transaction creation rules)

| Claim | Source | Status |
|---|---|---|
| Transaction type mapping to AP/AR payment methods and Payroll payment types | fairp: Overview of Transaction Type Mapping | Supported |
| Tolerance behaviour manual vs automatic, one-to-one amount tolerance, conservative tolerance example, auto external transaction | fairp: Overview of Tolerance Rules | Supported |
| Matching rule sources, types, grouping, criteria, advanced criteria, mixed-source grouping, zero amount, disabled check boxes | fairp: Reconciliation Matching Rules | Supported |
| Rule set sequencing, opt-in Automatic Reconciliation of Reject Payments with Reversal transaction type | fairp: Overview of Reconciliation Rules Sets | Supported |
| Transaction creation rules: assign to bank account, sequence, reconcile first | fairp: Overview of Bank Statement Transaction Creation Rules | Supported |
| 4 errors (cm-amount-tolerance-ignored … cm-duplicate-external-trx) | Same pages | Supported |

## Cash Management 2E/2F/2G (cash positioning setup, Embedded Banking, security)

| Claim | Source | Status |
|---|---|---|
| Options fields, values, defaults (Last 2 years, USD, Closing booked, 2 days); transaction grouping fields; privilege; lock until deletion | fairp: How You Set Up Cash Positioning and Forecasting | Supported |
| Embedded Banking scope (US and Canada), controlled availability with promotion code via service request, business flows, real-time balances need prior-day statements | facsf: Embedded Banking Services | Supported (the service request itself needs My Oracle Support, so that step is only named, never followed) |
| Features vary by participating bank | facsf: Which embedded banking features are offered by the participating banks? | Supported. Bank names from the table are deliberately not reproduced |
| Cash Manager description, duty roles and descriptions, inherited SLA roles | oafrm: Cash Manager (Job Role) | Supported |
| Bank account security defaults and privilege, legal entity data access | fairp: Considerations When You Create Accounts | Supported |
| 2 errors (cm-transaction-grouping-access, cm-embedded-banking-unavailable) | Same pages | Supported |

## Cash Management 3 (What's New 26A–27A)

Fetched live from the Financials What's New readiness pages (public, no login).

| Feature | Release page | Status |
|---|---|---|
| SEPA payment processing with a participating bank (service request) | 26A f42542 | Supported |
| Parallel approval for transfers/ad hoc payments (nothing to enable, BPM) | 26A f42530 | Supported |
| Cash processing from bank statements and remittance advices (early adoption, service request) | 26B f44411 | Supported |
| Additional governance (from-currency transfers controlled release) | 26B f43608 | Supported |
| Predictive Cash Forecasting traceability | 26B f44369 | Supported |
| Cash Processing Agent receipts / positioning (enabled by default, security) | 26C f50544, f50616 | Supported |
| Cash Processing Agent reconciliation (3-day condition, ORA_AR_CASH_PROCESSING_INSIGHTS_DUTY) | 26D f51246 | Supported |
| Cash Processing Agent positioning: transfer recommendations | 26D f51245 | Supported |
| Cash Processing Agent receipts: application actions | 26D f51477 | Supported |
| Embedded Banking intraday CAMT.052, no autoreconciliation | 26D f51247 | Supported |
| Automated Zengin upload | 26D f51248 | Supported |
| 27A Remittance Batch Approval Assistant, Partner File Processing Status Assistant (marked Upcoming) | 27A f52860, f52561 | Supported |
| Opt-in expirations: none listed for Cash Management | Current Opt-In Expirations page | Supported (checked 2026-12-17) |

Bank names in feature descriptions are kept only where they're part of Oracle's official feature title (in the source label).

## Cash Management Q&A bank

169 standalone questions in `site/content/cm/qa.js` (support 21; the rest are interview and easy-to-miss). Each one cites one of its topic's own sources. None repeats a quiz question; this was checked by script against every CM quiz question.

## Cash Management 20-fact self-check (seeded random sample of cited sentences)

| # | Topic | Claim (short) | Source page | Result |
|---|---|---|---|---|
| 1 | cm-1e-1 | Transfer creates an outflow (From) and an inflow (To) | When does the accounting for bank transfers take place? | Supported |
| 2 | cm-1c-2 | Transaction Code from Manage Bank Statement Transaction Codes | How Bank Statements Import Data is Processed | Supported |
| 3 | cm-1g-2 | One fact folder, dimension folders, common folders such as Time | Cash Management Subject Areas, Folders, and Attributes | Supported |
| 4 | cm-1d-3 | Exception definition | Overview of Reconciliation Exceptions | Supported |
| 5 | cm-2d-1 | Reconcile before transaction creation | Overview of Bank Statement Transaction Creation Rules | Supported |
| 6 | cm-1c-1 | Several prior-day statements per range; one intraday per day | How You Process Electronic Bank Statements | Supported |
| 7 | cm-1f-4 | Mid-term 12–26 weeks forecasting by legal entity | Overview of Predictive Cash Forecasting | Supported |
| 8 | cm-2b-3 | Payments setup must also be reviewed and edited | How You Set Up Oracle Fusion Payments for Cash Management | Supported |
| 9 | cm-1c-4 | Import External Transactions runs automatically after load | How External Transactions Import Data is Processed | Supported |
| 10 | cm-1a-1 | Cash Manager job role | Cash Manager (Job Role) | Supported |
| 11 | cm-3-1 | From-currency transfers controlled release; rest no setup | 26B f43608 | Supported |
| 12 | cm-2g-1 | Cash Manager inherits SLA Manager and SLA Reporting | Cash Manager (Job Role) | Supported |
| 13 | cm-2b-2 | 856→275 CREDIT, 868→575 DEBIT | How You Map Configurable BAI2 Transaction Codes | Supported |
| 14 | cm-1b-1 | Account creation steps | How Bank, Branch, and Account Components Work Together | Supported |
| 15 | cm-2c-2 | Reference-ID rules first, others last | Overview of Reconciliation Rules Sets | Supported |
| 16 | cm-1d-4 | Open output, filter and sort, add groups | How Mass Reconciliation… | Supported |
| 17 | cm-1c-3 | Opt-in Assign User Exchange Rate for Cash External Transactions | Overview of External Cash Transactions | Supported |
| 18 | cm-1e-2 | Resolve Document Validation Errors page | How Ad Hoc Payments Are Made | Supported |
| 19 | cm-2c-1 | Amount tolerance one-to-one only | Overview of Tolerance Rules | Supported |
| 20 | cm-2a-1 | Legal entity must be associated with a primary ledger | Overview of Cash Management Rapid Implementation | Supported |

Result: 20/20 supported.

Module totals: 35 topics, 33 errors (below the 40 target; the approved scope allows this, because only fixes that Oracle's pages support are included), 71 quiz questions, 169 Q&A.

# Receivables module

Map approved 2026-12-17 (docs/AR_TOPIC_MAP.md). Excluded by agreement: Collections, Revenue Management (ASC 606), Channel Revenue Management, Multifund accounting.

## Receivables 1A (foundations)

| Claim | Source | Status |
|---|---|---|
| Four work areas and their tasks | fairp: Overview of Oracle Receivables | Supported |
| Seven setups in order; remit-to required; AutoInvoice rejects with no remit-to | fairp: Simple Configuration to Operate Receivables | Supported |
| Reference data objects and sharing; BU-specific only for customer sites and account relationships; translated lookups | fairp: Reference Data Sets in Receivables | Supported |
| Transaction legal entity hierarchy; editable in Miscellaneous | faofc: What legal entity is assigned to a transaction? | Supported |
| Receipt legal entity from bank account; refunds; cross-LE applications in the same BU as intercompany | fairp: What legal entity is assigned to a receipt? | Supported |
| Event entities, classes, types | fairp: Receivables Accounting Event Model | Supported |
| AutoAccounting defaults accepted by Create Receivables Accounting; journal categories; control account type Customer | fairp: Predefined Receivables Data in Subledger Accounting | Supported |
| Invoice, receipt, unidentified receipt and credit memo entries; No Remittance / Directly assumption | faofc: Receivables Accrual Accounting Entries | Supported |
| Error ar-no-remit-to | fairp seven setups page | Supported |
| Glossary: Reference data set, AutoAccounting | fairp pages above | Supported |

## Receivables 1B (customers)

| Claim | Source | Status |
|---|---|---|
| Party, customer, account, site, contact definitions | fairp: Customer and Party Structure | Supported |
| Billing needs account + bill-to site; manual accounts get DEFAULT, imported get no profile | fairp: Does a new customer belong to a customer account? | Supported |
| Business purposes, update sharing, inactive sites, reference accounts, end-dating purposes | fairp: Guidelines for Customer Addresses | Supported |
| Payment details, receipt method date ranges, primary bank account per currency | fairp: Customer Account Information | Supported |
| Profile class assignment and effective dating | fairp: How You Use Customer Profile Classes | Supported |
| Three save options and Propagate Customer Profile Class Update | fairp: How You Update and Version Profile Classes | Supported |
| Default search orders (Match Receipts By, AutoMatch, AutoCash, grouping rule, terms, tax printing) | fairp: When are profile class defaults used? | Supported |
| Credit check fields and expiry derivation (+5 default) | fairp: How You Set Up a Customer Profile for Credit Checks | Supported |
| One-way/reciprocal relationships; Allow payment of unrelated transactions | fairp: Customer Account Relationships | Supported |
| Pay Any / Pay Below; predefined hierarchies; deactivation | fairp: Customer Hierarchies and Paying Relationships; What happens if a customer hierarchy type is deactivated? | Supported |
| Customer Import vs spreadsheet upload, ! to clear, 50,000 records per tab | fairp: How You Import Customer Data; Guidelines for Uploading Customer Data Using a Simplified Spreadsheet | Supported |
| Uniqueness validations | fairp: Examples of Validations in Customer Spreadsheet Upload Data | Supported |
| Upload .zip only; error correction routes | fairp: Why can't I upload the customer spreadsheet?; Why are there errors in the customer upload batch? | Supported |
| Merge Record and Data Quality duplicate control | fairp: How You Merge Customers; What happens if I enter customer information that already exists? | Supported |
| Customer Listing Report tabs and parameters | fairp: Customer Listing Report | Supported |
| Errors ar-upload-file-type, ar-upload-duplicate, ar-import-no-profile, ar-hierarchy-deactivated | pages above | Supported |
| Example customer group in Pay Below example is generic (Oracle's example uses a fictitious corporation; name not reused) | — | Paraphrased |
| Skipped: legacy credit card token import (vendor-specific steps; covered later in 2G payment data security if needed) | fairp: Import Legacy Customer Credit Card Data | Deferred |

## Receivables 1C (transactions)

| Claim | Source | Status |
|---|---|---|
| Completion creates payment schedules; completion requirements by class; Incomplete keeps receipt method | faofc: Requirements for Completing a Receivables Transaction | Supported |
| Line types, unit price defaults, Amount Includes Tax | faofc: Guidelines for Entering Invoice Lines | Supported |
| Distributions interim; posted changes create adjustments; run Revenue Recognition first for rules | faofc: Invoice Distributions | Supported |
| No Sales Credit default and reference accounts | faofc: Create a Salesperson | Supported |
| Automatic third-party tax registration assignment: timing, LE option, no match case | faofc: Automatic Assignment of Third-Party Tax Registration Number During Transaction Creation | Supported |
| Conversion types, inverse rate, rate change rules for receipts vs completed invoices | faofc: How Foreign Currency Transactions Are Processed | Supported |
| Installment updates, AR: Update Due Date, deletion limits, balance forward and bill plan limits | faofc: Guidelines for Updating Installments on Transactions; How do I create and update installments?; Why can't I update an installment on the transaction? | Supported |
| Structured payment reference: 256 chars, permanent after print, QR template, One per Invoice, CM matching | faofc: Structured Payment References on Transactions and Receipts | Supported |
| Completion control types, levels, combination table, exclusions, privileges, self-approval profile, rules template | faofc: Control of Transaction Completion Overview / Setup; External Control of Transaction Completion | Supported |
| Print parameters, attachments storage and printing lookups, Portal Upload and AR_INV_DELIVERY_METHOD | faofc: Print Receivables Transactions; How You Store Printed Transactions as Attachments; How To Print Transaction Attachments; Portal Upload and Custom Delivery Methods | Supported |
| Email delivery settings, contact rules, file name | fairp: How Transaction and Statement Delivery Using Email Works | Supported |
| Email FAQ (adds Dunning exclusion; the main page says Collections only — both shown) | fairp: Why can't I print transactions or statements using email delivery? | Supported, minor Oracle inconsistency noted in topic |
| B2B XML setup, XML Invoicing eligibility, failure stages, account-level only | fairp: B2B XML Invoicing in Receivables; XML Transactions in Receivables; Why can't I configure B2B XML on the profile class? | Supported |
| UBL 2.1 opt-in, CMK methods B2B Adapter and Email, third-party for signatures; Generate and Transfer XML Transactions flow | fairp: UBL 2.1 XML Transaction Delivery for Receivables; Set Up UBL 2.1 XML Transaction Delivery | Supported |
| Report descriptions and folders | faofc: Overview of the Transaction Register / Transaction Details Report / Invoices Posted to Suspense Report; Document Number Audit Report; Billing History Report | Supported |
| Errors ar-cant-complete, ar-fx-rate-completed, ar-installment-locked, ar-email-not-sent, ar-xml-no-partner | pages above | Supported |
| Not covered in depth: OAGIS 10.1 Collaboration Messaging setup steps and France UBL specifics (fairp 3) | — | Deferred; pointer only |

## Receivables 1D (AutoInvoice)

| Claim | Source | Status |
|---|---|---|
| Sources of imported data, FBDI, interface tables | faofc: AutoInvoice Import and External Data; How AutoInvoice Processes Data During Import | Supported |
| Three phases; required AutoAccounting and Item Validation Organization; Receipt Handling for Credits; freight and late charge rules | faofc: How AutoInvoice Processes Data During Import | Supported |
| Standard validations; Imported sources only; credit memos against paid invoices | faofc: AutoInvoice Validations on Imported Data | Supported |
| Data checklist; grouping rule hierarchy; random line order without rule; AutoInvoice system options and profile options | fairp: AutoInvoice Data Preparation | Supported |
| Execution report; workbook columns; Save and Run AutoInvoice | faofc: AutoInvoice Execution Report; How You Correct AutoInvoice Errors | Supported |
| Exceptions vs unprocessed lines; Update AutoInvoice Interface Lines privilege | faofc: What's the difference between AutoInvoice exceptions and unprocessed lines? | Supported |
| Invalid tax rate code rejects whole invoice | faofc: Why did AutoInvoice reject the invoice? | Supported |
| Invalid Line: Reject Invoice vs Create Invoice | fairp: Why did AutoInvoice reject transactions? | Supported |
| Duplicate numbers after grouping | fairp: Why did AutoInvoice create transactions with duplicate transaction numbers? | Supported |
| Credit memo selected before invoice stays unprocessed | faofc: Why did AutoInvoice process fewer lines than were selected? | Supported |
| Purge rules | faofc: When does AutoInvoice purge processed data? | Supported |
| Credit memo import types, Open Receivable match, LIFO/PRORATE/UNIT, accounting date rule | faofc: AutoInvoice Import and Credit Memos | Supported |
| Distributions: segments vs IDs, dynamic insertion, salesperson sales credits | faofc: AutoInvoice Import and Transaction Distributions | Supported |
| Transaction flexfields | faofc: AutoInvoice and Transaction Flexfields | Supported |
| Accounting date derivation | faofc: Accounting Date Derivation During AutoInvoice Import | Supported |
| Grouping attributes, SALES_ORDER_DATE with OM-RMCS, undefined class, line ordering | fairp: AutoInvoice Grouping Rule Attributes; Example of an AutoInvoice Grouping Rule; What happens if AutoInvoice processes a transaction class that's not defined for a grouping rule?; AutoInvoice Line Ordering Rule Transaction Attributes; When does a grouping rule need a line ordering rule? | Supported |
| Errors ar-ai-tax-code, ar-ai-dup-number, ar-ai-cm-paid, ar-ai-cm-open-rec, ar-ai-header-freight, ar-ai-closed-period | pages above | Supported |

## Receivables 1E (adjustments and credit memos)

| Claim | Source | Status |
|---|---|---|
| Adjustment types, activity, overapplication, approval limits, three profile options | faofc: How Adjustments to Transactions Are Calculated | Supported |
| Create Automatic Billing Adjustments, preview, pending vs approved | faofc: Automatic Adjustments to Receivables Transactions | Supported |
| Adjustment actions and statuses; reversal by opposite sign; approval blocks | faofc: How You Manage Adjustments to Receivables Transactions | Supported |
| Partial credit proration; tax credit options; paid invoice route; credit and rebill steps; unapply standard credit memo | faofc: How can I credit only part...; How can I credit tax amounts?; How can I credit a transaction that was already paid?; How do I credit and rebill a transaction?; Can I unapply a standard credit memo? | Supported |
| Sales credits on credit memo lines and AutoAccounting rerun | faofc: How You Update Sales Credits on Credit Memo Lines | Supported |
| Approval limit document types; per user/type/currency | fairp: Approval Limits Document Types; How can I manage the users that have approval limits? | Supported |
| AMX approval, approval groups, manual review tasks and privileges, notifications | faofc: What's the credit memo request approval process?; Manual Credit Memo Request Workflow Notifications; fairp: How You Define Approval Groups for the Credit Memo Workflow; Configure Manual Review of Credit Memo Requests | Supported |
| Unapply receipts during approval: steps and setup | faofc: Unapply Receipts During Credit Memo Request Approval | Supported |
| Manual entry on failure; accounting date of workflow credit memo | faofc: When do I enter a credit memo manually?; What accounting date is assigned to the credit memo? | Supported |
| Distribution defaults; revenue reversal rules; split term methods; worked examples (In Advance, In Arrears, installments) | faofc: How Credit Memo Distributions Are Calculated; Revenue Reversal Rules on Credit Memos; Split Term Methods on Credit Memos; Credit Memo Accounting Against the In Advance / In Arrears Invoicing Rule; Examples of Accounting for Credit Memos with Installments | Supported (summarised, Oracle tables not copied) |
| Errors ar-adj-cant-approve, ar-adj-reject-research, ar-cm-creation-failed, ar-cm-approval-failed, ar-cm-unapply-negative | pages above | Supported |

## Receivables 1F (receipts)

| Claim | Source | Status |
|---|---|---|
| Receipt class vs method; creation methods | fairp: What's the relationship between the receipt class and receipt methods?; What creation method should a receipt class have? | Supported |
| Remittance and clearance methods | fairp: Remittance Methods and Clearance Methods | Supported |
| Primary bank per currency; risk elimination days; cash budget funding accounts | fairp: Remittance Bank Accounts on Receipt Methods | Supported |
| Automatic receipt method options; grouping by payment instrument | fairp: Guidelines for Defining Automatic Receipt Methods | Supported |
| Fund transfer error handling actions | fairp: Fund Transfer Error Handling on Automatic Receipts | Supported |
| Application guidelines, profile option, unidentified receipts, on-account credit memo limits | faofc: Guidelines for Applying Receipts and On-Account Credit Memos | Supported |
| Match Receipts By order, AutoApply, Exact Match Only, receipts without reference | faofc: How Recommendations for Receipt Application Are Calculated | Supported |
| AutoMatch scoring, weights, amount weight exceptions, string handling | fairp: How AutoMatch Recommendations Are Calculated; AutoMatch Combined Weighted Thresholds; AutoMatch Amount Weight Exceptions; How AutoMatch String Handling Works | Supported |
| Exception rules, when used, exception trends, reapply rules | fairp: Application Exception Rule Conditions and Actions; When do I use an application exception rule set?; faofc: What are exception trends?; How can I reapply a receipt applied in error? | Supported |
| Six AutoCash rules, rule set example, selection, related accounts, partial receipts | fairp: Examples of Using Each AutoCash Rule; Example of Using an AutoCash Rule Set; How is an AutoCash rule set selected and used?; Why can't the AutoCash rule apply...; How can I use partial receipts? | Supported |
| Application rules, worked numbers, mixed sign | fairp: Rules of the Application Rule Set; Examples of Using Application Rules; Example of Using Application Rules with Transactions with Mixed Sign Balances | Supported |
| Receipt-to-receipt, write-offs, cross-currency settings, formula and example | faofc: Receipt-to-Receipt Applications; Write-offs and Receipts; How Cross-Currency Receipts Are Processed; Examples of Cross-Currency Receipt Applications | Supported |
| Misc receipts, chargebacks, card chargebacks, refunds, card refund corrections, automated receipt handling | faofc: Miscellaneous Receipts; When do I create a chargeback?; What's the difference between a chargeback and a credit card chargeback?; Credit Card Chargebacks; How You Issue Manual Refunds; How Manual Credit Card Refunds Are Processed; How AutoInvoice Processes Credited Amounts | Supported |
| Reverse/unapply/delete; reversal eligibility, categories; debit memo reversal and its accounting; blocks; Reversed Receipts Report | faofc: What's the difference between reversing...; Considerations for Reversing Receipts; Debit Memo Reversals; Why can't I reverse a receipt?; Overview of the Reversed Receipts Report | Supported |
| Glossary: Receipt class, Receipt method, AutoCash rule set, Application exception rule set | pages above | Supported |
| Errors ar-rcpt-cant-reverse, ar-rcpt-no-dmr, ar-rcpt-cant-unapply, ar-rcpt-unidentified, ar-refund-blocked, ar-partial-autocash | pages above | Supported |
| Not used: "What happens if I apply a credit card refund to a receipt in a different currency?" read but only background | faofc | n/a |

## Receivables 1G (lockbox)

| Claim | Source | Status |
|---|---|---|
| Import, validate, post steps; interim review; Manage Lockbox Transmission corrections | faofc: Lockbox Standard Receipt Import Process; Process Receipts Through Lockbox Execution Report | Supported |
| Process parameters (Complete Batches Only, invalid reference as unapplied, etc.) | faofc: Process Receipts Through Lockbox Execution Report | Supported |
| One BU per run; one bank origination number | faofc: Can I process receipts from multiple business units in one lockbox transmission? | Supported |
| Paying other customers; duplicate transaction numbers; overapplication profile option | faofc: Can one customer pay...; Why are there duplicate transactions in a lockbox?; Can lockbox overapply a receipt? | Supported |
| Cross-currency rules and rounding discrepancy | faofc: Lockbox and Cross Currency Receipts | Supported |
| Transmission formats; validation levels; overflow records | fairp: Lockbox Transmission Formats; How Lockbox File Transmissions Are Validated; What's an overflow record? | Supported |
| Match Receipts By document types and rule locations | fairp: Receipt Application Using the Match Receipts By Rule | Supported |
| Underpaid receipt processing setup and scope | fairp: Lockbox Underpaid Receipt Processing | Supported |
| Receipt source, batch size, accounting date source, Format Amount, invalid transaction numbers | fairp FAQs (five pages) | Supported |
| Zengin format summary | fairp: Zengin Format for Japan Lockbox Processing | Supported |
| Errors ar-lbx-xcur-reject, ar-lbx-no-source, ar-lbx-validation-fail, ar-lbx-unapplied-multi | pages above | Supported |
| Oracle's sample data file name (contains a bank abbreviation) deliberately not reproduced | — | Privacy rule |

## Receivables 1H

Automatic receipts, remittance and clearing, card authorization and settlement, ISO 20022 direct debit (ar-1h-1 to 1h-4, quiz-1H with 20 questions, 8 errors). Channel Revenue Management pages (faofc 184–190) were skipped because that area is out of scope.

| Claim | Source | Status |
|---|---|---|
| Six automatic receipt steps; lead days; larger of two minimum receipt amounts; card authorization at approval | faofc: How Automatic Receipts Are Processed | Supported |
| Discounts, date ranges, remittance bank update conditions, document categories, Require billing location for receipts, paying customer, Receipt Confirmation Threshold Amount, per-commit options | faofc: Guidelines for Automatic Receipt Processing | Supported |
| Approval statuses, deleting batches, Number of Receipts Rule, Receipt Maturity Date Rule | faofc: How You Approve Automatic Receipts | Supported |
| Confirmation updates and closing invoices; no unconfirm | faofc: How You Confirm Automatic Receipts; Can I unconfirm an automatic receipt? | Supported |
| CKAJST_REASON lookups, reversal category mappings, pain.002.001.03 and CAMT-053, unmapped receipts set to Confirmed, reconciled receipts not reversed, Reversal Status Report | faofc: ISO Rejection Code Mapping to Reversal Categories; How Automatic Receipts Are Reversed | Supported |
| Standard vs factored remittance, factoring entries, one batch per bank account, Conversion Rate Type not User | faofc: Considerations for Remitting Receipts | Supported |
| Remittance and clearing entries (Confirmation, Remittance, Cash, Bank Charges, Factor, Short-Term Debt) | faofc: Receivables Accrual Accounting Entries (Remittances) | Supported |
| Wording conflict: the clearing page says clearing credits cash; both journal tables debit Cash. The course follows the tables and notes the conflict | faofc: Automatic Clearing of Receipts vs Receivables Accrual Accounting Entries | Oracle inconsistency, noted in topic |
| Corrective actions for funds transfer errors | faofc: Corrective Actions to Funds Transfer Errors | Supported |
| Report locations (Receivables Balances, BI Publisher); Bank Risk Report scope | faofc report overview pages | Supported |
| Remittance FAQs (can't add, can't change bank, override settings) | faofc: three FAQ pages | Supported |
| Authorization steps; settlement parts 1–3; grouping rules; Presenter's and Submitter's IDs merge rule; BU for tokenization | faofc: card authorization and settlement pages | Supported |
| Tokenized card receipt method settings | faofc: How You Create Receipts for Credit Card Transactions with Tokens | Supported |
| ISO direct debit rules; prenotification 5 days, CORE 5/2 days, B2B 1 day; payment status codes; mixed grouping only | faofc: What's ISO direct debit?; ISO 20022 pages | Supported |
| Customer bank account steps; SEPA authorization types, versioning, 35-character creditor ID, 36-month expiry | faofc: Set Up a Customer Bank Account; How You Create and Edit a SEPA Debit Authorization | Supported |
| Vision Group amounts and dates in examples | — | Illustrative |

## Receivables 1I

Billing: recurring billing, consolidated billing, balance forward billing, late charges, statements (ar-1i-1 to 1i-5, quiz-1I with 20 questions, 5 errors, glossary terms Balance forward bill and Statement cycle).

| Claim | Source | Status |
|---|---|---|
| Bill plan contents, generate process, RA_INTERFACE_LINES_ALL, grouping per customer/plan/period | faofc: Overview of Recurring Billing; How Recurring Bill Plans Generate Invoices | Supported |
| System options, ORA_RecurringBilling source settings, Invoice type settings | faofc: How You Implement Recurring Billing | Supported |
| Four bill plan dates and partial-period example | faofc: How You Use the Dates on a Recurring Bill Plan | Supported (example adapted to Vision India) |
| Update rules, price-change rule, inactivation catch-up | faofc: Guidelines for Updating Recurring Bill Plans; What happens if I inactivate a bill plan? | Supported |
| No revenue deferral on bill plans; foreign-currency rate date | faofc FAQs | Supported |
| Consolidated billing workbook, time and fulfillment terms, exclusions | faofc: Overview of Consolidated Billing; Time-Based and Fulfillment-Based Consolidated Billing Terms | Supported |
| Customer enablement methods and draft review caution | faofc: Enable Customer Accounts for Consolidated Billing | Supported |
| ORA_Consolidated Invoice source, grouping and line ordering rules | faofc: Preparation for Processing Consolidated Invoices | Supported |
| Four-step sequence, In Advance rule, master process, cycle-date timing, no prepayment or card settlement | faofc: Consolidated Invoice Processing Sequence | Supported |
| Draft review and ad hoc invoices | faofc: Manage Draft and Ad Hoc Consolidated Billing | Supported |
| The overview page refers to a My Oracle Support document for RMCS accounting; not used (login required) | — | Skipped per source rule |
| Balance forward bill contents, cycles, account vs site, numbering | fairp: Overview of Balance Forward Billing; Balance Forward Billing on Customer Accounts and Sites | Supported |
| Setup steps and Override terms | fairp: Example of Setting Up Balance Forward Billing | Supported (Oracle's sample customer name not reproduced) |
| Selection rules, draft/accept/reject, cycle change, future drafts, email delivery | fairp balance forward pages | Supported |
| Late charge methods, formulas, interest tiers, average daily balance | faofc late charge pages | Supported (tier example amounts from Oracle; ADB numbers are our own) |
| Late charge documents and accounts; per-legal-entity interest invoices | faofc: Guidelines for Presenting Late Charges; Guidelines for Processing Interest Invoice Late Charges by Legal Entity | Supported |
| Profile settings, exemption transaction type, site profile option | faofc: Example of Setting Up a Late Charge Policy | Supported |
| Late charges missing: non-positive balance, no currency charge | faofc: Why didn't late charges appear on transactions? | Supported |
| Statement setup, cycles, skipped dates, statement site, unapplied receipts, cross-site receipts, execution report | fairp and faofc statement pages | Supported |

## Receivables 1J

Prepayments and bills receivable (ar-1j-1 to 1j-3, quiz-1J with 18 questions, 6 errors, glossary terms Bill receivable and Drawee).

| Claim | Source | Status |
|---|---|---|
| Prepayment purpose, ledger currency only, Immediate rule, Prepayment account, accounting reversal on application | fairp: Overview of Prepayments in Receivables | Supported |
| Prepayment activity, transaction type and source settings | fairp: Create Prepayment Receivables Activities / Transaction Types / Transaction Sources | Supported |
| Manual creation (one line) and application rules | fairp: Create and Apply Manual Prepayments; Manually Create / Apply pages | Supported |
| Imported creation (created Complete) and application, DFF matching, different transaction type | fairp: Create and Apply Imported Prepayments; Create Imported Prepayment Invoices; Apply Imported Prepayment Invoices | Supported |
| Prepayment credit memo rules | fairp: How can I use prepayment credit memos? | Supported |
| Bill receivable and drawee definitions; eligibility; batching, numbering, dates, grouping rules | faofc bills receivable creation pages and FAQs | Supported |
| Completion, acceptance, designated amount, incomplete conditions | faofc: Requirements for Completing a Bill Receivable; Record Drawee Acceptance; FAQs | Supported |
| Remittance types, batch selection, receipt creation and clearing, Close Matured Bills Receivable | faofc remittance pages | Supported |
| Statuses, risk, unpaid entries, recall, cancel, hold and protest | faofc: Bills Receivable Statuses; Bills Receivable Risk; Unpaid Bills Receivable; Recall; FAQs | Supported |
| Journal entries for completion, remittance, factoring, risk elimination | faofc: Examples of Accounting Entries for Bills Receivable Activities | Supported |
| Report locations | faofc report overview pages | Supported |
| Vision Group amounts and dates | — | Illustrative |

## Receivables 1K

Revenue in Receivables (ar-1k-1 to 1k-2, quiz-1K with 14 questions, 4 errors). Oracle Revenue Management (ASC 606 contract accounting) stays out of scope. The event-based revenue management built into Receivables is covered here.

| Claim | Source | Status |
|---|---|---|
| Rule types and how each calculates revenue | faofc: How Revenue Scheduling Rules Are Used | Supported (example re-based to USD 1,200; Oracle's uses 900) |
| Recognize Revenue outputs, closed-period handling, execution report sections | faofc: How You Recognize Revenue on Transactions | Supported |
| Deferred rules: single unearned distribution, In Advance only | faofc: Examples of Deferred and Non-Deferred Revenue Scheduling Rules | Supported |
| Require salesperson, Sales Credit Percent Limit, lookups, Standard Line restriction | faofc: Implementation Settings for Revenue Recognition | Supported |
| Scheduled vs unscheduled; accounting date change; sales credit rules | faofc FAQs; How You Transfer Sales Credits; Sales Credits and AutoAccounting | Supported |
| Revenue policy thresholds and 180-day example | fairp: Guidelines for Defining Revenue Policies | Supported |
| Event-based process; manual adjustment stops monitoring | fairp: How Event-Based Revenue Management Works | Supported |
| Contingencies and removal events | fairp: Revenue Contingencies; Revenue Contingency Removal Events | Supported |
| Payment-based rules, In Arrears lookup, receipts without effect | fairp: Payment-Based Revenue Contingencies | Supported |
| Assignment rule parameters; when rules aren't needed | fairp: Revenue Contingency Assignment Rules; FAQ | Supported |
| Multiple contingencies; weighted average receipt allocation (350 example) | faofc: How Multiple Contingencies Are Processed; Examples of Revenue Recognition after Receipt Application | Supported |
| Credit memo and receipt reversal effects | faofc: Modifications to Invoices with Deferred Revenue; Examples of Accounting for Credit Memos Against Invoices with Revenue Contingencies | Supported. The credit memo example's fourth entry credits Accounts Receivable where Earned Revenue would be expected; that entry isn't reproduced |

## Receivables 1L

Credit Management (ar-1l-1 to 1l-2, quiz-1L with 14 questions, 5 errors, glossary terms Credit case folder and Scoring model).

| Claim | Source | Status |
|---|---|---|
| Credit review triggers, work area, tools | faofc: Overview of Credit Management | Supported |
| Case folder contents, review types, template selection, one folder per failed request | faofc: Components of a Credit Case Folder | Supported |
| Party hierarchy limits and profile option | faofc: How the Credit Limit is Derived in a Party Hierarchy | Supported (example re-based; Oracle's uses other amounts) |
| Data point updating, save vs approve rule, recommendations and hierarchy limit rules | faofc guideline pages | Supported |
| Approval flow and statuses; close/withdraw/reject | faofc: Credit Case Folder Approvals; FAQs | Supported |
| Periodic review eligibility and report | faofc: How You Run Periodic Credit Reviews | Supported |
| Available credit formula | faofc: When does a customer exceed the credit limit? | Supported |
| Credit profile fields including tolerance and credit hold effects | fairp: Components of the Credit Profile | Supported |
| Roles: ORA_AR_CREDIT_MANAGER_JOB, analyst role derived from it | fairp: Credit Analysts and Credit Managers | Supported |
| Scoring model creation rules and score calculation (52.5 example) | fairp: Create a Scoring Model; How You Define a Scoring Model Calculation | Supported |
| Templates, default template, summary data refresh, third-party import, currency fallback, FAQs | fairp pages | Supported |
| Summary table names differ between Oracle pages (AR_TRX_BALANCES_SUMMARY vs AR_TRX_BAL_SUMMARY); the course names the process only | faofc FAQ vs fairp summary page | Oracle inconsistency, avoided |

## Receivables 1M

Reconciliation, period close and reporting (ar-1m-1 to 1m-4, quiz-1M with 14 questions, 7 errors).

| Claim | Source | Status |
|---|---|---|
| Scope (accrual, primary ledgers), reconciled classes, BU vs ledger rule | faofc: How are accounts reconciled to general ledger?; Guidelines for Receivables to General Ledger Reconciliation | Supported |
| Financial category requirement, purge and zero-amount profile options, segment security and FND grants | faofc: Guidelines for Receivables to General Ledger Reconciliation | Supported |
| Extract parameters; miscellaneous receipts excluded | faofc: Extract Reconciliation Data from Receivables to General Ledger | Supported |
| Causes of differences; receipts at risk and open credits settings for aging comparison | faofc: Guidelines for Using the Receivables to General Ledger Reconciliation Report | Supported |
| Closed vs Close Pending; no reopen after GL close; close exceptions | faofc period FAQs | Supported |
| Sweep period statuses and output report; Potential Reconciling Items usage | faofc: Sweep Subledger Transactions to Another Period; Potential Reconciling Items Report | Supported |
| Revaluation and projected gains report parameters and manual-journal-and-reverse practice | faofc revaluation and projected gains pages | Supported |
| Bad debt Collectible percent; account status parameters; receipts at risk; last transaction rule; account vs transaction activity | faofc customer account balances pages and FAQs | Supported |
| Predefined report groups; 14 subject areas; summary synchronization processes | faofc: Oracle Receivables Predefined Reports; Receivables Subject Areas, Folders, and Attributes; Processes for Synchronizing Receivables Transaction Data | Supported |

Notes:
- Oracle inconsistency: the Open Items Revaluation page says Open Revalued Amount is the higher of the before and after values but then says it serves the lower market value; the Customer Balance Revaluation page says lower. The course doesn't state either rule for Open Items Revaluation.
- Out of scope and skipped: Receivables Aging by General Ledger Account and Multifund Accounting Report; table-level pages (How Transaction/Payment Activities are Stored) are technical.
- Bad debt example amounts are illustrative arithmetic from the documented rule.

## Receivables 2A

System options, activities and document sequencing (ar-2a-1 to 2a-2, quiz-2A with 14 questions, 4 errors, glossary term Receivables activity).

| Claim | Source | Status |
|---|---|---|
| Salesperson, header rounding (irreversible), printed transactions, discount options | fairp: Guidelines for Receivables System Option Settings | Supported |
| Header rounding example (7.93 vs 7.92) | fairp: Example of Header Level Rounding | Supported (Oracle's figures, sample company name not reproduced) |
| Log levels, tuning segments, memory, posting cycle, deletion, AutoApply days, exception activities, bill-to for receipts, gain/loss vs rounding accounts | fairp system option FAQs and pages | Supported |
| Activity types and one-active rules; GL Account Source; Tax Rate Code Source | fairp: Receivables Activity Types; GL Account Source; Tax Rate Code Source | Supported |
| Sequencing setup, number timing, chronological order, AutoInvoice Reject/Adjust, no sharing across ledgers | fairp sequencing pages | Supported |

Notes: tuning segment guidance refers to database indexes; the course mentions the field only, as technical detail is out of scope.

## Receivables 2B

Transaction types, sources and numbering, memo lines and remit-to addresses (ar-2b-1 to 2b-3, quiz-2B with 14 questions, 5 errors, glossary terms Transaction type, Transaction source, Memo line, Remit-to address).

| Claim | Source | Status |
|---|---|---|
| Open Receivable / Post to GL combinations, Void type rules | fairp: Options for Posted and Non-Posted Activities using Transaction Types | Supported |
| Natural application and overapplication; paid-invoice credits | fairp: Natural Application and Overapplication | Supported |
| Reference accounts by class; creation order; preliminary/final pattern | fairp transaction type pages and FAQs | Supported |
| Numbering options, approximate last number, gapless guidance, credit memo source | fairp: Guidelines for Transaction Numbering | Supported |
| Sales credit requirement matrix | fairp: AutoInvoice and Sales Credit Information | Supported |
| Prerequisites, credit memo sources, grouping rule hierarchy, clearing rejection | fairp source FAQs | Supported |
| Memo line accounting and use; tax memo lines | fairp memo line pages | Supported |
| Remit-to setup, defaults, AutoInvoice rejection, verify address | fairp remit-to pages | Supported |

Not covered: How AutoInvoice Validates Imported Transactions (covered in 1D) and CPQ Cloud integration (out of scope).

Fix: the 2A commit shipped an errors.js syntax error (unescaped quotes in ar-seq-cant-delete, edited after the checks ran); fixed here and checks rerun.

## Receivables 2C

Payment terms and discounts (ar-2c-1, quiz-2C with 12 questions, 2 errors).

| Claim | Source | Status |
|---|---|---|
| Default order, Override terms, discount basis date and formula, print lead days, installment option, prepayment terms | fairp: Guidelines for Defining Payment Terms | Supported |
| Installment amount formulas | fairp: Split Payment Terms and Amounts Due | Supported |
| Discount basis choices | fairp: Payment Terms Discount Basis | Supported |
| Discount formulas | fairp: How Discounts Are Calculated | Supported |
| Balance forward terms | fairp FAQ | Supported |

Notes: the USD 980 / USD 20 and 40/60 installment examples are course arithmetic applying Oracle's formulas; Oracle's own worked example (10/10, 5/15, Net 30) isn't reproduced.

## Receivables 2D

AutoAccounting (ar-2d-1, quiz-2D with 10 questions, 2 errors).

| Claim | Source | Status |
|---|---|---|
| Account types, table sources, constants, freight-item rule | fairp: AutoAccounting Account Types and Segment Values | Supported |
| Source matrix, Rev/Rec flexfield notes, multiple salespersons, incomplete flexfield, clearing always defined, header freight | fairp: Guidelines for Creating an AutoAccounting Structure | Supported |
| Predefined SLA accepts AutoAccounting; own rules overwrite | fairp: Example of Deriving...; When does AutoAccounting create subledger accounting? | Supported |

Notes: Oracle's example (sample salesperson and item names) is re-based on Vision India; segment logic unchanged.

## Receivables 2E

Receipt sources, batch numbering and shared service model (ar-2e-1, quiz-2E with 6 questions, no new errors: the sources give no error-and-fix pairs).

| Claim | Source | Status |
|---|---|---|
| Receipt sources only for batches; Automatic Receipts source used by processes | fairp: Where are receipt sources used? | Supported |
| Batch Number Starts After increments | fairp: How does automatic batch numbering work? | Supported |
| Servicing/client BUs, business functions, same ledger, supported receipt methods, cross-BU options | fairp: Create a Shared Service Model in Receivables | Supported |

## Receivables 2F

Funds capture setup (ar-2f-1 to 2f-2, quiz-2F with 12 questions, 4 errors).

| Claim | Source | Status |
|---|---|---|
| Gateway vs processor, payment system definition, accounts, masking, offline files still need setup | fairp: How You Set Up a Payment System | Supported |
| Up to three transmission configurations per account | fairp: Payment System Accounts; Funds Capture Process Profiles | Supported |
| Business-unit connections, payment-system-level default, tokenization prerequisite | fairp: multiple business units page and FAQ | Supported |
| Credential import, master key, tokenization export/import, transmission test messages | fairp pages | Supported |
| Cloning: wallet and transmission updates, end date doesn't stop use | fairp: Considerations for Environment Cloning | Supported |
| Profile sections, grouping, external settlement, routing rules, reevaluation, codes, online verification | fairp define funds capture pages and FAQs | Supported |

Notes:
- Skipped (login required): the My Oracle Support documents the cloning page refers to for wallet migration steps and environment refresh.
- Formats, validations, transmission protocols, PGP and Analytics Publisher templates are taught in AP 2G.3–2G.4 (same content in faipp) and linked rather than repeated.
- The gateway vendor named in the multiple business unit pages is not named in the course; PayPal preconfigured attributes are not reproduced.
- Settlement grouping example re-dated and re-based on Vision US; grouping logic unchanged.

## Receivables 2G

Payment data security (ar-2g-1, quiz-2G with 8 questions, 2 errors).

| Claim | Source | Status |
|---|---|---|
| PCI DSS scope, certified data centers, organization responsibilities (truncation, data movement, gateway agreements) | fairp: PCI DSS Credit Card Processing Requirements | Supported |
| Tokenization setup pages and steps | fairp: How You Enable Credit Card Tokenization | Supported |
| Legacy card import prerequisites, template rules, owner levels, error correction | fairp: How Imported Legacy Credit Cards Are Processed | Supported |
| Encryption, masking, PII removal | fairp: Options for System Security; Enable Encryption...; Removal of PII | Supported (taught in AP 2G.6 from the same Payments content; linked) |

Notes: skipped the My Oracle Support note on certified data centers and gateways (login required). The PCI DSS version number is not stated in the course, as it changes over time.

## Receivables 2H

Bills receivable setup (ar-2h-1, quiz-2H with 8 questions, 2 errors).

| Claim | Source | Status |
|---|---|---|
| System options for bills receivable | fairp: Enable System Options for Bills Receivable | Supported |
| Creation receipt method: grouping rules, maturity rule, inherit numbers, lead days, min/max | fairp: Create a Bills Receivable Creation Receipt Method | Supported (example re-based to AED; Oracle's uses USD 1000/900) |
| Drawee sites, receipt method assignment, eligibility, drawee bank account inheritance | fairp: Prepare Transactions for Bills Receivable Batches; How can I create a customer drawee? | Supported |
| Remittance receipt method and remittance bank account fields | fairp remittance pages | Supported |
| Signed/unsigned, issued by drawee, late charges | fairp FAQs | Supported |

## Receivables 2I

Receivables security roles (ar-2i-1, quiz-2I with 6 questions, no errors).

| Claim | Source | Status |
|---|---|---|
| Role descriptions (AR Manager, AR Specialist, both segregated roles, Billing Manager and Specialist segregated roles, Credit Manager) | oafrm role pages | Supported (paraphrased) |
| Selected inherited roles per job role | oafrm role hierarchies | Supported |
| Using segregated roles to split billing and cash | — | ⚠ Unverified — field knowledge (marked in topic) |

Scope: Revenue Management roles are excluded with Revenue Management; topic title changed from "...Credit and Revenue roles" to "...Billing and Credit roles".

## Receivables 3

What's New 26A–27A (ar-3-1, quiz-3 with 6 questions).

| Claim | Source | Status |
|---|---|---|
| 26A fulfillment-based consolidation, self-approval prevention, cash basis method | Financials What's New 26A pages | Supported |
| 26B prepayment revenue rule, embedded e-invoicing | Financials What's New 26B pages | Supported |
| 26C Customer Billing Agent, rebill source transaction, Cash Processing Agent | Financials What's New 26C pages | Supported |
| 26D Billing Operations Workspace, tax partner exclusion, Cash Processing Agent | Financials What's New 26D pages | Supported |
| 27A audit history, remittance batch approval, missing bill rates | Financials What's New 27A pages | Supported (Upcoming) |
| No Receivables/billing/Credit Management opt-in expirations | Current Opt-In Expirations (also checked 26D and 27A pages) | Supported |

Notes:
- The e-invoicing partner is named only in Oracle's feature title (kept in the citation); the course text says "partner network". Partner contact details are not reproduced.
- Oracle's sample user names in the self-approval page are not reproduced.
- Not included: REST-only features (26A review and complete via REST, 26B installment creation via REST), Bill Management, Joint Venture, US Federal, regional fiscal documents, Collections and Revenue Management items (out of scope).

## Receivables Q&A bank

185 standalone questions in `site/content/ar/qa.js` (interview 84, easy-to-miss 70, support 31). Each one cites one of its topic's own sources. None repeats a quiz question; this was checked by script against every AR quiz question, and four that matched were reworded as Vision Group scenarios.

## Receivables 20-fact self-check (seeded random sample of cited sentences)

| # | Topic | Claim (short) | Source page | Result |
|---|---|---|---|---|
| 1 | ar-1c-1 | No Sales Credit default; reference accounts when AutoAccounting uses salesperson | Create a Salesperson | Supported |
| 2 | ar-2h-1 | Late charges on bills only as debit memo or invoice | How can I present late charges on bills receivable? | Supported |
| 3 | ar-1c-3 | Allow Completion and Control Completion Reason columns | External Control of Transaction Completion | Supported |
| 4 | ar-1b-3 | Party relationship: role between two parties, with a time period | How You Use Party Relationships | Supported |
| 5 | ar-1j-1 | No Prepayment activity, no prepayment transactions | Create Prepayment Receivables Activities | Supported |
| 6 | ar-1f-5 | Four conditions that put an automated refund on account | How AutoInvoice Processes Credited Amounts | Supported |
| 7 | ar-1h-3 | Settlement grouping by business unit, legal entity, date | Examples of Settlement Grouping Rules | Supported |
| 8 | ar-2d-1 | Each segment gets a table name or a constant | AutoAccounting Account Types and Segment Values | Supported |
| 9 | ar-1e-3 | Unapplication doesn't reverse adjustments; negative balance ends in error | Unapply Receipts During Credit Memo Request Approval | Supported |
| 10 | ar-2e-1 | Automatic Receipts source is used by the processes, not entered | Where are receipt sources used? | Supported |
| 11 | ar-1a-2 | ORA_AR_TRANSLATED lookups; no validation on the text | Reference Data Sets in Receivables | Supported |
| 12 | ar-1f-6 | Reversal categories such as Reverse Payment, Credit Card Refund Reversal | Considerations for Reversing Receipts | Supported |
| 13 | ar-2f-2 | Create Settlement Batches groups by the profile's rules | Examples of Settlement Grouping Rules | Supported |
| 14 | ar-1a-3 | Predefined SLA sources can't be changed; you can add your own | Predefined Receivables Data in Subledger Accounting | Supported |
| 15 | ar-2c-1 | Four discount basis values | Payment Terms Discount Basis | Supported |
| 16 | ar-1m-4 | OTBI: add dimension attributes and fact measures; "save the analysis" | Receivables Subject Areas, Folders, and Attributes | Partly supported: the page doesn't mention saving. Step reworded to adding columns only |
| 17 | ar-1i-5 | Skipped statement date: activity since the last printed statement, plus older open items | How You Use Statement Cycles | Supported |
| 18 | ar-1h-2 | Factoring entries; short-term debt cleared after the risk elimination days | Receivables Accrual Accounting Entries; Automatic Clearing of Receipts | Supported |
| 19 | ar-1i-1 | Recurring billing transaction type settings | How You Implement Recurring Billing | Supported |
| 20 | ar-1g-1 | Duplicate numbers in a lockbox: Unapplied or Unidentified | Why are there duplicate transactions in a lockbox? | Supported |

`sources/index.json` was regenerated (293 topics with sources).

## Fixed Assets 1A

Sources: Using Assets (faalm) and Implementing Assets (faias), 26D. Both were added to `sources/fetch.sh` and given links.tsv files.

- The addition journal example uses Oracle's own figures (cost 4,000, straight-line, four years, 250 per quarterly period, 1,250 catch-up). Only the company name was changed to Vision US.
- Oracle's Create Accounting example shows only Draft mode. Final as the default comes from Using Subledger Accounting (How You Submit Accounting Process).
- The Using Assets page titled "Subledger Accounting Rules" covers only book-transfer intercompany accounts, so it is used in 1E.2, not here.
- No 1A errors: neither page documents an error with a fix.

## Fixed Assets 1B

- Every example uses Oracle's own figures: the split of invoice 2000, the USD 5,000 + 67 merge, the EUR 4,000 at 1.25 import, receipt assets of 1,305 and 5,220, and CAD 1,563.45 / USD 1,420.70 clearing. Only company names were changed to Vision Group.
- Assets at receipt needs the PO to be created after an opt-in cut-off date (How Oracle Receiving Source Lines Are Imported). The opt-in itself is covered in section 3.
- GASB 34 expense-to-asset clearing is a public sector case. It is summarized in 1B.3 and not developed further.
- Errors added: fa-post-no-book, fa-post-lines-failed, fa-rc-init-missing-asset. Each fix comes from an Oracle 26D page.

## Fixed Assets 1C

- **Conflicting Oracle pages.** "Source Lines" says feeder-system source lines can't be changed at all. "Update Source Lines" allows the description, and on CIP assets the line amount. 1C.2 follows the more detailed page and says so.
- The unplanned depreciation and freight transfer examples use Oracle's figures (EUR press of 120,000; USD 28,000 freight). Only company names were changed.
- Errors added: fa-massadj-deprn, fa-massadj-rows-error.

## Fixed Assets 1D

- The text extract has two headings titled "How Depreciation Is Calculated": the main depreciation page and a reinstatement subsection. The links.tsv URL (how-depreciation-is-calculated.html#s20030091) is the main page, and 1D.1 cites only facts from that page.
- No errors added. The Calculate Depreciation failure guidance is only "review the log", which isn't a fix.

## Fixed Assets 1E (Transfers)
- All facts from faalm 26D sections a113–a128 and "How can I adjust the number of units in an asset?".
- The in-book transfer pages give steps only, not journal entries. The fa-1e-1 accounting note is tagged "⚠ Unverified — field knowledge".
- "Accounting for Transfers Between Books": the Gross method example table in the 26D text has figures that don't add up as described (it says NBV basis; cost 276,000 vs receivable 207,000). Only the consistent Net book value example (22,000 / 5,866.67 / 16,133.33) is used.
- Errors fa-masstr-blocked and fa-masstr-rows-error come from the error table and correction steps in "How Mass Transfers Import Data Is Processed".

## Fixed Assets 1F (Tax books)
- Sources: faalm a76–a80 (26D). Oracle's mass copy example (14,000 + 1,000) is used with Vision US as the company; the figures are Oracle's.
- The line linking the book-to-tax NBV difference to deferred depreciation ties to 1D.2 ("Deferred Depreciation").
- No errors added: the pages describe failure output but give no specific Oracle error-and-fix pairs beyond the gotchas.

## Fixed Assets 1G (Retirements)
- Sources: faalm a178–a194 (26D).
- "Review Journal Entries for Retirement Transactions": the 26D example is internally inconsistent. The text says accumulated depreciation is debited 2,500 and the table says 2,000, and the gain/loss lines don't match the formula. The page's formula and list of entry components are used. The Vision India figures are an illustration worked from that formula, labelled as such.
- The reinstatement example (4,000 / 500 / 250 / 2,750 / 2,000) is consistent and is quoted as Oracle's.
- Error fa-massret-error comes from step 9 of "Perform a Mass Cost Retirement".

## Fixed Assets 1H (CIP) and 1I (Group assets)
- Sources: faalm a131–a133 and a44–a52 (26D), plus "Transfer Source Lines from CIP Assets to Capitalized Assets" for the cross-link.
- The CIP-to-cost-account GL movement isn't described in these pages, so it's tagged "⚠ Unverified — field knowledge".
- Group options marked "See the Group Asset Options topic in the Implementing Assets guide" (Recognize Gain or Loss, Terminal Gain or Loss, Tracking Method) are only named here. They're explained in config section 2 from faias.
- No errors added: these pages give rules, not error and fix pairs.

## Fixed Assets 1J (Leases)
- Sources: faalm a34–a43 (26D).
- The lessor, lease number and description in Oracle's "Create a Leased Asset" example are not reproduced. The example uses Vision US with Oracle's amounts (60 months, 1,000, 5%, 800).
- The termination example (250,000 at 6.33%, and so on) is generic, with no company names, and is quoted as Oracle's.
- The 26D text says the lease liability to be retired is "minus the increase in the termination penalty" in the formula but "plus" in the worked example. The topic gives the formula as written.

## Fixed Assets 1K (Impairment and revaluation)
- Sources: faalm a159–a177 (26D).
- The company name in Oracle's CGU example is not reproduced. Its figures are applied to Vision Gulf and labelled as Oracle's.
- Conflict: "How can I roll back an impairment transaction?" says the status changes to Deleted after rollback, but "How Impairment Status Is Set" lists Rollback Complete. The topic shows only the status table.
- Conflict: "How can I delete an impairment transaction?" names Depreciation Failed and Posting Failed statuses, while the status table uses Preview Failed and Post Failed. The topic quotes the delete rule as written.

## Fixed Assets 1L (Physical inventory)
- Sources: faalm a153–a158 (26D). Three errors come from "Physical Inventory Corrective Actions".
- "Process Physical Inventory Data" says to search for the Manage Physical Inventory task in the Scheduled Processes work area. The comparison page says to open it from the Assets landing page Tasks panel. The topic names only the task.

## Fixed Assets 1M (Approvals and Transaction Console)
- Sources: faalm a95–a112 (26D).
- The sample user names and book names in Oracle's rule examples are not reproduced; only the banding pattern is described.
- fa-approval-failed combines three pages: rules must be exhaustive, the console shows failing rule conditions, and Recover restarts after the fix.

## Fixed Assets 1N (Reports and period close)
- Sources: faalm a195–a202 plus the close-related pages already used in 1A and 1D.
- "Assets Subject Areas, Folders, and Attributes" says Assets has eight subject areas but lists three in the 26D text. Only the three listed are named.
- The advice to close Assets before GL is tagged "⚠ Unverified — field knowledge".

## Fixed Assets 2A (Rapid implementation and flexfields)
- Sources: faias i3–i10 and i15 (26D). The MOS KB reference in "Implement Assets" is not followed: it needs a login.

## Fixed Assets 2B and 2C (Locations, system controls and books)
- Sources: faias i11–i14, i16–i24 and "Group Asset Options" (26D).
- The book and ledger names and sample account values in Oracle's "Create a Corporate Book" and "Create a Tax Book" are not reproduced; only the field names are used.
- Error fa-ma-not-transferred is the untransferred-invoice case in "Example of an Asset Book Using the Primary Balancing and Natural Account Segments".

## Fixed Assets 2D and 2E (Calendars, conventions, capitalization thresholds)
- Sources: faias i25–i33 (26D). Error fa-deprn-no-next-fy comes from the note in "Fiscal Years".

## Fixed Assets 2F (Depreciation methods)
- Sources: faias i34–i42 (26D). The annuity figures are Oracle's example, quoted without company names.

## Fixed Assets 2G (Categories, CGUs, price indexes)
- Sources: faias i43–i51, i65, i66 (26D). The book and account values in Oracle's category examples are not reproduced.

## Fixed Assets 2H (Profile options, segregation of duties, enablement, aliases)
- All six profile options, defaults and ranges paraphrased from "Assets Profile Options" (26D). The Default Book "effect" text is truncated in the PDF extraction; only "book shown by default" is stated.
- Role-copy steps, privilege codes, lookup types ORA_FA_ALLOW_OVERRIDE / ORA_FA_ALLOW_REVAL and profile code FA_IMPAIRMENT_PREPARER are taken verbatim as identifiers (names, not prose).
- Oracle's example alias "HQ" replaced with a Vision alias in use cases; no unverified claims added.

## Fixed Assets 2I (Security)
- Duty comparison built from the 26D Security Reference role hierarchies (Asset Accountant p.582ff, Asset Accounting Manager p.616ff). Only duties listed in those tables are shown.
- Book data-access steps from faalm "Access Requirements for Transferring Assets to Another Book" (Manage Asset Book Data Access for Users, spreadsheet, LDAP processes). Oracle's sample user name in faser "Data Access" not reproduced.

## Fixed Assets 3 (What's New 26A–27A)
- Features taken from the Financials What's New TOCs 26A–27A (Assets and related Lease Accounting entries) and each feature page, fetched from docs.oracle.com readiness (no login). Enablement paraphrased from each page's "Steps to enable and configure".
- Opt-in expirations: optin.html (current Opt-In Expirations) lists Assets entries only up to the annuity depreciation method (introduced 24C, expired 25B). Lease Accounting "No Longer Optional From" dates come from the feature pages.
- Idea Lab references on feature pages point to Customer Connect (login) — not followed.

## Fixed Assets Q&A bank

181 standalone questions in `site/content/fa/qa.js` (interview 97, easy-to-miss 51, support 33). Each cites one of its topic's own sources. Checked by script against all 217 FA quiz questions: 8 exact and 11 near matches were reworded as Vision Group scenarios. Distractors that looked like real Oracle object names but weren't the answer's family were replaced with plain wording.

## Fixed Assets 20-fact self-check (seeded random sample of cited sentences)

| # | Topic | Claim (short) | Source page | Result |
|---|---|---|---|---|
| 1 | fa-1d-2 | Override sheet: no download from UI; search in the spreadsheet | How You Override Depreciation | Supported |
| 2 | fa-1c-3 | Unplanned depreciation can't exceed current NBV | Unplanned Depreciation | Supported |
| 3 | fa-2b-1 | Check mappings with View Mapped Location | Derive the Assets Location from the Payables Invoice Ship-to Location | Supported |
| 4 | fa-1f-1 | Several adjustments copied together become one tax adjustment | Overview of the Perform Periodic Mass Copy Process | Supported |
| 5 | fa-2e-1 | Default status to Post is on the book Invoice Rules tab | How to Default Asset Status to Post for Payables Invoice Lines | Supported |
| 6 | fa-3-1 | Default status to Post plus Second balancing enables 26A auto-creation | 26A Automated Asset Creation from Payables Invoices | Supported |
| 7 | fa-1h-1 | Partial capitalization by source line transfer | Transfer Source Lines from CIP Assets to Capitalized Assets | Supported |
| 8 | fa-1k-1 | Delete impairments only in New, Previewed, Depreciation Failed or Posting Failed | How can I delete an impairment transaction? | Supported |
| 9 | fa-1j-1 | Quarterly lease without monthly accrual: no interest in months 1–2; GL recurring journal for monthly provisioning | Guidelines for Calculating Monthly Lease Interest; Lease classification text | Supported |
| 10 | fa-1c-2 | Expense vs amortize a source line transfer | Transfer Source Lines from CIP Assets to Capitalized Assets | Partly supported: the page gives one example (expense so depreciation is calculated from the earlier period), not a general rule. Reworded to the example |
| 11 | fa-1b-2 | A merge can be undone and redone as often as needed | How You Merge Mass Additions | Supported |
| 12 | fa-1b-6 | Don't edit file-imported secondary-ledger tax book assets; purge and reimport | How to Perform Direct Asset Transactions in Secondary Ledger Tax Books with a Different Currency | Supported |
| 13 | fa-1a-1 | Assets journals created through SLA and transferred to GL | Overview of Asset Lifecycle Management | Supported |
| 14 | fa-1c-4 | Depreciation rules also changeable in Adjust Assets in Spreadsheet | Create and Update Depreciation Rules in an Integrated Workbook | Supported |
| 15 | fa-2c-2 | Allow CIP members and Allow member tracking are one-way | Set Up Group Assets in the Corporate Book | Supported |
| 16 | fa-2a-1 | Setup tasks done by the Application Implementation Manager | Implement Assets | Supported |
| 17 | fa-1g-3 | Terminate installed base asset only when Eligible to Sync | Synchronize Asset Retirements Between Installed Base and Oracle Assets | Supported |
| 18 | fa-1g-1 | Gain 30,000 illustration from the formula | Review Journal Entries for Retirement Transactions | Supported (Vision illustration of Oracle's formula) |
| 19 | fa-1d-3 | Existing assets: asset type, range or location; method and life in Depreciation Scenario | Perform What-if Depreciation Analysis on Existing Assets | Supported |
| 20 | fa-1g-2 | Reinstate from the Reinstate Assets tab; cost, reserve and depreciation return | Reinstate Assets | Supported |

`sources/index.json` was regenerated (337 topics with sources).

## SLA 1A (How SLA works)
- Sources: faiac "Accounting Event Model", "Accounting Sources", "Overview of Ledger and Subledgers", "Create Accounting for Multiple Ledger Processing in Accounting Automation"; faisl "Accounting Attribute Assignments", "Accounting Method", "Subledger Accounting Options"; fausl "Overview of Subledger Journal Entry", "Review and Correct Accounting Exceptions" (Manage Accounting Errors).
- Oracle's loan source-system example is kept generic; Vision examples only illustrate the documented behaviour (secondary ledger journals at completion, Subledger Accounting Enabled off).
- The required-attribute table is Accounting Hub's predefined assignments; for Oracle subledgers the assignments are predefined by each application.

## SLA 1B.1–1B.4 (Methods, rule sets, line rules, account rules, mapping sets)
- Sources: faisl "Accounting Method", "Create an Accounting Method", "Subledger Journal Entry Rule Set", "Create a Journal Entry Rule Set", "Journal Line Rules", "Create a Journal Line Rule", "Account Rules", "How You Define Account Rules", "Create Account Rules and Mapping Set", "Mapping Sets", "How You Define Mapping Sets", "Import Subledger Accounting Mappings"; faiac "How can I use a mapping set across subledger applications?".
- The map planned a Vision US "Contractor" supplier type example. Oracle's own example uses supplier types Services, Consulting and Manufacturing, so the topic uses those values rather than inventing one.
- The cost-center override for one business unit is the mechanism Oracle describes (segment rule with conditions overrides the account rule). Which business unit source can be used in the condition isn't stated: tagged Unverified.
- Errors sla-map-no-account and sla-invalid-account use only the remedies on those pages.

## SLA 1B.5–1B.7 (description rules, formulas, supporting references, accounting attributes)
- Sources: Implementing SLA 26D (Description Rules, Create Description Rules and a User-Defined Formula, Examples of Creating Condition, Create/Manage User-Defined Formulas, Supporting References and assignment pages, Accounting Attribute Assignments, Accounting Class Usages) and Using SLA 26D (Considerations for Supporting Reference Assignments, Adjust Supporting Reference Initial Balances).
- Oracle's sample ledger name, account values and customer data in the initial-balance example are not reproduced; Vision Group scenarios used instead.
- Checked against source text: control reference empty values treated as zero; initial-balance journals Final and not transferred to GL with null offset references; balances not migrated by configuration packages; entered currency code as gain or loss reference gives one line per currency.
- New errors: sla-no-gain-loss-line, sla-control-ref-error (Oracle-documented causes and fixes only).

## SLA 1B.8–1B.9 (Transaction Account Builder, chart of accounts mapping) — section 1B complete
- Sources: Implementing SLA 26D (Transaction Account Builder); Using GL 26D (Example of Setting Up Transaction Account Definition for Intercompany); Payables pages on TAD (fappp, faipp); Implementing Accounting Hub 26D (COA mapping page and two FAQs).
- Oracle's sample organization names and account combinations from the intercompany example are not reproduced; Vision US / Vision India used.
- ⚠ Unverified — field knowledge: in 1B.8, whether the subledger journal reuses the derived distribution account depends on the journal line rule's account rule. No 26D page states this.
- New error: sla-tad-no-distribution.

## SLA 1C.1–1C.2 (running accounting, exceptions, transfer)
- Sources: Using SLA 26D (How You Submit Accounting Process, Create Accounting Execution Report, Post Subledger Transactions to the General Ledger, Online Accounting Engine, Overview of Sequencing of Accounting Entries, Diagnose Subledger Accounting Event Data, Review and Correct Accounting Exceptions, Resolve Issues with Transferring Journal Entries to General Ledger).
- The predefined online-engine user name and ESS security object names on the engine page are not reproduced as setup steps. They are admin detail, and the user-facing fix needs neither.
- New errors: sla-final-not-transferred, sla-online-engine-error.

## SLA 1C.3 (manual subledger journals, adjustments, reversals)
- Sources: Using SLA 26D (Overview of Subledger Journal Entry, How You Create a Manual Subledger Journal Entry, How You Manage Subledger Journal Adjustments, Guidelines for Reviewing a Subledger Journal Entry, How Foreign Currency Journals are Balanced, Projected Balances, Manage Accounting Reversals, Analyze Journal Entry).
- Oracle's sample account strings and SGD/EUR tables aren't reproduced; the rule is paraphrased and the example uses Vision US.

## SLA 1C.4 (accrual reversals, multiperiod accounting)
- Sources: Implementing SLA 26D (Accrual Reversals); Using SLA 26D (Examples of Accrual Reversal, How You Submit the Create Accrual Reversal Accounting Process, Multiperiod Accounting, Example of Multiperiod Accounting, Considerations for Multiperiod Accounting, Access the Create Multiperiod Accounting Execution Report).
- Oracle's loan-fee example (300 over 6 months) is summarized in our own words. The Vision India service-contract example applies the same documented method. The 1,000-a-month figure is simple arithmetic.
- The BI Publisher steps for removing a customized execution report are left out because they're technical.
- New error: sla-accrual-reversal-incomplete.

## SLA 1C.5 (third-party control accounts, SLA balances, reports) — section 1C complete
- Sources: Using SLA 26D (How to Enable Third Party Control Account, Guidelines for Validating a Third-Party Control Account, Adjust Control Balances, Third-Party Control Account Balances Report, Update/Carry Forward Subledger Accounting Balances Process, Subledger Accounting Predefined Reports, Account Analysis Reports, Journal Reports, Third-Party Detail and Balances Reports).
- Oracle's party-merge and initialization examples use sample company, site and ledger names and account strings. None of these are reproduced; only the documented behavior is paraphrased.
- Not cited, not read in detail: Use the Supporting References Report, and Subledger Accounting Subject Areas, Folders, and Attributes.
- New errors: sla-gl-manual-control-account, sla-balances-not-updated.

## SLA 2A.1 (options, performance, security, profile options, migration) — all SLA topics written
- Sources: Implementing SLA 26D (Subledger Accounting Options, Tips to Improve Accounting Performance, Security for Subledger Accounting, Disable Posting Subledger Transactions to General Ledger, Subledger Accounting-Specific Considerations for Segment Value Security, Subledger Accounting Profile Options, Considerations for Migrating Accounting Rules).
- The case-study user names, data access set names and business unit names on the segment value security page are not reproduced.
- Worker and unit-size numbers are Oracle's published guidance and are quoted as guidance only.
- Not used: the summarization FAQ (its text did not extract cleanly; the options page covers the same behavior).

## SLA 20-fact self-check (seeded sample of cited sentences, at most 2 per topic, since the module has 17 topics)
- Result: 20/20 match the cited 26D page. #1 paraphrases "a different method to each related ledger". #15 and #20 were confirmed against the Accounting Hub copy of the same pages.
- Q&A bank: 151 questions. One was wrong before commit and is now fixed: mapping sets can't be shared across subledger applications (Accounting Hub FAQ). One exact duplicate of a quiz question was reworded.
  1. sla-1a-2: Assign an accounting method to each primary and secondary ledger[2].
  2. sla-1b-4: Vision US creates a mapping set on Supplier Type with output type Account Combination, using Oracle's rows (Services, Consulting) and a defa
  3. sla-1b-9: The secondary ledger's journal uses the mapped target account; amounts are copied from the source ledger[1].
  4. sla-1b-6: With balances: balances by account plus reference values. Balance sheet balances carry forward to the first period of the year; profit and l
  5. sla-2a-1: Enable Posting from Subledger: on by default; off means transfer only[1].
  6. sla-1c-1: From a transaction page, Account in Draft or Post to Ledger uses the background online accounting engine[4].
  7. sla-1b-3: Each rule line gets its value from a Source (an account source), a Constant (simplest), a Mapping set, or another Account rule[2].
  8. sla-1b-8: Transaction account types (predefined) group the accounts a transaction needs. Accounts that need the same derivation everywhere share one t
  9. sla-1b-8: Manage Payables Invoice Options: Account Derivation Method = Transaction Account Definition[5]
  10. sla-1b-9: Add segment rules for broad, segment-by-segment mapping[3].
  11. sla-1c-4: A reversal dated in a closed period moves to the next open or future period; it may be Incomplete or in error depending on the end date and 
  12. sla-1b-6: Without balances: up to 30 per journal line[1].
  13. sla-1b-4: A mapping set turns input values into an output account, segment or value set value. It is simpler than complex account rule conditions[1].
  14. sla-1c-5: Restrict GL Manual Journals: blocks GL manual journals but doesn't require party information[1].
  15. sla-1b-3: Manage Account Rules > Create: name, short name, chart of accounts and rule type[3].
  16. sla-1c-4: Accrual: Dr Accrual Expense / Cr Accrual Liability on the 30th; the reversal swaps them on the first day of the next period[2].
  17. sla-1c-3: Analyze Journal Entry shows current rules and source values, which may differ from when the journal was created[8].
  18. sla-1c-5: Customer Control Account / Supplier Control Account / Third Party Control Account: subledger lines must carry that party[1].
  19. sla-2a-1: Dependent setup such as ledgers must be imported before accounting rules[7].
  20. sla-1a-1: User transaction identifiers (up to ten) let you recognise the transaction in event inquiries and reports, even before it is accounted[1].

## Scenarios (xs) section 1: Payables scenarios
- Sources: Using Payables 26D (Payment Actions, Types, and Statuses; How Payment Statuses Change; Considerations for Payment Types; What happens if I void a payment?; Void Payment or Payment File; Why can't I cancel an invoice?; What happens if I cancel an invoice?; How You Manually Reconcile a Bank Statement; How You Can Apply Credits Up to Zero Amount Payments; Payables Credit Memo Matching Report; Prepayments; Can I match a prepayment to a purchase order?; How can I find duplicate invoices…?).
- Key evidence for 1.1: Void is allowed only for Negotiable, Issued and Stop initiated payments, and a reconciled payment is Cleared. So the reconciliation must come off before the void.
- ⚠ Unverified — field knowledge, tagged inline:
  - The Cash Management unreconcile action, and the status the payment returns to. No 26D page describes manually unreconciling a payment; 26D covers only automatic unreconciliation of bank-rejected payments.
  - The rule that the void accounting date must be in an open Payables period.
  - Standard debit and credit entries for refunds and prepayments.
  - Advice on cash when the bank never returns the funds.
- Invoice, check and amount figures in examples are invented for Vision Group.

## Scenarios (xs) section 2: Receivables and cash scenarios
- Sources: Using Receivables 26D (receipt reversal pages, Debit Memo Reversals, Guidelines for Applying Receipts and On-Account Credit Memos, How You Issue Manual Refunds, Projected Gains and Losses overview); Using Payables 26D (Invoice Types, void FAQ, manual reconciliation); Using GL 26D (Revaluation Process); Using Analytics and Reports 26D (Netting Settlement Report, Letter, Reversal Letter).
- Key evidence for 2.1: a receipt reconciled in Cash Management can't be reversed.
- No 26D Financials guide covers netting agreement setup. The 26D book list was checked, and netting appears only in report pages. Agreement setup and netting accounting are tagged Unverified. Netting Agreement, Netting Settlement, netting manager and Generate Netting Letter are all named in the report pages.
- The 2.4 example rates (83/84/85 INR per USD) are illustrative arithmetic, not sourced rates.

## Scenarios section 3 (xs-3-1 … xs-3-3), quiz xs/3 (10 Qs)
- All facts come from Using Assets (faalm) 26D: How Payables Source Lines Are Imported, Adjustments, Change Categories, How can I change the asset category?, How can I execute additional transactions after processing depreciation?, Mass Additions, How Posted Mass Additions Are Processed, and How Depreciation Is Calculated.
- The amounts and the Vision US server and Vision India vehicle cases are illustrative.
- No Unverified items in this section.

## Scenarios section 4 (xs-4-1 … xs-4-3), quiz xs/4 (10 Qs)
- **Intercompany (xs-4-1):** Using General Ledger (faugl) intercompany pages plus faigl Intercompany Transaction Types and Intercompany Balancing Rules. These are the same sources verified for GL 1D.
- **Subledger journal correction (xs-4-2):** Using Subledger Accounting (fausl). These are the same sources verified for SLA 1C.3.
- **Close order (xs-4-3):**
  - The step for each module comes from that module's close guidance: fappp 'Considerations for Closing a Payables Period', the faofc AR period FAQs, the faofc 'Cash to General Ledger Reconciliation Report', the faalm depreciation pages, and the faugl strict-close and revaluation pages.
  - ⚠ Unverified — field knowledge: the relative order of AR and CM. No single 26D page gives a cross-module order.
- Amounts and Vision cases are illustrative.

## Tax module: sources added and section 1A
- **New 26D books:**
  - Using Tax (fautx, 99 titles) and Implementing Tax (faitx, 255 titles), for the Tax module.
  - Using Expenses (fawde) and Implementing Expenses (faiex), for the planned Expenses module.
  - Links were built from each guide's public toc.htm; fetch.sh is updated.
- **Scope:** country localization guides, such as India GST, aren't used. Vision tax rates are illustrative.
- **1A (tx-1a-1, tx-1a-2) and quiz tx/1A (10 Qs):** facts come from Tax Calculation on Transactions, Tax Determination, Tax Point Basis, Tax Point Basis Determination on Transactions and Tax Point Basis Hierarchy (fautx), and Minimum Tax Configuration (faitx). The UK VAT place-of-supply example is Oracle's own, paraphrased.

## Tax 1B (tx-1b-1 … tx-1b-4), quiz tx/1B (11 Qs)
- **Sources:** faitx pages Tax Regimes, Tax Controls and Defaults, Tax Rate Setup, Overview of Tax Rates, Tax Recovery, Considerations for Tax Recovery, Minimum Tax Configuration, Overview of Define Taxes for Rapid Implementation, Tax Configuration Options, Inclusive Taxes and Tax Amount Rounding.
- **Citation correction:** the PDF's sub-headings "Tax Statuses", "Tax Jurisdictions" and "Tax Rates" sit inside the 'Tax Rate Setup' page, so those facts are cited to 'Tax Rate Setup'. The PDF text under the TOC title "Taxes" is withholding options, so it isn't cited for taxes.
- The Canada HST and US sales tax examples are Oracle's, paraphrased. The Vision Gulf 5% rate is illustrative.

## Tax 1C (tx-1c-1 … tx-1c-3), quiz tx/1C (10 Qs)
- **Sources (faitx):** Party Tax Profiles, Considerations for Specifying Third-Party Tax Profile Options, Tax Registrations, Considerations for Setting Up Tax Registrations, the transaction- and product-based fiscal classification overviews, Intended Use Fiscal Classifications, Tax Exemptions, Considerations for Tax Exemptions, and How Tax Exception is Applied to a Transaction Line.
- The US Federal Government and UK VAT examples are Oracle's, paraphrased.

## Tax 1D (tx-1d-1 … tx-1d-3), quiz tx/1D (10 Qs)
- **Sources (faitx):** Tax Rules, Tax Rules Processing Order, Tax Rule Qualifiers, Considerations for Setting Up Tax Rules, Direct Tax Rate Rules, Tax Determining Factor Sets and Condition Sets, How Tax Zones Work in Tax Rules, How You Simulate Subledger Transactions, Simulating Tax on Transaction Data, and Tax Controls and Defaults.
- The Vision county-zone and simulator debugging examples are illustrative.

## Tax 1E (tx-1e-1 … tx-1e-4), quiz tx/1E (11 Qs)
- **Sources:**
  - fautx: Payables and Receivables tax handling examples, tolerances, recovery distributions, Receivables adjustments, the withholding review FAQ, Payables and Receivables tax accounting, and Tax Account Configuration.
  - faitx: self-assessed taxes, the third-party profile options, and the withholding considerations, setup and configuration owner options.
- **Citation correction:** the withholding option table appears in the PDF text under the TOC title "Taxes". Its real page, confirmed in the PDF, is 'How You Set Up Configuration Owner Tax Options for Withholding Taxes', so it's cited there.
- The tolerance, recovery and CAD adjustment examples are Oracle's, paraphrased. The Vision India withholding example is illustrative and doesn't depict Indian TDS rules.

## Tax 1F (tx-1f-1, tx-1f-2), quiz tx/1F (6 Qs)
- **Sources (fautx):** Overview of Transaction Tax Reports, Tax Reporting Ledger, Tax Register and Financial Tax Register, Tax Reconciliation and Audit Reports, Interim Tax Register, Sales Tax Report, Tax Box Allocations, and Generate Tax Returns Based on Tax Box Allocation Rules.
- The interim register example is Oracle's, paraphrased.

## Tax errors library (10 entries)
- Each entry comes from a Using Tax 26D FAQ page, or from Tax Overrides and Tolerances on Payables Transactions for the override hold. Only the fixes those pages state are included.

## Tax Q&A bank (153) and 20-fact check
- **Q&A:** standalone questions, each tied to one cited source of its topic. The duplicate check against the Tax quizzes found none.
- **20-fact check:** sampled 20 cited statements across 14 Tax topics and checked each against the 26D page text extracted in this session. Result: 20/20 supported. Topics sampled: tx-1a-1, 1b-1 (×2), 1b-2, 1b-4, 1c-1 (×2), 1c-2 (×2), 1c-3, 1d-1, 1d-2, 1e-1 (×2), 1e-2, 1e-4 (×2), 1f-1, 1f-2 (×2).

## Budgetary Control and Encumbrance module: sections 1A–1B (bc-1a-1 … bc-1b-2), quiz bc/1AB (10 Qs)
- **Source:** Using Financials for the Public Sector (faups) 26D, Budgetary Control chapters. These are general Budgetary Control pages, not public-sector-only features.
- **Pages cited:** the overview, difference and decision pages, Enable Budgetary Control, Control Budgets, Control Budget Options, How You Determine Applicable Control Budgets, and Budget Period Status Options.
- **Not used:** Oracle's sample-entity case studies ("Vision City", "City of Sunshine", "City of Marquee"), so no Oracle sample entity names are reproduced. The Vision examples are illustrative.

## Budgetary Control 1C–1D (bc-1c-1 … bc-1d-3), quiz bc/1CD (10 Qs)
- **Sources (faups):** Load Budgets, Budget Transfer, Budgetary Control Validation Failures and Corrective Actions, Budgetary Control Validation of Payables Payments, Budgetary Control Results, Enable Encumbrance Accounting, invoice encumbrance overview and setup, Budget Monitor, the predefined reports, Budgetary Control Analysis Report, Overview of Budget End Process, and Purchase Order Carry Forward.

## Budgetary Control errors library (9 entries)
- Every cause and fix comes from 'Budgetary Control Validation Failures and Corrective Actions' (faups 26D), paraphrased.

## Budgetary Control Q&A bank (152) and 20-fact check
- **Q&A:** standalone questions, each tied to one cited source. The duplicate check against the BC quizzes found none.
- **Extra pages cited for Q&A depth:** Budgetary Control Journal Exceptions, Revenue and Cash Controls, Change Budgetary Control Validations, the spreadsheet budget import page, Budgetary Control Validation of Receivables Receipts, Budgetary Control Exception Analysis Report, Surplus Funds to Carry Forward, and Accounts and Transactions That Should Not Be Carried Forward. Each is also cited in its topic.
- **20-fact check:** 20 statements sampled across all 9 BC topics and checked against the extracted 26D text. Result: 20/20 supported.
- **Sampler fix:** the sampler allows 3 per topic, because the module has only 9 topics.

## Expenses module: section 1A (ex-1a-1 … ex-1a-3), quiz ex/1A (9 Qs)
- **Sources:** Using Expenses (fawde) 26D. Pages: the work area overview, the expense template and type FAQs, the hotel itemization example, splitting, duplicate detection, approval, audit overview, audit actions, the short-pay FAQ, missing receipts, payment hold rules, and payment request processing.
- The Vision examples are illustrative. Oracle's hotel example is paraphrased.

## Expenses section 1B (ex-1b-1 … ex-1b-3), quiz ex/1B (10 Qs)
- **Sources (fawde):** Cash Advances; Apply Cash Advances Manually to Expense Report; How Accounting Entries for Cash Advances Are Distributed; How Corporate Card Transaction Files Are Processed; How Corporate Card Issuer Payment Requests for Company Pay Transactions Are Processed; How Accounting Entries for Corporate Card Transactions Are Distributed; How can I enforce corporate card usage policies?; Overview of Spend Authorizations; Release Funds from Unused Spend Authorization Reservations.
- **Sources (faiex):** Options for Deciding Who Pays the Corporate Card Issuer.
- The figures (500/700 for advances; 500/650/299 for cards) are Oracle's examples, paraphrased. The amounts on the spend authorization example are illustrative.
- Oracle's cash advance table puts the document amounts at 500 and 700 USD, while its prose says the report is 500 USD. The app uses the table figure of 700 USD.

## Expenses section 1C (ex-1c-1, ex-1c-2), quiz ex/1C (9 Qs)
- **Sources (faiex):** Options for Configuring Expense Policies; How You Configure Approval Rules; Audit Selection Rules; How Expense Item Accounting Is Derived.
- The rule set names, the BPM task, the profile option EXM_ALLOW_FULL_ACCT_OVERRIDE, the privilege name and the navigation are copied exactly from faiex.
- The car rental tolerance example and the account derivation example are Oracle's, paraphrased. One slip in Oracle's own text: it labels the company segment "10", but the example account shows 01. The app uses 01.

## Expenses errors library (15 entries)
- **Sources:** faiex Card Processing Validation Errors; fawde Expense Report Rejection Reasons; Fix Expense Account Issues; How can I fix the expense account error?; How can I resolve a corporate card dispute?; Upload dual currency corporate card transactions.
- Every fix is a corrective action stated on those pages. Message code EXM-630424 and the rejection codes are copied exactly.
- Left out: the rejection codes whose fix is checking AP tables directly, because that is technical.

## Expenses Q&A (156) and 20-fact check
- **Q&A:** qa.js has 156 standalone questions, cited per topic. Duplicate check against the ex quizzes: none. The distractors are plain wrong answers or real Oracle names from the same pages; none are invented.
- **Fix found while writing the Q&A:** the 1a-2 hold gotcha now states Oracle's condition. A report on hold pays neither the employee nor the issuer only under Both Pay with Apply Hold Rule To covering both. The project-only hold opt-in was added too.
- **20-fact check:** 20 facts sampled, at most 3 per topic, and checked against the cited 26D page text. Result: 20/20 supported. One fact needs two pages: "Cash or corporate card" in ex-1a-1 step 2 comes from the hotel itemization page [4] (card charge feed versus cash expense types), not from the work area page alone.

## Checking pass: Scenarios (xs) 20-fact check and Unverified review
- **20-fact check:** 20 facts sampled from xs-1 to xs-4, at most 2 per topic, and checked against the 26D page text. 14 were supported as written; 6 were corrected:
  - xs-1-2: "Void Accounting Date in the current open period" was written as cited fact. The open-period rule is now inside the Unverified note, and the step only names the field. Quiz q-xs-1-004 tested that unverified claim and now tests the cited fact instead: the budget date defaults to the Void Accounting Date.
  - xs-1-3: the "Apply credits up to zero amount payment" step claimed that an exactly netting credit gives a 0 payment. Oracle only describes the option for credits that push the payment below zero. The step now says "reconcile the credit memo with the invoice" (Why can't I cancel an invoice?) and describes the option for the larger-credit case. The PPR netting route is tagged Unverified.
  - xs-1-3 update (24 Dec 2026, test instance): the PPR netting route was tested. The request built one 0 payment, then rejected it because the disbursement bank account doesn't allow zero amount payments. The step now states that condition; success with the setting on hasn't been tested.
  - xs-1-5: the prepayment step said "validate", which the Prepayments page doesn't state. It now says to create it with invoice type Prepayment and pay it in full before applying.
  - xs-2-1: the Reverse Payment category was used for insufficient funds. Oracle says it is for incorrect data entry. The step now uses a category plus a user-defined reason; the category for insufficient funds is tagged Unverified.
  - xs-2-3: "both sides close" was cited to the letter page, which only lists the netted items. It is now tagged Unverified.
  - xs-2-4: "preview; doesn't post" was not stated. It now says the report shows projected unrealized gains or losses at a rate you specify.
- **Unverified items still open:** no public 26D guide page found for any of these, so each keeps its tag.
  - CM unreconcile action for payments (xs-1-1). The Receivables guide only says that reconciled receipts must be unreconciled manually before an automatic reversal.
  - Netting agreement setup (xs-2-3).
  - Void period rule (xs-1-2).
  - AR versus CM close order (xs-4-3).

## Advanced Collections module: map and section 1A (co-1a-1 … co-1a-4), quiz co/1A (11 Qs)
- **Map:** docs/COLLECTIONS_TOPIC_MAP.md. Sources: faofc chapter 10 and the fairp Collections setup chapter (26D). Both were already downloaded; no new books.
- **Sources for 1A (faofc):** Overview of Advanced Collections Work Area; Why did my collections dashboard fail…; Delinquent Customers Work Status; Manage Customer Data; Overview of Processing Payments; Make Credit Card Payments; Make Electronic Fund Transfer Payments; Create a Dispute; Create an Adjustment Request; How does the dispute apply…; Promise to Pay; Create Promise to Pay; When does the customer account get updated…; Manage Case Folder; What's a case folder?; Overview of Dunning; Why did my Dunning Process end in Error?
- **Sources for 1A (fairp):** Aged or Staged Dunning; What's the difference between an aged and staged dunning method?; Customer Dunning Configuration Options; What's the difference between minimum dunning amount and minimum dunning invoice amount?; Collections Strategies.
- Process and program names are copied exactly from the pages. Oracle's own sample customer names are not used; the Vision examples are illustrative.
- **Inconsistency in Oracle's text:** the Aged or Staged Dunning page says staged dunning is based on days since the last letter, while the FAQ adds the age of the oldest transaction. The app states the main page's rule.

## Advanced Collections section 1B (co-1b-1 … co-1b-3), quiz co/1B (11 Qs)
- **Sources (fairp):** Define Collections Preferences; the Global Preferences vs Preferences FAQ; the business level FAQ; Aging Methods; Create an Aging Method; How can I modify a predefined aging method?; Guidelines for Setting Up a Collector; Create Collectors; the employee vs group assignment FAQ; Scoring Formulas; Create a Scoring Formula; Edit a Scoring Formula; Scoring Formula Data Points; Predefined Data Points for Collections; the scoring formula status and segment FAQs; Processing Strategies; Collections Strategies; Create a Collections Strategy; Create a Task; Scoring and Strategy Assignments by Segment; Define Scoring Formula and Delinquent Strategy Assignments by Segment; Define Predelinquent Strategy Assignments by Segment; Enable Collections Strategy for Individual Transactions.
- **Sources (faofc):** Manage Collectors; Collections Task; What's a Collections method set?; How can I assign a strategy to a customer?; How do scoring engines and strategies work together?
- Left out as technical: writing custom data points (SQL or PL/SQL), segment database views, and the REST API operations. The app only notes that these exist and need technical skills.
- The 0.25/0.75 weights and the 50/30/35 strategy example are Oracle's, paraphrased. Oracle's sample company names are left out.

## Advanced Collections section 1C (co-1c-1, co-1c-2), quiz co/1C (8 Qs)
- **Sources (faofc):** Collections Effectiveness Index Metrics; Days Sales Outstanding; How You Calculate Weighted Average Metrics; Promise Metrics; What's a metric?; Overview of Collections Manager Dashboard; Oracle Fusion Advanced Collections Predefined Reports; Aging Reports; Validate Customer Dunning Setup Report; Promise Reconciliation Report; Guidelines for Using the Receivables to General Ledger Reconciliation Report, for the warning not to reconcile with Collections aging.
- **Sources (fairp):** Define Collections Preferences.
- **Left out because Oracle's own worked numbers don't add up:**
  - Sales Weighted DSO: the operands and the stated subtotals don't match.
  - Weighted Average Days Late: "21,000 + 15 = 1,015", and a receipt dated before its invoice.
  - The formulas are kept; the app uses only the DSO, Best Possible DSO, Average Days Delinquent and promise examples, which do add up.

## Advanced Collections errors library (11 entries)
- Each cause and fix comes from the cited faofc or fairp page: the dashboard and dunning FAQs, payment, dispute, promise and case folder rules, aging method validation, the work status date rules, and the Collections Task note.
- One entry is careful about what Oracle doesn't say: for letters sent after a dunning task is cancelled, the page only says cancelling doesn't stop them. The fix points to the documented "Exclude from dunning" option and claims nothing about stopping a run already scheduled.

## Advanced Collections Q&A (159) and 20-fact check
- **Q&A:** qa.js has 159 standalone questions, cited per topic. Duplicate check against the co quizzes: none. Distractors are plain wrong answers or real names from the same pages.
- **20-fact check:** 20 facts sampled, at most 3 per topic, and checked against the cited page text. 19 were supported. One was corrected: co-1b-1 said "aging methods drive the aging reports", citing the Aging Methods page, which only says they group debt by time and are used in dunning plans. It now says that, and the link to aging reports is uncited cross-reference text.

## Revenue Management module: sources, map and section 1A (rm-1a-1 … rm-1a-4), quiz rm/1A (12 Qs)
- **New book:** Using Revenue Management (fafrm) 26D, downloaded from the Oracle Help Center. sources/fafrm.links.tsv holds 161 page titles; fetch.sh and doclinks.js are updated.
- **Map:** docs/REVENUE_MANAGEMENT_TOPIC_MAP.md. Left out: REST APIs, allowance-based recognition, transaction-currency recognition and EBS integration detail.
- **Sources for 1A:** Overview of Revenue Management; IFRS 15 and ASC 606 Revenue Standards; Five Key Steps to Revenue Recognition; How Revenue Basis Import Data Is Processed; Update the Freeze Date…; Overview of Standalone Selling Prices; Overview of Observed…; How Observed… Are Calculated; both residual approach pages; Standalone Selling Price Ranges; Standalone Selling Price Policy for Ranges; How Revenue Recognition Is Processed; the subline versions FAQ; Revenue Recognition for Additional Satisfaction Events; What's an implied performance obligation?; Immaterial Contract Changes; How Revenue Is Allocated Due to Immaterial Changes; Guidelines for Performing Immaterial Changes; Prospective Accounting for Immaterial Price Changes; Classify Contract Revisions; Update Descriptive Attributes…; Discard Customer Contracts.
- **Citation caution:** the parent pages "Customer Contracts" and "Performance Obligations" extract to the wrong text in the PDF, so they aren't cited. Their child pages are cited instead.
- Oracle's sample people, operator and company names are left out. The Vision allocation numbers are illustrative and add up.

## Revenue Management section 1B (rm-1b-1, rm-1b-2), quiz rm/1B (10 Qs)
- **Sources:** Accounting in Revenue Management; Contract Asset and Contract Liability Accounts; Contract Asset Account; Contract Liability Account; Allocation Discount Account; Contract Clearing Account; Revenue Write-Off Account; Basic Accounting Entries…; Example of ASC 606 and IFRS-15 Accounting; Clear Residual Account Balances on Fully Satisfied Contracts; Residual Account Balance Write-Off Process; Considerations for Clearing Residual Account Balances; Contract Residual Account Balance Write-Off Report; Sweep Transactions to Another Period.
- **Oracle's example rounding:** 300/1,260 of 1,200 is 285.71, but Oracle rounds the network share to 76.4% and uses 285.60 throughout. The app states the rounding and uses Oracle's figures. Oracle's sample customer and operator names are left out.
- **Name differences in Oracle's text:** the clearing account is called "Contract Revenue Clearing" in one table and "Contract Clearing" in another, and the discount account "Contract Discount Clearing", "Contract Discount" and "Allocation Discount". The app uses each page's own term next to its citation.
- "Sweep Subledger Transactions to Another Period Process" didn't extract, so only the task page is cited.

## Revenue Management section 1C (rm-1c-1 … rm-1c-3), quiz rm/1C (11 Qs)
- **Sources:** Source Document Types; System Options; Invalid Line Handling Options; How Invalid Source Document Lines are Processed; Item Relationships; Configure Revenue Management Profile Options; Revenue Write-Off Account; Classify Contract Revisions; How Revenue Is Allocated Due to Immaterial Changes; Pricing Dimension Structures and Value Sets; Pricing Dimensions; Pricing Dimension Bands; Create Standalone Selling Price Effective Periods; Standalone Selling Price Profiles; Item Groups; Standalone Sales Pool Exclusion Rules; Contract Identification Rules; Performance Satisfaction Plans; Performance Obligation Identification Rules; Performance Obligation Templates; Implied Performance Obligation Templates; Additional Satisfaction Event Rules; Update the Freeze Date….
- The Item Groups page uses an Oracle sample company; it isn't reproduced. The pricing dimension example (17%, 21%, 32%) is Oracle's, paraphrased.
- **Not stated by Oracle:** how the 30-day window of the party rule is counted. The app gives no timing example.

## Revenue Management section 1D (rm-1d-1, rm-1d-2), quiz rm/1D (9 Qs)
- **Sources:** Overview of Revenue Management Integration; Guidelines for Integrating Revenue Management with Receivables; … with Order Management and Cost Management; … with Subscription Management; How Revenue Basis Import Data Is Processed; How Imported Billing Data Is Processed; Purge Unprocessed or Rejected Source Records; Guidelines for Reviewing Contracts That Require Attention; Resolve Reference Currency Errors; Revenue Contract Account Activity Report; Standalone Selling Price Report; Open Performance Obligation Report; Revenue Management Subject Areas, Folders, and Attributes.
- The Receivables and Order Management guideline pages share a PDF heading that sec.py doesn't split. They were read straight from the extracted text, and the cited titles are in fafrm.links.tsv.
- The file-load steps are summarized; the SQL and ODI options for generating DAT files are left out as technical.

## Revenue Management errors library (13 entries)
- Every cause and fix comes from the cited fafrm page: contract document errors, invalid line handling, purge, DAT load, the attention lists, reference currency, bands, residual write-off, discard eligibility, additional satisfaction events, and descriptive attribute updates. No community fixes were used.

## Revenue Management Q&A (167)
- qa.js has 167 standalone questions, cited per topic from the same fafrm pages as the topics. Duplicate check against the rm quizzes: none.
- Two sets of invented-looking distractors were replaced with plain wrong answers before commit: lookup names on the costing question and folder paths on the upload question.

## Revenue Management 20-fact check
- 20 facts sampled, at most 2 per topic, checked against the cited page text. 18 were supported.
- **Corrected:**
  - rm-1a-1: the step table named "contract identification rules" and "performance obligation identification rules", citing the Overview page, which only says "user-defined rules". It now says that and links to rm-1c-3 for the rule names.
  - rm-1d-2: "Reconcile … balances" overstated the report page, which says "analyze account balances". Reworded.
- sources/index.json was regenerated.

## Cross-link fix (co, ex, rm) and AR 1K pointer
- **Bug:** 22 in-topic links in Collections (4), Expenses (3) and Revenue Management (15) used `#t--<id>` instead of the router's `#t--<module>--<id>`, so they opened "not found". All are fixed.
- A new link check renders every topic and error and resolves each internal link against the module maps: 83 links, 0 broken. A click test on rm-1b-1 → rm-1a-2 opened the right page.
- ar-1k-1 now notes that sources enabled for Revenue Management are managed there, and links to rm-1d-1. The note restates the cited fafrm Receivables guideline, which the rm topic cites.

## Lease Accounting module: sources, map and section 1A (la-1a-1 … la-1a-4), quiz la/1A (12 Qs)
- **New books:** Using Lease Accounting (faula, 74 page titles) and Implementing Lease Accounting (faila, 26), 26D, from the Oracle Help Center. Added to fetch.sh, the links.tsv files and doclinks.js.
- **Map:** docs/LEASE_ACCOUNTING_TOPIC_MAP.md. Fixed Assets leased assets (fa-1j) stay separate.
- **Sources for 1A:** Overview of Lease Accounting; Key Features; Overview of Lease Landing Page; Overview of Lease Creation; Cancel Leases; Create Expense Leases; Create Assets for Expense Leases; Create Payment Terms for Expense Leases; Create Payment Increase Agreements for Expense Leases (read from the extracted text, since sec.py doesn't split it); Create Options…; Create Milestones…; Create Rights…; Create Obligations for Expense Leases.
- Oracle's sample ledger name in the default-accounts table is left out. The 100,000 / 10,000 migrated-lease figures are Oracle's. The Vision examples are illustrative.

## Lease Accounting section 1B (la-1b-1 … la-1b-3), quiz la/1B (12 Qs)
- **Sources:** faula: Overview of the Lease Processes; Validate Leases; Generate Lease Schedules; Activate Leases; Process Expense Lease Payments; Manage Expense Payments; Process Index-based Assessments; Process Expense Lease Accruals (includes the short-term/long-term liability text); Create Accounting; Create Adjustment Journal; Review Journal Entries; Manage Accounting Errors; Sweep Lease Transactions; Create Payment Terms for Expense Leases (event classes). faila: Set Up Subledger Accounting.
- **Oracle inconsistency:** the Using guide lists 5 lease event classes; Implementing lists 6 (adds Lease Impairment, and calls one "Lease Pay Approval"). Both are shown with a gotcha.
- The 7% → 0.00018538 figure is Oracle's; the 8% → 0.00021087 example is computed with Oracle's formula.
- Removed before commit: two claims not in the text (that Sweep runs Review before Update, and a wording on the accruals period). Both reworded to Oracle's wording.

## Lease Accounting section 1C (la-1c-1 … la-1c-2), quiz la/1C (12 Qs)
- **Sources:** faula: Create Lease Amendment; Resume Changes; Review Changes; Discard Changes; Cancel Options; Exercise Options; Terminate a Lease or an Asset; Lease Supplier Amendments; Overview of Lease Landing Page; Bulk Impairments; Generate Lease Impairments Report; Overview of the Lease Processes. faila: Enable Lease Accounting Features.
- **Oracle wording:** the Review Changes page says to select "View Changes" from the Actions menu; the landing page lists the action as View Changes. The topic uses View Changes.
- **Gap:** Oracle has no separate page on the single-lease Impair Lease flow. The topic covers only what the landing page, Bulk Impairments and the impairments report state.
- **Oracle inconsistency:** the Bulk Impairments page tells you to pick Import Type "Lease Terminations", while the Bulk Leases import types list "Lease Impairments". Not used in the quiz.

## Lease Accounting section 1D (la-1d-1), quiz la/1D (8 Qs)
- **Sources:** faula: Create Revenue Leases; Create Assets for Revenue Leases; Create Payment Terms for Revenue Leases; Generate Lease Schedules (the Process Properties and Revenue Lease Actions note); Process Payments for Property Revenue Leases; Manage Revenue Lease Payments; Process Payment Tiebacks for Property Revenue Leases; Process Accruals for Property Revenue Leases; Update Lease Status for Property Revenue Leases; Process Expirations for Property Revenue Leases; Review Properties; Import Properties.
- **Oracle inconsistency:** the tiebacks page says to select "Import Expense Leases" from the side panel. Shown as a gotcha.
- Oracle's sample ledger name in the revenue default-accounts table is left out. The Vision Gulf example is illustrative.

## Lease Accounting section 1E (la-1e-1 … la-1e-2), quiz la/1E (12 Qs)
- **Sources:** faila: Overview of Lease Implementation; Functional Setup Manager File Upload; User Interface Setup; Rapid Implementation; Enable Lease Accounting Features; Assign Job Roles for Lease Accounting Users; Manage Duties; Road Map for Setting Up; Set Up Payables Financials Option; Set Up General Ledger Calendars; Set Up Payables Suppliers and Sites; Set Up Document Sequencing; Set Up Payment Terms; Set Up Business Functions; Set Up Payables Integration; Set Up Subledger Accounting. faula: Import Expense Leases; Bulk Leases; Bulk Amendments; Viewing Lease Accounting Dashboard; the Liability Analysis, Transactions and Balances, Abstraction (expense) and Disclosures report pages.
- **Login-only reference skipped:** the Security Tasks page points to a My Oracle Support article (KB2592). Not used.
- **Oracle inconsistency:** the field is "Reclassify Liability" on the setup screen (faila) and "Reclassify Lease Liability" in the Using guide. Both names are shown.
- The system options Import Preference list in faila repeats "Auto Approve All Leases" for two different meanings. Left out of the topic.
- All la cross-links now resolve (linkcheck 0 broken).

## Lease Accounting errors (13) and Q&A bank (165)
- **Errors:** each cause and fix is stated on the cited faula/faila page. One draft entry (PO-matched payments not exported) was dropped because Oracle states the limit but gives no fix.
- **Q&A:** 165 standalone questions over the 12 topics, each citing one page from the topic's source list. Dup check against the la quizzes: none. Distractors are generic, not invented Oracle names.
- **20-fact check (seed 47, at most 2 per topic):** 20/20 supported by the cited page. Re-checked this pass: schedule types on Generate Lease Schedules, annual/semiannual assessment frequency, rights grant type and key date, obligations responsibility type and paid by, default accounts for payment terms and options per primary and secondary ledger.

## Guide page map (26D PDFs)
- `tools/pagemap.cjs` mapped 1733 of 1733 cited titles to a PDF page; where a guide's contents pages parsed, every heading page matched the contents page. Two guides' contents (Implementing Tax, Using Analytics and Reports for Financials) didn't parse; their pages come from the headings alone.
- Spot check: 20 random titles (4 from those two guides) opened in the real PDFs: 20/20 on the mapped page.

## Other official sources (checked 2026-12-23)
- blogs.oracle.com: allowed in the environment, but the site refuses automated requests (403 firewall page). Skipped.
- YouTube (Oracle channels): pages load, but video transcripts aren't in what the site serves to this environment, so spoken content can't be read or cited. Skipped.
- education.oracle.com: reachable; usable for course outlines (topic coverage), not for facts.
- Flow lab entries (Receivables) come from 26D "Receivables Accrual Accounting Entries"; amounts are illustrative.
- Flow lab (Payables): invoice, payment (issue / issue and clearing / clearing), discount, void and cancel entries are from 26D fappp/faipp pages cited in content/flows/ap.js. Credit memo, debit memo, prepayment application and unapplication journals are not printed in 26D; those steps are tagged ⚠ Unverified — field knowledge.
- Flow lab (Cash Management): clearing entries are from the Receivables accrual and payment accounting option pages; external transaction, balancing difference and transfer journals are not printed in 26D and are tagged ⚠ Unverified — field knowledge.
- Flow lab (Fixed Assets): addition, late-addition catch-up, retirement and reinstatement lines follow the 26D faalm journal examples. Oracle's retirement example states accumulated depreciation as 2,500 in text and 2,000 in its table; the flow uses its own consistent figures with the same accounts and the documented gain/loss formula.
- Flow lab (General Ledger): revaluation offsets and next-period reversal from 26D faugl Revaluation Process; the realized gain/loss journal at receipt is not printed (only that Receivables records it), tagged ⚠ Unverified — field knowledge.
- Flow lab (Cross-module, cancel a paid and reconciled invoice): built on scenario xs-1-1's citations; the unreconcile step's journal (Payment Uncleared event) is tagged ⚠ Unverified — field knowledge.
- Flow lab (Expenses, Revenue Management): from 26D fawde cash advance and corporate card pages and fafrm Basic Accounting Entries. Both Pay clearing lines and the Receivables leg of RM billing are read from ambiguous tables; tagged ⚠ Unverified — field knowledge.
- Flow lab (Tax): recovery distributions follow 26D fautx Example of Tax Recovery Distributions (rates and amounts illustrative). Lease Accounting, Budgetary Control, Advanced Collections and SLA have no printed journal examples in the local 26D guides, so no flow was built for them.
- Insights batch 2 (consultant tricks, 15): Payables, Lease and Accounting Hub sweeps; GL close prevention; FA net gain/loss; revaluation netting/AutoReverse; CM transaction creation rules, Mark Reviewed, reconciliation differences; AR credit memo accounting profile option, receipt-to-receipt; AP payment accounting option, permanent prepayment, partially paid invoice; FA late addition. All from 26D pages cited in content/insights/batch-02.js. How to undo Mark Reviewed isn't documented (tagged).
- Insights batches 3–5 (42): Receivables, Payables, Cash Management, Tax, General Ledger and Fixed Assets FAQ pages in 26D, one source per insight (content/insights/batch-03..05.js). Advice lines not stated by Oracle are tagged ⚠ Unverified — field knowledge. Total insights: 60.
- Accounting impact blocks added to 51 topics (AR, AP, CM, GL, intercompany, Expenses, Tax) from cited 26D pages; coverage 183 → 234 of 437. Budgetary Control: 26D prints no encumbrance journals, none added. Imported external transaction and transfer journals tagged ⚠ Unverified — field knowledge.
- Insights batches 6–8 (52): Receivables, Payables, Budgetary Control, General Ledger, enterprise structures, Fixed Assets, Tax and Expenses FAQ pages in 26D, one source per insight. Field-knowledge advice lines tagged ⚠ Unverified — field knowledge (6). Total insights: 112.
- Link check (26D): 1,061 distinct Oracle URLs open at their own address (Oracle sends missing pages to the 26D index with HTTP 200, so the check compares the final URL and page title). 989 titles match exactly; 2 are sections of a shared page with anchors present; the readiness link moved to readiness/erp-all.html and was updated.
- Flow lab: Lease Accounting, Budgetary Control and Collections flows are process flows (no amounts): 26D names the events but prints no journal lines.
- Insights batches 9–17 (253): Receivables, Collections, Cash Management, Payables, Budgetary Control, General Ledger, Assets, Tax, Expenses, Accounting Hub and Revenue Management FAQ pages in 26D (Using and Implementing guides), one source per insight, paraphrased. Advice lines not on the cited page are tagged ⚠ Unverified — field knowledge (16). All 253 pages render with citations. Total insights: 365, one per day for a year.
- Fusion Basics fb-0-1 to fb-0-8: written from Using Common Features, Using Functional Setup Manager, Implementing Common Features, Using General Ledger and Getting Started (26D). Navigation paths are quoted from the cited pages. General ERP background is marked as not from Oracle; the four-updates-a-year cadence and the Redwood/classic remark are tagged ⚠ Unverified — field knowledge. All 445 topics now written.
- Test instance results (23–24 Dec 2026, Part A of TEST_CHECKLIST.md): 20 lines updated. Passing lines now read "✓ Checked in a test instance (Dec 2026)" in place of the Unverified tag; lines where the instance showed more detail were rewritten (bank transfer accounting runs through the offset account in two entries; unreconcile action and resulting payment status; reversal categories; netting; asset transfer reclass; category change; tax distribution reversal; Mark Reviewed undo; period naming). Rows part-tested, not testable for missing setup, or not run keep their tag.
- User-supplied PDF "Types of journal entries" (27 Dec 2026): a third-party GL study guide (8 journal types, Dr/Cr scenarios, setup mind maps). Not copied and its author isn't named. Used only as a prompt for a new overview topic, gl-1b-18, and a 16-question Dr/Cr drill (quiz-1B-types.js); every Fusion fact in them is cited to 26D. Checked against 26D, the PDF says recurring journal templates were replaced by Calculation Manager, but the 26D guide documents both recurring journals (Overview of Recurring Journals, Types of Recurring Journals) and allocations, so the course keeps both. Other PDF points not used: a "suspense allocation" option (no such ledger option found in 26D) and treating goods-received-not-invoiced as a manual GL accrual (here tagged Unverified as receipt accounting). The Dr/Cr answers are standard double entry and are labelled as such.
- User-supplied PDF "Receivables setup guide" (27 Dec 2026): a 25-step setup walkthrough with screenshots from a training instance. Used only for step order, as a prompt for the new ar-2a-0 setup roadmap. The order and task names are checked against 26D "Implementation Procedures for Receivables and Payments" (Oracle's 16-task Receivables list) and other cited 26D pages; task names not found in 26D text (for example a "Manage Receipt Sources" task) aren't used as names. No screenshots were used: they show a named person, a personal email address and a street address, and Oracle demo branding. No text was copied.
- Receivables setup screenshots (27 Dec 2026, at the user's request; on the working branch pending the user's image review): 9 screens from the user-supplied Receivables setup PDF were added to ar-2a-0 after redaction. Removed from each: the header band (demo logo and the user's initials) and the browser URL bar; the bank account number and IBAN are covered. Each was reviewed for names, emails and addresses before use; screens showing a person's name, email or street address weren't used. Stored in academy/assets/ar-setup and embedded by tools/imgjs.cjs. The user chose to use them; the guide's owner and licence weren't confirmed.
- Drawn setup pages (27 Dec 2026): Create Receivables Activity, Create Remit-to Address and approval limits (ar-2a-0), and Transfer Asset to Another Book (fa-1e-2), built with FFA.screen from field names in the cited 26D pages. Layout is illustrative. Approval-limit amount-range labels aren't named in 26D, so they're described rather than named.

## Payables screenshots from two user-supplied PDFs (27 Dec 2026)
- Sources: "Accounting_hub.pdf" (102 pages; despite the name, a Payables setup and transactions walkthrough) and "payables_transactions.pdf" (26 pages), both supplied by the user. Owner and licence not stated in either; the user chose to use their screenshots, as with the Receivables guide.
- Used: 18 screenshots, one per Payables topic that teaches the page (list in content/ap/screens.js). No text from either PDF was copied; captions are written fresh and describe only what is on screen. The topics' own 26D citations stay the source of truth, and each caption says the layout is from an earlier release.
- Redacted: Oracle header bar (user name, initials, logo) replaced by a plain title bar; user-entered company, business unit, bank, supplier and ledger names covered with grey "hidden" boxes (found by OCR, then checked by eye); the Windows activation watermark painted out; the void-payment and accounting-lines images cropped to the dialog so background addresses are gone.
- Not used: screens showing personal names in data, home pages with greetings, spreadsheets (ADFDI) and process-flow slides; the PDFs' explanatory text, which mixes EBS terms (AME, SQLAP application IDs) with Fusion and was not checked line by line.

## FA 1D.4 worked depreciation example (27 Dec 2026)
- Source of the figures: a workbook the user supplied ("Dep_calculation.xlsx") showing cost 525,000, 3-year life, in service 1 April, January–December year: 175,000 ÷ 365 × 275 days = 131,849.32 for the first year, 14,583.33 a month, and 599.32 extra in the first month (15,182.65, labelled "as per system"). Shown as matching the user's test-instance figures.
- Cited from 26D: daily prorate conventions with 365 periods (faias Prorate and Retirement Conventions); fiscal-year amount then Evenly or By days split, and more fiscal years than calendar life (faalm How Depreciation Is Calculated); Divide Depreciation and Prorate Calendar fields on the corporate book (faias Create a Corporate Book); 1-month-life behaviour (faalm How is an asset with a 1 month life depreciated?).
- Not in 26D: that the first-year difference lands in the first period (from the user's figures), and that the final period takes the remainder (13,984.02 in March 2029). The latter is tagged ⚠ Unverified and added to TEST_CHECKLIST.md.
- Later periods and the By days column are my own arithmetic from the cited rules; the 2028 by-days rate uses 366 days.

## Drawn pages from 26D field tables (27 Dec 2026)
- tools/fieldtables.cjs reads every "Field | Description", "Field | Value", "Option | Description", "Field Name | Meaning" and "Attribute | Value" table in sources/txt and records its guide section and sub-heading. tools/drawn.cjs draws the pages listed in its hand-checked MAP into content/drawn.js: 52 pages on 46 topics across GL, AP, CM, AR, Collections, FA, Tax, Expenses, Revenue Management and Lease Accounting.
- Only field names from those tables are shown, in the guide's order. Sample values from "Field | Value" tables (sample company names, account strings) are never shown. The control (check box, list, date) is inferred from the field name or description, and each caption says so and links the 26D section.
- Rejected after review: tables whose field column held chart-of-accounts segment names (allocations, account aliases, Smart View), sentence fragments (Collections preferences, AutoCash rule set, scoring formulas), security and import-batch tables, and tables filed under the wrong guide page.
- Topics with no field table in 26D (for example Receivables system options and the enterprise structure pages) get no drawn page; their field names are taught in the topic text with citations.

## More screenshots from the user's training PDFs (27 Dec 2026)
- 24 more screens from the same two user-supplied PDFs, added by content/screens-more.js to 6 GL, 3 CM and 15 AP topics (assets/more-setup). Redacted as before: header bar and user names cropped or hidden; company, bank, supplier, site, location and set names, account numbers and the Windows watermark hidden by OCR plus hand-placed boxes, each image checked by eye.
- Captions describe only what the screen shows. The prepayment caption follows the 26D Payables text on Allow prepayment application. Open Target Period is not described in 26D, so its caption names the dialog only.
- Fixed: assets/ap-setup/payment-terms.png and assets/ar-setup/payment-terms.png shared one image name, so the Receivables payment terms step showed the Payables image. The Payables one is now ap-payment-terms.

## Gap fill: sections, quizzes, Q&A, SLA flow, glossary, accounting (27 Dec 2026)
- 23 topic sections (concept, example or gotchas), 72 quiz questions for 34 topics, 35 Fusion Basics Q&A and 34 Cross-module Q&A. Each cites the topic's own 26D page. The Scenarios question "close Payables before Assets" was dropped because 26D doesn't state it.
- SLA flow lab, `sla-invoice-to-gl`: every step cites a fausl/faisl 26D page.
- 105 glossary terms, each linked to a 26D page. The build fails on any title not in doclinks. Late charge and Pay group, both in the user's PDFs, were first dropped by mistake after a search that was too narrow. They were restored with 26D citations: Late Charge Interest Calculation Methods, and Payment Process Request Template (pay groups as a selection criterion). Payment document was reworded to match the Check Payments page.
- Accounting sections for tx-1e-3, bc-1d-3 and bc-1a-1:
  - Withholding amounts (100 / −20 / 80) are 26D's own example.
  - The debit/credit split, the claim that carry forward without encumbrance posts nothing, and the claim that Budgetary Control alone posts no journals are tagged ⚠ Unverified — field knowledge.
- Other Collections, Budgetary Control and Tax topics are setup, inquiry or reporting pages that create no journal, so they got no accounting section.

## Quiz coverage (27 Dec 2026)
- The user found section-quiz questions their completed topic didn't teach. Those questions were in the section's second topic.
- The quiz page now lists the topics it covers and marks completed ones. Each explanation links to the course topic as well as the Oracle page. Each topic has a topic-only quiz.
- tools/quiz-coverage.cjs flagged 21 of 1,406 quiz questions; each was reviewed by hand. Five points weren't taught and were added to the topics' gotchas in fill/coverage.js, cited to 26D: GL 1B.1 (editing an approved journal), GL 1C.9 (why closing journals aren't replicated), AP 2G.2 (overlapping usage rules), FA 2E.1 (threshold validation runs once) and GL 1B.18 (prepaid and bank interest entries, marked as standard double entry). The other 16 flags were wording differences only.

## Test-instance screenshots, batches 1 and 2 (28 Dec 2026)
- 55 screenshots from the user's 26D test instance, captured in a separate private hand-off repository by the Chrome-connected session, then reviewed here image by image.
- Redacted before use (solid grey boxes): user initials on every image, plus the client's ledger, legal entity, business unit, asset book, calendar and chart of accounts names, the ledger ID, a person's name used as an account group, bank account names with full account numbers, a bank-named saved search, supplier, site and customer names, and the sign-in name.
- Approved by the user on 28 Dec 2026 before deployment. One shot (Close Monitor, blank because the instance has no ledger set) was left out.
- Captions describe only what is visible on each page. Task names cut off on screen are given only where the course already cites the full 26D name; otherwise the caption describes the task without naming it.
- Placed by content/screens-test.js into 54 topics. Images are files in site/img/ti, loaded when a topic opens; the offline file inlines them.
