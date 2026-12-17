# Receivables topic map

Approved 2026-12-17. The topic list lives in `site/content/ar/module.js`.

Sources (26D, public, no login):
- Using Receivables Credit to Cash (faofc), Receivables chapters: links.tsv lines 3–326.
- Implementing Receivables Credit to Cash (fairp), Receivables and Payments funds capture chapters: lines 3–280.
- Security Reference for Financials (oafrm): the Accounts Receivable, Billing, Credit and Revenue job roles.
- Financials What's New 26A–26D and 27A, plus the current opt-in expirations page.

Numbers in brackets are line numbers in the links.tsv files: u = faofc, i = fairp.

## Process
| ID | Topic | Level | Main sources |
|---|---|---|---|
| 1A.1 | Receivables overview and the credit-to-cash flow | basic | i3, i4 |
| 1A.2 | Vision Group receivables setup: BUs, reference data sets, legal entity on transactions and receipts | basic | i7, u23, i145 |
| 1A.3 | How Receivables accounting works: the event model and SLA | intermediate | i5, i6 |
| 1B.1 | Customers, parties, accounts and sites | basic | i211–213, i219 |
| 1B.2 | Customer profile classes | intermediate | i215–218 |
| 1B.3 | Account relationships, hierarchies and paying relationships | intermediate | i171–173, i220 |
| 1B.4 | Customer import, spreadsheet upload and merge | advanced | i222, i226–232 |
| 1C.1 | Creating invoices: requirements, lines, distributions, salespersons | basic | u3–7 |
| 1C.2 | Foreign currency, installments and structured payment references | intermediate | u9–11, u24, u30 |
| 1C.3 | Control of transaction completion | advanced | u32–35 |
| 1C.4 | Printing and delivering transactions: print, email, attachments, portal | intermediate | u59–62, i47–49 |
| 1C.5 | B2B XML and UBL 2.1 e-invoicing | advanced | i111–132 |
| 1C.6 | Transaction reports: register, details, suspense, document number audit | intermediate | u13–20 |
| 1D.1 | AutoInvoice: import and validation | intermediate | u37–39, i75 |
| 1D.2 | Correcting AutoInvoice errors | intermediate | u40, u41, u53–56 |
| 1D.3 | AutoInvoice: credit memos, distributions, flexfields, accounting date | advanced | u42–45 |
| 1D.4 | Grouping and line ordering rules | advanced | i50–57 |
| 1E.1 | Adjustments: manual and automatic | intermediate | u66–68 |
| 1E.2 | Credit memos: crediting paid, partial and tax amounts; credit and rebill | intermediate | u69, u70, u75, u85–92 |
| 1E.3 | Credit memo request workflow and approval limits | advanced | u72, u90, i20–23 |
| 1E.4 | Credit memo accounting with invoicing rules and installments | advanced | u76–78 |
| 1F.1 | Receipt classes, receipt methods, remittance and clearance methods | intermediate | i139–144 |
| 1F.2 | Applying receipts: recommendations and AutoMatch | intermediate | u120, u121, u139, i164–170 |
| 1F.3 | AutoCash rules and application rule sets | advanced | i15–19, i134–136 |
| 1F.4 | Receipt-to-receipt applications, write-offs, cross-currency receipts | advanced | u122–125 |
| 1F.5 | Miscellaneous receipts, chargebacks and refunds | intermediate | u126, u127, u142, u143, u168–171 |
| 1F.6 | Reversing receipts and debit memo reversals | intermediate | u155–160 |
| 1G.1 | Lockbox processing | intermediate | u161–167 |
| 1G.2 | Lockbox formats, Match Receipts By, underpayments, Zengin lockbox | advanced | i146–163 |
| 1H.1 | Automatic receipts: create, approve, confirm, reverse | intermediate | u144–154 |
| 1H.2 | Remittance and clearing (resolves the CM 1D.5 open item) | intermediate | u172–183 |
| 1H.3 | Credit card authorization and settlement batches | advanced | u191–195 |
| 1H.4 | ISO 20022 direct debit, SEPA mandates, customer bank accounts | advanced | u197–204 |
| 1I.1 | Recurring billing | intermediate | u93–104 |
| 1I.2 | Consolidated billing | intermediate | u112–119 |
| 1I.3 | Balance forward billing | intermediate | i101–110 |
| 1I.4 | Late charges | advanced | u220–229 |
| 1I.5 | Customer statements | basic | u230–234, i24–27 |
| 1J.1 | Prepayments | intermediate | i90–100 |
| 1J.2 | Bills receivable: creating and accepting | advanced | u280–292 |
| 1J.3 | Bills receivable: remittance, risk, unpaid bills, accounting | advanced | u293–311 |
| 1K.1 | Revenue scheduling rules and revenue recognition | intermediate | u8, u264–279 |
| 1K.2 | Revenue policies and contingencies | advanced | i254–262 |
| 1L.1 | Credit Management: case folders and periodic reviews | advanced | u312–326 |
| 1L.2 | Credit profiles and scoring models | advanced | i263–280 |
| 1M.1 | Receivables to GL reconciliation and period close | intermediate | u235–240, u248–252 |
| 1M.2 | Aging, revaluation and projected gains and losses | intermediate | u241–247, u257 |
| 1M.3 | Customer account status, bad debt provision, account activity | intermediate | u253–256, u259–263 |
| 1M.4 | Reports and OTBI subject areas | intermediate | u215–219 |

## Configuration
| ID | Topic | Level | Main sources |
|---|---|---|---|
| 2A.1 | Receivables system options | intermediate | i36–46 |
| 2A.2 | Receivables activities, GL account source, document sequencing | intermediate | i9–14 |
| 2B.1 | Transaction types | intermediate | i68–72 |
| 2B.2 | Transaction sources and numbering | intermediate | i73, i74, i77–80 |
| 2B.3 | Memo lines and remit-to addresses | basic | i81–89 |
| 2C.1 | Payment terms and discounts | intermediate | i58–63 |
| 2D.1 | AutoAccounting | advanced | i64–67 |
| 2E.1 | Receipt sources, batch numbering and the shared service model | intermediate | i133, i174, i175 |
| 2F.1 | Funds capture: payment systems, transmission, process profiles | advanced | i176–193 |
| 2F.2 | Settlement, routing rules and payment codes | advanced | i194–204 |
| 2G.1 | Payment data security: encryption, PCI DSS, tokenization | advanced | i205–210 |
| 2H.1 | Bills receivable setup | advanced | i245–253 |
| 2I.1 | Receivables security: AR Manager, AR Specialist, Billing, Credit and Revenue roles | intermediate | oafrm job roles |

## What's New
| ID | Topic | Level |
|---|---|---|
| 3.1 | Receivables, billing and credit: 26A–26D, 27A upcoming | intermediate |

Totals: 63 topics (49 process, 13 configuration, 1 What's New).

## Scope decisions for approval
1. **Excluded: Collections.** It's covered in a separate guide, Using Collections, which isn't downloaded. It could be a later module.
2. **Excluded: Revenue Management (ASC 606 / IFRS 15 contracts).** It has its own guide. 1K covers only classic Receivables revenue scheduling and contingencies.
3. **Excluded: Channel Revenue Management claims** (u184–190). It needs Channel Revenue Management.
4. **Excluded: Multifund accounting** (i28–31). It's a public sector feature and can be added on request.
5. Credit Management (1L) is in, at advanced level.
