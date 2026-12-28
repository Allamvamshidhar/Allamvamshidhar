# Test checklist: lines tagged ⚠ Unverified — field knowledge

Run these in a **test instance only**, never in production. Some steps create, void or reverse transactions.
Each row has an ID (the page in the app: topic, insight, error or scenario), the claim, how to test it and the expected result.
Fill in **Result** with Pass, Fail (with what you saw) or N/A (feature not enabled in your instance).
When a row passes, its tag comes off. When it fails, the text is corrected to match what you saw.

Content updated from Part A results on 24 Dec 2026: passing and noted rows now say "✓ Checked in a test instance (Dec 2026)". Rows 7, 9 and 21 are still to run.

Part A covers behaviour you test in the instance (37 rows). Part B covers screen labels and setup pages (11). Part C covers security roles (4). Part D is advice and judgement calls (16). Part D can't pass or fail; it gets reworded as "Practice tip" unless you disagree.

## A. Behaviour to test in the instance

| # | ID | Claim | How to test | Expected | Result |
|---|---|---|---|---|---|
| 1 | gl-1b-2 | New journal batch defaults to the latest open period | Journals › Create Journal; look at Accounting Period before changing it | Latest open period | Pass (23 Dec 2026) |
| 2 | gl-1b-2 | Journal currency defaults to the ledger currency | Same page; look at Currency | Ledger currency (e.g. INR for an India ledger) | Pass (23 Dec 2026) |
| 3 | gl-1b-2 | Copied journals use source AutoCopy, and approval rules that only name Manual don't catch them | Copy a journal that needs approval; check its source and whether it routes for approval | Source = AutoCopy; routes only if a rule covers AutoCopy | Part tested (23 Dec 2026): copy's source = AutoCopy. Approval routing not tested, journal approval is off in this ledger |
| 4 | gl-1b-3 | "Require manually entered journals balance by currency" is Off by default on a primary ledger | Specify Ledger Options › Journal Processing on a new or untouched primary ledger | Off | Part tested (23 Dec 2026): Off, but on an already configured ledger, so the default isn't proven |
| 5 | gl-1b-3 | "Limit a journal to a single currency" is Off by default | Same page, Entry section | Off | Part tested (23 Dec 2026): Off, but on an already configured ledger, so the default isn't proven |
| 6 | gl-1b-11 | Unposted journals (Incomplete and similar) can be deleted with Delete in Batch Actions | Create a journal, save without completing, open Batch Actions | Delete is available and works | Pass (23 Dec 2026): Incomplete batches deleted with Batch Actions › Delete |
| 7 | gl-1b-11 | Approved-but-unposted journals can be deleted | Approve a journal, don't post, try Delete | Delete is available | |
| 8 | gl-1c-1 | A Closed GL period can be reopened | Close a test period, then reopen it | Reopen works | Pass (23 Dec 2026): period closed, then reopened with Open Period |
| 9 | gl-1c-1 | A Permanently Closed period can't be reopened | In a throwaway ledger only: permanently close a period, try to reopen | Not possible | |
| 10 | gl-1c-1 | Never Opened, Closed and Permanently Closed periods allow neither entry nor posting | Try to save and to post a journal in each status | Both blocked | Part tested (23 Dec 2026): in a Closed period, Save is blocked with GL-780452, although the period list still offers the closed period. Posting, Never Opened and Permanently Closed not tested |
| 11 | cm-1c-4 | An external bank charge transaction is accounted Dr bank charges, Cr cash | Import or create a bank charge external transaction, reconcile it, run Create Accounting, view the journal | Dr offset (bank charges), Cr cash | Pass (24 Dec 2026, draft accounting): a reconciled external Fee transaction posts Dr bank charges (offset) / Cr cash |
| 12 | cm-1e-1 | A bank account transfer is accounted Dr cash (to account), Cr cash (from account), through any offset | Create a transfer, reconcile both sides, Create Accounting, view journals | Dr to-account cash, Cr from-account cash | Pass (23 Dec 2026, existing entries): two entries through one offset account: Dr offset / Cr from-account cash, and Dr to-account cash / Cr offset |
| 13 | xs-1-1 | Unreconciling a cleared payment returns it from Cleared; check the exact action and resulting status | Reconcile a test payment, then unreconcile it in Cash Management; check the payment status in Payables | Note the action name and status | Pass (24 Dec 2026): action is Unreconcile (Manual Reconciliation, Reconciled tab). Payment went from Cleared / Reconciled Yes back to Negotiable / Reconciled No in Manage Payments |
| 14 | xs-1-2 | A payment void is dated by the void accounting date, which must be in an open Payables period; the original period isn't reopened | Void a payment from a closed prior period with today's date; run Create Accounting | Reversal in the current open period | Part tested (23 Dec 2026, existing entries): void of a 15 Apr payment is accounted on 19 Apr, Dr Cash / Cr Liability. No void across a closed period found |
| 15 | xs-1-3 | Paying an invoice and its credit memo together in a payment process request nets them to a zero payment | Select both in one PPR | One zero-amount payment; both fully paid | Fail as worded, needs a condition (24 Dec 2026): the request grouped the invoice and credit memo into one 0.00 payment, then rejected it and terminated ("The disbursement bank account doesn't allow payments of amount zero"), so neither was paid. Works only if the bank account allows zero-amount payments; not retested with that setting on |
| 16 | xs-1-4, xs-1-5 | Duplicate invoice and prepayment scenarios: the journal lines follow the standard Payables pattern shown | Repeat the scenario steps; compare the journals with the page | Same lines (your account names may differ) | Part tested (23 Dec 2026, existing entries): credit memo Dr Liability / Cr Expense (plus Cr recoverable tax); supplier refund Dr Cash / Cr Liability; prepayment application Dr Liability / Cr Prepaid. Full scenarios not run |
| 17 | xs-2-1 | The reversal category for an insufficient-funds cheque depends on the categories your setup offers; with a posted chargeback, a debit memo reversal is needed | Reverse a test receipt; open the category list. Try a standard reversal on a receipt with a chargeback | Note the categories; standard reversal blocked with a chargeback | Part tested (23 Dec 2026): categories offered: Credit card chargeback reversal, Nonsufficient funds, Reverse payment, Stop payment. Standard reversal with Nonsufficient funds works. Receipt with a chargeback not tested |
| 18 | xs-2-1 | Manual unreconcile of a deposit line and a receipt | Reconcile, then unreconcile in Cash Management | Note the action name | Part tested (24 Dec 2026): the action is the Unreconcile button on Manual Reconciliation › Reconciled; it unmatches the whole group with no confirmation prompt. Tested on a statement line and an external transaction, not a receipt |
| 19 | xs-2-2 | Customer refund journal lines (accounts come from receivables activities) | Run the overpayment and refund scenario; view the journals | Lines as on the page | Not testable here (24 Dec 2026): Issue Refund on a cleared receipt with unapplied cash stops with AR-856536, no active Receivables activity for refunds is defined |
| 20 | xs-2-3 | Netting pays the netted Payables invoices and settles the Receivables transactions; clearing entries come from the netting setup | Run a netting settlement for one party; view invoices, transactions and journals | Invoices paid, transactions settled by those amounts | Pass, Receivables journal not seen (24 Dec 2026, existing settled settlement): the netted amount paid the Payables invoice (payment type Netting, Cleared; Dr Liability / Cr Cash on the netting bank account) and the same amount was applied to a Receivables invoice of the same party by a receipt on the AP/AR Netting method. The receipts had not been accounted, so their journal could not be viewed |
| 21 | xs-4-3 | The close order across modules on the page works in practice | Your own close calendar | Note any differences | |
| 22 | fa-1e-1 | An asset transfer reclassifies cost and reserve to the new assignment's accounts; later depreciation goes to the new expense account | Transfer an asset to another cost centre, run depreciation, view journals | Reclass lines; next depreciation to the new expense account | Pass (23 Dec 2026, draft accounting): transfer creates cost and reserve reclass lines; the next depreciation is charged to the new expense account. Here both sides of the reclass hit the same accounts, because the book's cost and reserve accounts don't carry the cost centre |
| 23 | fa-1h-1 | Capitalizing CIP moves the balance from the CIP cost account to the category's asset cost account | Capitalize a test CIP asset, Create Accounting, view journal | Dr asset cost, Cr CIP cost | Not testable here (23 Dec 2026): CIP asset refused with FA-645116, CIP accounts aren't defined for the category in the book |
| 24 | gl-1f-7 | Typical encumbrance journal lines shown | Reserve a requisition or PO under encumbrance accounting; view the encumbrance journal | Lines as on the page (account names may differ) | Not run (24 Dec 2026): no purchasing encumbrance entries exist to view; needs encumbrance accounting set up, whose current status was not checked |
| 25 | gl-1b-17 | The predefined encumbrance types include Commitment and Obligation | Manage Encumbrance Types | Both listed | Pass (23 Dec 2026): Commitment, Obligation and Invoice Oracle listed |
| 26 | sla-1b-3 | A segment rule with a condition on one business unit replaces the cost centre only for that business unit; which business unit source is available depends on the event class | In a test accounting method, add the rule; account one transaction from each of two business units | Changed for one BU only | Not run (24 Dec 2026): needs a test accounting method assigned to a spare ledger; changing the method on a shared ledger would affect all its accounting |
| 27 | sla-1b-8 | The journal uses the Transaction Account Builder account only if the journal line rule's account rule takes the distribution account source | Compare two account rules on a test event | Matches the page | Not run (24 Dec 2026): same reason as sla-1b-3, needs a test accounting method on a spare ledger |
| 28 | ap-1c-8 | Applying a prepayment adds prepayment application distributions; the prepaid asset moves against the liability | Pay a prepayment, apply it to an invoice, view distributions and journals | As on the page | Part tested (23 Dec 2026, existing entries): application Dr Liability / Cr Prepaid; unapplication is the reverse. Distributions not viewed |
| 29 | trick-cm-mark-reviewed | How to undo Mark Reviewed when a correction is needed | Mark a statement reviewed, then look for an undo action | Note what exists | Noted (24 Dec 2026): Actions › Unmark on the Complete tab clears Mark Reviewed; tested both ways |
| 30 | ins-gl-import-purge | After purge, an empty entry left on Import Errors needs Support | Fail a journal import, purge without fixing, check Import Errors | Note whether you can clear it | Not run (24 Dec 2026): Import Errors was empty, and making a failed import needs a file upload; the purge also deletes data |
| 31 | ins-gl-clearing-manual-auto | Automatic clearing reconciliation leaves lines without matching references for manual | Run auto reconciliation with one unreferenced line | That line stays unreconciled | Not testable here (24 Dec 2026): the Reconciliation Type list is empty, so no clearing account reconciliation is set up |
| 32 | ins-gl-period-naming | Period naming format is hard to change once periods exist | Try to change the format on a calendar with periods | Note whether it's allowed | Noted (23 Dec 2026): Format list is editable on a calendar with periods; names of open and future-enterable periods are locked, later ones editable. Saving a change not tested |
| 33 | ins-fa-change-category | Category change after depreciation has run | Change category on a depreciated asset; view journals | Note the catch-up entries | Noted (23 Dec 2026, draft accounting): cost and accumulated depreciation move from the old category's accounts to the new one's. No catch-up depreciation (the asset kept its method and life); the next depreciation uses the new category's accounts |
| 34 | ins-ap-reverse-dist | Matched lines must be corrected through the match; taxed lines through tax | Try reversing a distribution on a matched line and a tax line | Blocked or redirected | Part tested (24 Dec 2026): Reverse on a validated recoverable tax distribution is refused ("This invoice action isn't applicable for the invoice distribution in its current state"); Adjust Tax Recovery is offered separately. PO-matched line not tested |
| 35 | ins-ar-relationships | Without a customer relationship (or the option), cross-account receipt application is refused | Apply a receipt to an unrelated customer's invoice | Refused | Pass (23 Dec 2026): in Add Open Receivables an unrelated customer's invoice is never found, while the receipt customer's own invoice is |
| 36 | ins-ar-autoapply-invalid | Lockbox applies the valid parts of a receipt with one bad invoice number | Lockbox file with one valid and one invalid number, Post Partial Amount as Unapplied on | Valid part applied, rest unapplied | Not run (24 Dec 2026): Lockbox Transmission History is empty; needs a lockbox and a bank file to upload |
| 37 | ins-ar-remit-bank-seq | A wrong remittance bank is fixed by reversing and re-entering the receipt | Try to change the remittance bank on a remitted receipt | Not editable; reversal needed | Pass (23 Dec 2026): remittance bank name, branch and account are read-only on a cleared receipt (the receipt class cleared it on creation; Remitted status not tested) |

