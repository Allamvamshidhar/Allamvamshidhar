// Accounting impact for Payables topics. Entries from the cited 26D fappp/faipp pages.
(function () {
const S = FFA.S, P = t => S('fappp', t), I = t => S('faipp', t), acc = FFA.acc, je = FFA.je;
const SRC = { ev: P('How Invoices and Payments Are Accounted'), xcur: P('How Cross-Currency Payments Are Accounted'), void: P('What happens if I void a payment?'),
  can: P('What happens if I cancel an invoice?'), pp: P('Prepayments'), close: P('Considerations for Closing a Payables Period'), sweep: P('Payables Unaccounted Transactions and Sweep Report'),
  holds: P('Invoice Holds and Releases'), val: P('How Invoices Are Validated'), opt: I('Guidelines for Payment Accounting Options'), dist: I('Default Distributions'), off: I('Automatic Offsets'),
  fa: S('faalm', 'Review Journal Entries for Addition Transactions'), ca: S('fawde', 'How Accounting Entries for Cash Advances Are Distributed') };
const pay = c => je([['At payment issue', `DR Liability, CR Cash ${c('opt')}`], ['At payment clearing', `Nothing at issue; DR Liability, CR Cash when it clears ${c('opt')}`],
  ['At issue and clearing', `Issue: DR Liability, CR Cash Clearing. Clearing: DR Cash Clearing, CR Cash ${c('opt')}`]]);

acc('ap-1a-2', SRC, c => `<p>Distributions are what get accounted. Each invoice distribution debits its account (expense, asset clearing, and so on) and the invoice credits Liability ${c('xcur')}. Installments drive payment, not accounting. Without automatic offsets an invoice has a single liability line ${c('off')}.</p><p>Walk it in the <a href="#flow--ap-invoice-to-payment">Payables Flow lab</a>.</p>`);
acc('ap-1c-3', SRC, c => je([['Item line', `DR the distribution account (for example Expense), CR Liability ${c('xcur')}`], ['Freight / Miscellaneous', `DR the Freight or Miscellaneous default distribution; if none, prorated across item lines ${c('dist')}`],
  ['Invoice canceled', `All distributions are reversed ${c('can')}`]]));
acc('ap-1c-5', SRC, c => `<p>Freight and miscellaneous lines go to the Freight and Miscellaneous default distributions in common options. If those are blank, the charge is prorated across the invoice's item lines ${c('dist')}.</p>`);
acc('ap-1c-7', SRC, c => je([['Payment with a discount taken', `DR Liability (full amount), CR Cash (net), CR Discount Taken ${c('dist')}`]]) + `<p>Discount Taken defaults from common options when the Discount Allocation Method is Single distribution ${c('dist')}.</p>`);
acc('ap-1c-14', SRC, c => je([['Payables invoice for an asset', `DR Asset Clearing, CR Liability ${c('fa')}`], ['Assets adds the asset', `DR Asset Cost, CR Asset Clearing ${c('fa')}`]]) + `<p>A zero Asset Clearing balance means every capital invoice became an asset. See the <a href="#flow--fa-invoice-to-retirement">Fixed Assets Flow lab</a>.</p>`);
acc('ap-1c-16', SRC, c => `<p>Cash advances and expense reports from Expenses reach Payables as payment requests. A cash advance debits Cash Advance Clearing and credits Employee Liability ${c('ca')}.</p>`);
acc('ap-1d-1', SRC, c => `<p>An invoice must be validated before it can be accounted or paid ${c('val')}. Invoice accounting is recorded under the Invoice Validated event type ${c('ev')}.</p>`);
acc('ap-1d-3', SRC, c => `<p>Each hold name says whether accounting is allowed. A hold that doesn't allow accounting must be released before the invoice can be accounted ${c('holds')}. Holds stop payment; whether they stop accounting depends on that setting.</p>`);
acc('ap-1d-4', SRC, c => `<p>An account hold (invalid distribution account) prevents both payment and accounting until the account is fixed ${c('holds')}.</p>`);
acc('ap-1f-3', SRC, c => pay(c) + `<p>Voiding reverses the payment accounting, including realized gains or losses ${c('void')}. Payment events include Payment Created, Payment Canceled and Payment Cleared ${c('ev')}.</p>`);
acc('ap-1f-6', SRC, c => `<p>Cross-currency payments relieve Liability in the invoice currency and credit Cash or Cash Clearing in the payment currency. Oracle's example: a 100 GBP invoice at 1.75 (175 USD) paid as 125 EUR at 1.45 (181.25 USD) gives DR Liability 175, CR Cash Clearing 181.25, DR Loss 6.25 ${c('xcur')}.</p>`);
acc('ap-1g-3', SRC, c => pay(c) + `<p>Decide once: Oracle warns that changing the option after implementation leaves accounting stuck; create a new business unit instead ${c('opt')}.</p>`);
acc('ap-2c-1', SRC, c => pay(c));
acc('ap-1h-1', SRC, c => `<p>Close needs every period transaction accounted and transferred to GL ${c('close')}. Sweep doesn't create entries: it changes the accounting date of unaccounted transactions to the first date of the period you pick, so they're accounted there ${c('sweep')}. Transactions accounted with errors aren't swept ${c('close')}.</p>`);
acc('ap-2a-1', SRC, c => `<p>Common options supply the default accounts: Liability, Prepayment, Bill Payable, Conversion Rate Variance Gain and Loss, Discount Taken, Miscellaneous, Freight, Prepayment Tax Difference ${c('dist')}. Automatic offsets balance entries by primary balancing segment or by all segments except natural account ${c('off')}.</p>`);
acc('ap-2b-3', SRC, c => `<p>With Discount Allocation Method = Single distribution, discounts taken go to the Discount Taken account from common options ${c('dist')}.</p>`);
acc('ap-1c-10', SRC, c => `<p>Each recurring invoice is accounted like any standard invoice: DR the distribution account, CR Liability ${c('xcur')}.</p>`);
})();
