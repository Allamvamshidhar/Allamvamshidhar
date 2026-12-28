# Prompt for the Claude session connected to Chrome: screenshot batch 1 (dashboards and work areas)

Copy everything below the line into the Claude session on your computer that has Claude in Chrome connected. Before you paste it:

- Sign in to the Oracle Fusion **test instance** in Chrome yourself, and leave that tab open.
- Don't put the password in the prompt.

---

You are capturing screenshots of Oracle Fusion Cloud Financials pages for a training course. Use Claude in Chrome. I'm already signed in to our test instance in an open Chrome tab: use that tab, or open a new tab on the same instance URL.

## Rules
- Test instance only. Don't open any other site.
- View pages only. Don't click Save, Submit, Post, Approve, Delete, or anything that changes data. Close any dialog that offers one with Cancel.
- Don't type or read any password. If the session expires, stop and ask me to sign in again.
- If a page isn't available (no menu entry, no access, or an error), note it and move on. Don't change setup to make it appear.
- Before each screenshot:
  - Wait for the page to finish loading: no spinners, and infolets and tiles showing numbers.
  - Use a browser window at least 1366 px wide, at 100% zoom.
  - Close the Navigator, help panels and notification popups.

## Save the files
- Save each screenshot as a PNG in a folder named `ffa-shots-batch1` on my Desktop. If your tools can't write an image file directly, tell me which option works: a GIF export with gif_creator, or something else. Don't skip the save.
- File name: `<code>__<short-page-name>.png`, for example `gl-1c-13__general-accounting-dashboard.png`. Use the codes in the table below.
- If a page needs scrolling to show everything that matters, take a second shot named `..._2.png`.
- Also write `ffa-shots-batch1/shots.csv` with these columns: file, code, page title as shown on screen, navigation path you used, notes (what was missing or unavailable).
- Don't redact anything. Don't upload or commit the files anywhere. I will upload the folder to the course session myself, and redaction is done there.

## Pages (batch 1: dashboards and work areas)

| Code | Page to capture | Where to find it |
|---|---|---|
| fb-0-3 | Home page (springboard with tabs) and the Navigator menu opened | Home page; then the Navigator (≡) icon. Take one shot of each |
| gl-1c-13 | General Accounting Dashboard with its infolets | Navigator › General Accounting › General Accounting Dashboard |
| gl-1c-3 | Close Monitor | Navigator › General Accounting › Close Monitor (or Period Close › Close Monitor) |
| gl-1h-4 | Financial Reporting Center | Navigator › General Accounting › Financial Reporting Center |
| ap-1c-2 | Payables Invoices landing page with infotiles | Navigator › Payables › Invoices |
| ap-payments | Payables Payments landing page | Navigator › Payables › Payments |
| ar-billing | Receivables Billing work area | Navigator › Receivables › Billing |
| ar-receipts | Receivables Accounts Receivable / Receipts work area | Navigator › Receivables › Accounts Receivable |
| cm-1f-3 | Cash Management dashboard; also Cash Balances if available | Navigator › Cash Management › Cash Balances, and the Bank Statements and Reconciliation landing page |
| fa-1a-1 | Assets landing page with infotiles and the watchlist | Navigator › Fixed Assets › Assets |
| bc-1d-2 | Budgetary Control budget monitor | Navigator › Budgetary Control (if enabled) |
| co-1a-1 | Collections work area / dashboard | Navigator › Receivables › Collections |
| la-1e-2 | Lease Accounting dashboard | Navigator › Lease Accounting (if enabled) |
| ex | Expenses work area | Navigator › Me › Expenses, or Navigator › Expenses |
| rm | Revenue Management landing page | Navigator › Revenue Management (if enabled) |

The menu group names above can differ slightly in our release. Use the closest match, and record the path you actually used in shots.csv.

## When you finish
Reply with:
- how many files were saved, and the folder path
- the pages that weren't available, and why
- anything on screen that looked odd (errors or empty tiles)