## B. Screen labels and setup pages

| # | ID | Claim | How to test | Expected | Result |
|---|---|---|---|---|---|
| 38 | gl-1b-8 | The journal source checkbox for approval is labelled "Require Journal Approval" | Manage Journal Sources › open a source | Exact label | |
| 39 | ap-2g-2 | Tabs and fields on Create Payment Process Profile | Open the page; list the tabs | List of tabs | |
| 40 | ap-2f-2 | The 1000 threshold Oracle states has no currency; check it for INR and AED business units | Find the setting on the page named in the topic; check how it applies in an INR business unit | Note behaviour | |
| 41 | cm-payment-method-not-for-cm | A payment method is missing for an ad hoc payment because of its Cash Management usage rules, transaction type, or defaulting priority | Disable the Cash Management usage on a test method; try an ad hoc payment | Method not offered | |
| 42 | ins-ar-billplan-revenue | For deferred revenue, invoice through AutoInvoice or Revenue Management instead of a bill plan | Check the bill plan for a revenue rule field | None found | |
| 43 | ins-ar-billplan-inactive | Changing plan dates is the way to skip periods for good | Inactivate, change dates, reactivate | No catch-up invoices | |
| 44 | ins-ar-recon-scope | Secondary and cash-basis ledgers are reconciled with account analysis reports | Run account analysis for a secondary ledger | Report runs and is usable | |
| 45 | ins-ex-audit-rule-edit | End-date an audit rule and create a new one when expenses exist in its range | Manage Expense Report Audit Rules | Allowed | |
| 46 | ins-ar-print-templates | A copied print template survives updates | Check after the next update | Copy unchanged | |
| 47 | ins-tx-two-workbooks | Load common tax setup before organization setup | Upload the implementation workbook first in a test regime | Note any dependency errors | |
| 48 | ins-gl-future-segment, ins-gl-coa-frozen | A segment can't be added to a chart of accounts in use | Try on Manage Chart of Accounts Structures | Not allowed | |

