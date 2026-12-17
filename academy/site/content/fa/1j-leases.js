// Section 1J (Leases): fa-1j-1, fa-1j-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  ov: A('Overview of Asset Leases'),
  cr: A('Create a Leased Asset'),
  cl: A('Guidelines for Classifying Leases'),
  mo: A('Guidelines for Calculating Monthly Lease Interest for Nonmonthly Lease Payments'),
  rc: A('Reporting Currency Conversion for Asset Leases'),
  imp: A('How Fixed Asset Lease Import Data Is Processed'),
  inv: A('Generate Lease Payment Invoices'),
  term: A('Lease Termination'),
  tl: A('Terminate a Lease'),
  liab: A('How Lease Liability on Terminated Leases Is Calculated'),
};

FFA.topics['fa-1j-1'] = T(['ov', 'cr', 'cl', 'mo', 'rc', 'imp'], c => ({
  learn: `<ul><li>Why leases are tracked in Assets under IFRS 16 and ASC 842.</li><li>How a lease becomes a [[Finance lease|finance lease]] or an operating lease.</li><li>Creating a lease, its schedules, and the periodic interest and expense run.</li></ul>`,
  usecases: `<ul><li>Vision US leases a company car for 60 months.</li><li>Vision Gulf leases office space with quarterly payments but wants monthly interest.</li><li>Vision India loads 300 existing leases at go-live.</li></ul>`,
  concept: `<p>Assets creates leases, calculates the lease liability and the cost to capitalize, and adds the right-of-use asset to the book. It then charges depreciation and interest (finance) or a single lease expense (operating), and generates lease invoices for Payables. It supports IFRS 16 and FASB Topic 842${c('ov')}.</p>
    <p><b>Classification.</b> A lease is a finance lease if any of these is set${c('ov')}${c('cl')}:</p>
    <ul><li>Exercise Options = Purchase.</li><li>Major lease term: 75% or more of remaining economic life.</li><li>Substantial present value: 90% or more of fair value.</li><li>Ownership transfer.</li><li>Specialized asset.</li></ul><p>Otherwise it is an operating lease.</p>
    <p><b>Schedules</b> are lease-level (one schedule split across assets) or asset-level (each asset its own)${c('ov')}.</p>
    <ul><li>Recurring payment types: periodic and variable.</li><li>One-time payment types: initial direct cost, advance payment, purchase price, residual value and termination penalty.</li><li>Each payment can be excluded from the liability or from the cost.</li></ul>`,
  process: `<ol><li>Manage Leases > Create. Enter the lease number, description, category, Payables business unit, lessor and site, start date, payment frequency and payment option (for example In arrears)${c('cr')}.</li>
    <li>Under Financial Terms, enter the book, noncancelable term and classification checkboxes${c('cr')}.</li>
    <li>Enter Recurring Payments (periodic amount and interest rate) and One Time Payments, such as an initial direct cost excluded from liability${c('cr')}.</li>
    <li>Click Generate Schedules. On Pending Transactions, review the Amortization Schedule and Submit${c('cr')}.</li>
    <li>Complete the source line (queue Post, location) and post from Additions > Ready to Post > Post All${c('cr')}.</li>
    <li>Each period: Depreciation infotile > Calculate Depreciation > Calculate Lease Expenses${c('cr')}.</li>
    <li>For bulk loads, use the Fixed Asset Lease Import template with tabs FA_LEASES_INT, FA_LEASE_BOOKS_INT and FA_LEASE_SCHEDULES_INT. Then run Import Asset Leases${c('imp')}.</li></ol>`,
  accounting: `<p><b>Finance lease:</b> interest and depreciation are separate. Interest is added to the liability on the interest due date, and the payment reduces it. Oracle's example: interest 175 and payment 1,000${c('cl')}.</p>
    <table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr><tr><td>Lease interest expense</td><td>175</td><td></td></tr><tr><td>Lease liability</td><td></td><td>175</td></tr><tr><td>Lease liability</td><td>1,000</td><td></td></tr><tr><td>Lease clearing</td><td></td><td>1,000</td></tr></table>
    <p>The lease invoice debits lease clearing and credits the supplier liability. Paying it clears the supplier liability${c('cl')}.</p>
    <p><b>Operating lease:</b> a single straight-line lease expense. Assets doesn't depreciate it. Oracle's example: expense 1,200 = 900 interest to the liability + 300 to the depreciation reserve${c('cl')}.</p>
    <p>The expense and interest accounts take every segment except the natural account from the assignment's depreciation expense account. The natural account comes from the category${c('cl')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Payment Option</td><td>For example In arrears${c('cr')}</td></tr>
    <tr><td>Noncancelable Term</td><td>Lease term in months${c('cr')}</td></tr>
    <tr><td>Interest Due Date</td><td>Interest or operating expense is recognized in this period. Required unless Exclude from Liability is on${c('ov')}</td></tr>
    <tr><td>Interest Rate</td><td>Periodic lease payment only; one rate for all payments${c('ov')}</td></tr>
    <tr><td>Calculate monthly accrued interest</td><td>Spreads quarterly, half-year or annual interest evenly over the months${c('mo')}</td></tr>
    <tr><td>Allow leased assets (book)</td><td>Needed on the corporate book; also needed for lease reporting currencies${c('rc')}</td></tr></table>`,
  flow: [['Create lease', 'Terms and payments'], ['Generate Schedules', 'Amortization schedule'], ['Submit and post', 'Right-of-use asset added'], ['Calculate Lease Expenses', 'Interest or lease expense'], ['Generate invoices', 'To Payables (1J.2)']],
  example: `<p>Vision US creates a 60-month car lease with 1,000 monthly payments in arrears at 5%. It ticks Major lease term, so the lease is Finance. It adds an 800 initial direct cost excluded from liability, then generates schedules, submits and posts. Each month it runs Calculate Lease Expenses${c('cr')}.</p>`,
  gotchas: `<ul><li>You can't close the period until lease interest and expense are calculated for every lease asset in the book${c('cl')}.</li>
    <li>A transaction after operating lease expense is calculated rolls that expense back; rerun the process${c('cl')}.</li>
    <li>Backdated operating leases get no catch-up expense. Enter the opening reserve manually when you add the asset, or before closing that period${c('cl')}.</li>
    <li>Editing an asset-level schedule directly makes the lease-level schedule inactive${c('ov')}.</li>
    <li>Without Calculate monthly accrued interest, a quarterly lease has no interest in the first two months of the quarter. If you need monthly provisioning and don't use that option, create a monthly recurring journal in GL${c('mo')}${c('cl')}.</li>
    <li>Leased assets can't be transferred to another book (see 1E.2).</li></ul>`,
  reports: `<p>Asset inquiry shows periodic, year-to-date and adjustment interest and the liability balance${c('cl')}. With reporting currencies, right-of-use balances convert at historical rates and liabilities at current rates${c('rc')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Any one finance criterion makes it a finance lease.</li><li>Finance: depreciation + interest. Operating: one straight-line expense, no depreciation.</li><li>Calculate Lease Expenses must run before the period closes.</li></ul>`,
}));