## C. Security roles (Security Console or Security Reference)

| # | ID | Claim | How to test | Expected | Result |
|---|---|---|---|---|---|
| 49 | gl-2h-3 | A GL job role with no data access set shows no ledger data | Give a test user a GL role and no data access set; open Journals | No ledger data | |
| 50 | ap-2i-1 | Some roles inherit both invoice and payment duties | Security Console › role hierarchy for the AP roles named in the topic | Note which roles have both | |
| 51 | ar-2i-1 | The segregated AR roles split billing and receipts | Security Console › inherited duties | Split holds | |
| 52 | ins-ex-full-override | EXM_ALLOW_FULL_ACCT_OVERRIDE is wider than the Override Expense Account Allocation privilege | Test a user with each | Profile opens all segments | |

## D. Advice and judgement calls (not testable)

These are working practices, not facts about the software. Unless you object, they get reworded as "Practice tip" and the Unverified tag comes off.

| # | ID | Line |
|---|---|---|
| 53 | xs-1-1 | Agree the money flow before voiding a cleared cheque |
| 54 | xs-2-2, xs-1-5 | Exact accounts come from your SLA rules |
| 55 | fb-0-1 | Oracle ships four updates a year, A to D (you can confirm from the readiness site) |
| 56 | fb-0-2 | Redwood is the newer page design; some pages are still classic |
| 57 | fa-1n-2 | Close Assets before GL |
| 58 | ins-ap-stop-payment | Void and reissue once the bank confirms the stop |
| 59 | ins-ap-accrual-timing | Run the period-end accrual for expense items each month |
| 60 | ins-gl-cta-change | Plan retranslation for a quiet window |
| 61 | ins-gl-coa-frozen | Build a future-use segment at design time |
| 62 | ins-ar-lockbox-dup-numbers | Separate number ranges by source reduce duplicates |
| 63 | ins-ar-recon-variance | Raise variances with Oracle Support |
| 64 | ins-ap-discount-override | Changing terms is safer than overriding discounts |
| 65 | ins-ap-freight-tolerance | Control unexpected freight with approval rules |
| 66 | ins-ex-full-override | Prefer the narrower privilege |
| 67 | gl-1b-2 | Check your approval rules include AutoCopy |
| 68 | ins-ar-print-templates | Customize a copy, not the original |

## Part E: added 27 Dec 2026
| # | Line to test | Topic | How to test | Result |
|---|---|---|---|---|
| E1 | In a book with Divide Depreciation = Evenly and a daily prorate convention, the final period of life takes the remaining amount (e.g. 13,984.02 for March 2029 in the example) | fa-1d-4 | Add a 3-year straight-line asset in service on the first day of month 4 of the fiscal year; run depreciation through the last period (or use What-if analysis) and read the final period's amount | |

## Part F: Screenshots from the test instance (added 28 Dec 2026)
Same workflow as Part A: open each page in the test instance, check it, record the result, commit.

One difference: screenshots go to the **private** repository **Allamvamshidhar/fusion-academy-screenshots**, not here. This repository is public, and raw shots can show test-instance data.
- Instructions: `CLAUDE.md` in that repository.
- Batch 1: `requirements/batch-01-dashboards.md` (15 dashboards and work areas).
- Batch 2: `requirements/batch-02-priority1.md` (57 Basic topics).
- Record each page as ✓, or ✗ with the reason, in the batch file's Done column, and push to that repository's `main`.

The course session redacts and captions the shots, and the user approves them before they reach the course.