FFA.topics['fa-1j-2'] = T(['ov', 'inv', 'cl', 'term', 'tl', 'liab'], c => ({
  learn: `<ul><li>Generating lease payment invoices and sending them to Payables.</li><li>Terminating a lease early or at term end.</li><li>How the liability retired and the gain or loss are calculated.</li></ul>`,
  usecases: `<ul><li>Vision US sends this month's lease invoices to Payables.</li><li>Vision Gulf ends an office lease two years early and pays a penalty.</li></ul>`,
  concept: `<p>Assets generates lease payment invoices using the lease clearing account as the distribution. Payables imports them with source Assets, then validates, approves, accounts and pays them${c('cl')}${c('ov')}.</p>
    <p>A lease can be terminated at any time, whole or for specific assets. Early termination removes the right-of-use asset and liability, and the difference is the gain or loss. At term end both are already zero${c('term')}.</p>`,
  process: `<p><b>Invoices</b>${c('inv')}</p><ol><li>On Manage Leases, click Generate Invoices.</li><li>Select the book and period, plus optional invoice date range, lease number range and lessor.</li><li>Choose whether to transfer, then Submit.</li><li>In Payables, run Import Payables Invoices with source Assets${c('cl')}.</li></ol>
    <p><b>Termination</b>${c('tl')}</p><ol><li>Manage Leases > Leases tab > Actions > Terminate.</li><li>Enter a Termination Date on every active periodic payment row. It must be in the current open period.</li><li>Set Period End Liability.</li><li>Add a Termination payment one-time row with the penalty.</li><li>Generate Schedules.</li><li>Actions > Review Termination. Check Cost, Liability, NBV, New Cost, New Liability and Gain or Loss, then Submit.</li><li>Retirements infotile > Transactions: review the draft retirement and Submit it.</li></ol>`,
  accounting: `<p><b>Liability retired</b>${c('liab')}:</p><ul><li>Period End Liability = Yes: start-of-period liability − principal reduction for this period's payments − increase in termination penalty.</li><li>Period End Liability = No: start-of-period liability − termination penalty due this period.</li></ul>
    <p><b>Gain or loss</b> = cost − depreciation reserve − impairment reserve − liability retired. The reserve uses the category's default retirement convention${c('liab')}.</p>
    <p>Oracle's sample retirement entry${c('liab')}:</p>
    <table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr><tr><td>Depreciation reserve</td><td>800</td><td></td></tr><tr><td>Impairment reserve</td><td>200</td><td></td></tr><tr><td>Lease liability</td><td>1,100</td><td></td></tr><tr><td>Asset cost</td><td></td><td>2,000</td></tr><tr><td>Gain on leased asset</td><td></td><td>100</td></tr></table>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>To Invoice Date</td><td>Defaults to the last day of the period${c('inv')}</td></tr>
    <tr><td>Transfer invoices</td><td>Whether to send them to Payables now${c('inv')}</td></tr>
    <tr><td>Period End Liability</td><td>Yes: effective at period end. No: effective at period start${c('liab')}</td></tr>
    <tr><td>Termination payment</td><td>One-time payment type for the penalty${c('tl')}</td></tr></table>`,
  flow: [['Generate Invoices', 'Lease clearing distribution'], ['Payables import', 'Source Assets'], ['Terminate', 'Date, penalty, schedules'], ['Review Termination', 'Gain or loss'], ['Draft retirement', 'Review and submit']],
  example: `<p>Oracle's example: a five-year finance lease at 6.33% with a liability of 250,000. Year 1 interest is 15,825 and depreciation 50,000. At term end the asset is 0 and the liability 60,190. Terminating with Period End Liability = Yes gives no gain or loss. With a 6,000 penalty instead of 5,000, the extra 1,000 is booked to gain or loss${c('liab')}.</p>`,
  gotchas: `<ul><li>A lease termination can't be rolled back, and the leased asset retirement can't be reinstated${c('term')}.</li>
    <li>Terminating one asset makes the lease-level schedule inactive${c('term')}.</li>
    <li>If Review Termination is wrong, update the termination, Generate Schedules again and recheck${c('tl')}.</li></ul>`,
  reports: `<p>The Review Termination page shows the cost, liability, NBV and gain or loss before you submit${c('tl')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Lease invoices go via lease clearing to Payables.</li><li>Terminate → Review Termination → submit the draft retirement.</li><li>Terminations can't be undone.</li></ul>`,
}));
})();
