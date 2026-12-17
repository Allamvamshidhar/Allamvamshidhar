// Section 2B (Transaction types, sources, memo lines, remit-to): ar-2b-1 to ar-2b-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  post: I('Options for Posted and Non-Posted Activities using Transaction Types'),
  nat: I('Natural Application and Overapplication'),
  ref: I('Guidelines for Transaction Type Reference Accounts'),
  order: I('How can I arrange the creation of transaction types?'),
  prelim: I('How can I use transaction types to review and update customer balances?'),
  num: I('Guidelines for Transaction Numbering'),
  sc: I('AutoInvoice and Sales Credit Information'),
  before: I('What do I create before creating transaction sources?'),
  cm: I('How can I manage credit memos with transaction sources?'),
  grp: I("What happens if I don't enter an AutoInvoice grouping rule?"),
  clr: I("What happens if I don't create a clearing account?"),
  mlrev: I('Revenue Accounts and Memo Lines'),
  ml: I('When do I use memo lines?'),
  taxml: I('How can I use tax memo lines?'),
  rta: I('How You Create a Remit-to Address'),
  rtuse: I('How can I use remit-to addresses?'),
  rtai: I('How does AutoInvoice validate remit-to addresses?'),
  rtdef: I('How can I define a default remit-to address?'),
  rtctry: I('Why did the country appear?'),
  rtver: I('Why do I verify the address?'),
};

FFA.topics['ar-2b-1'] = T(['post', 'nat', 'ref', 'order', 'prelim'], c => ({
  learn: `<ul><li>What Open Receivable and Post to GL do, and the useful combinations.</li><li>Natural application and overapplication.</li><li>Which reference accounts each class needs, and the order to create types.</li></ul>`,
  usecases: `<ul><li>Vision US loads open invoices at go-live that are already in the GL opening balance.</li><li>Vision India reviews sensitive debit memos before they hit customer balances.</li></ul>`,
  concept: `<p>A [[Transaction type|transaction type]] sets a transaction's class and behaviour. Open Receivable decides whether it updates customer balances, aging and collections; Post to GL decides whether it creates accounting${c('post')}.</p>
    <p>Natural Application Only allows applications that move the balance toward zero; Allow Overapplication lets you apply more than the balance and flip its sign${c('nat')}.</p>`,
  process: `<ol><li>Create types in this order: credit memo, invoice, debit memo, chargeback${c('order')}.</li>
    <li>Set Open Receivable, Post to GL and application options${c('post')}${c('nat')}.</li>
    <li>Enter reference accounts for the class${c('ref')}.</li>
    <li>Create the types before the transaction sources that default them${c('order')}.</li></ol>`,
  accounting: `<p>Reference accounts work with [[AutoAccounting|AutoAccounting]] to set a transaction's accounts${c('ref')}.</p>
    <table><tr><th>Account</th><th>Required for${c('ref')}</th></tr>
    <tr><td>Receivable</td><td>All types (Receivable Chargeback for chargebacks); not for credit memos if Invoice Accounting Used for Credit Memos is No</td></tr>
    <tr><td>Revenue, Freight</td><td>Unless the type doesn't allow freight; revenue not needed for credit memos under the same profile setting</td></tr>
    <tr><td>AutoInvoice Clearing</td><td>Invoice and debit memo types</td></tr>
    <tr><td>Tax</td><td>Invoice, credit memo, debit memo</td></tr>
    <tr><td>Unbilled Receivable (In Arrears), Unearned Revenue (In Advance)</td><td>Invoice and credit memo</td></tr></table>`,
  config: `<table><tr><th>Open Receivable / Post to GL</th><th>Use${c('post')}</th></tr>
    <tr><td>Yes / Yes</td><td>Normal transactions</td></tr>
    <tr><td>Yes / No</td><td>Go-live open items already in the GL opening balance: aged and collected, no accounting</td></tr>
    <tr><td>No / Yes</td><td>Accounting-only changes, such as rebilling to reclassify a GL account</td></tr>
    <tr><td>No / No</td><td>Void type: void a transaction with no activity that hasn't posted</td></tr></table>`,
  flow: [['Order', 'Credit memo → invoice → debit memo → chargeback'], ['Options', 'Open Receivable, Post to GL, application'], ['Accounts', 'Reference accounts by class'], ['Sources', 'Default the type on sources']],
  example: `<p>Vision India creates a Preliminary type with Open Receivable set to No for sensitive debit memos. After review it changes them to a Final type with Open Receivable Yes, and only then do they update customer balances${c('prelim')}.</p>`,
  gotchas: `<ul><li>To credit a fully paid invoice whose type allows natural application only, unapply the receipt first${c('nat')}.</li>
    <li>For AutoInvoice to evaluate credits against paid invoices for receipt handling, the invoice type must be natural application only; without Receipt Handling for Credits on the source, the credit waits in the interface${c('nat')}.</li>
    <li>Void and No/Yes activity doesn't appear on Review Customer Account Details${c('post')}.</li>
    <li>For late charges, create a Debit Memo type and an Invoice type with their own receivable and revenue accounts; these override AutoAccounting${c('order')}.</li></ul>`,
  reports: `<p>Open Receivable = No transactions appear in Other Accounting on the reconciliation report${c('post')}.</p>`,
  security: `<p>Transaction types are setup data, typically maintained by implementers.</p>`,
  takeaways: `<ul><li>Two switches, four combinations.</li><li>Create credit memo types first.</li></ul>`,
}));

FFA.topics['ar-2b-2'] = T(['num', 'sc', 'before', 'cm', 'grp', 'clr', 'ref'], c => ({
  learn: `<ul><li>What to create before transaction sources.</li><li>Numbering options and gapless numbering.</li><li>Grouping rules, clearing and sales credits for imported sources.</li></ul>`,
  usecases: `<ul><li>Vision India numbers credit memos separately from invoices.</li><li>Vision US imports billing lines with a clearing account for price differences.</li></ul>`,
  concept: `<p>A [[Transaction source|transaction source]] is Manual or Imported and controls numbering and defaults. Imported sources also control AutoInvoice behaviour${c('before')}${c('num')}.</p>`,
  process: `<ol><li>Create transaction types and credit memo sources first; Imported sources may also need the Invoice Transaction Flexfield, a grouping rule and a clearing account${c('before')}.</li>
    <li>Set numbering options${c('num')}.</li>
    <li>Set the Standard Transaction Type and Credit Transaction Source${c('before')}${c('cm')}.</li></ol>`,
  accounting: `<p>With Create clearing on, AutoInvoice puts any difference between the revenue amount and selling price × quantity into the AutoInvoice clearing account${c('before')}${c('ref')}.</p>`,
  config: `<table><tr><th>Option</th><th>Effect${c('num')}</th></tr>
    <tr><td>Automatic transaction numbering; Last Number</td><td>Numbers new transactions; enter 999 to start at 1000. The stored last number is approximate (caching)</td></tr>
    <tr><td>Copy document number to transaction number</td><td>Same number for both; enable with gapless sequences for gapless numbering</td></tr>
    <tr><td>Allow duplicate transaction numbers</td><td>Manual numbering only</td></tr>
    <tr><td>Credit Transaction Source</td><td>Number credit memos differently from the invoices they credit</td></tr></table>
    <table><tr><th>Require salesperson / Allow sales credits</th><th>Sales credits on import${c('sc')}</th></tr>
    <tr><td>Yes / Yes or Yes / No</td><td>Required</td></tr>
    <tr><td>No / Yes</td><td>Optional</td></tr>
    <tr><td>No / No</td><td>Ignored</td></tr></table>`,
  flow: [['Prepare', 'Types, credit sources, flexfield, grouping rule'], ['Numbering', 'Automatic, copy, duplicates'], ['Import options', 'Clearing, sales credits']],
  example: `<p>Vision India's invoice source uses a gapless document sequence with Copy document number to transaction number on, and a separate credit memo source so credit memos have their own series${c('num')}${c('cm')}.</p>`,
  gotchas: `<ul><li>With Create clearing on and no clearing account, AutoInvoice rejects lines where revenue ≠ selling price × quantity${c('clr')}.</li>
    <li>With no grouping rule on the source, AutoInvoice uses the bill-to site profile, then customer profile, then system options${c('grp')}.</li>
    <li>For approved credit memo requests larger than the invoice's open balance, use a manual credit memo source with Receipt Handling for Credits set to On Account${c('cm')}.</li>
    <li>Enable Copy transaction information flexfield to credit memo on manual credit memo sources to carry invoice references${c('cm')}.</li></ul>`,
  reports: `<p>Rejected lines appear in AutoInvoice errors${c('clr')}.</p>`,
  security: `<p>Sources are setup data, typically maintained by implementers.</p>`,
  takeaways: `<ul><li>Build credit memo sources before invoice sources.</li><li>Gapless needs a gapless sequence and copy-to-number.</li></ul>`,
}));

FFA.topics['ar-2b-3'] = T(['mlrev', 'ml', 'taxml', 'rta', 'rtuse', 'rtai', 'rtdef', 'rtctry', 'rtver'], c => ({
  learn: `<ul><li>When to use memo lines and tax memo lines.</li><li>How memo line revenue accounts feed AutoAccounting.</li><li>Creating and defaulting remit-to addresses.</li></ul>`,
  usecases: `<ul><li>Vision US bills consulting fees that aren't inventory items.</li><li>Vision Gulf sends all UAE customers to its Dubai remit-to address.</li></ul>`,
  concept: `<p>A [[Memo line|memo line]] describes a non-inventory charge, such as Consulting Services, on invoices, debit memos, on-account credits, debit memo reversals and chargebacks${c('ml')}.</p>
    <p>A [[Remit-to address|remit-to address]] tells customers where to send payment. It belongs to a [[Reference data set|reference data set]] and is defaulted to bill-to sites by country, state and postal code${c('rta')}${c('rtuse')}.</p>`,
  process: `<ol><li>Create memo lines, optionally with a revenue account${c('mlrev')}.</li>
    <li>Create the remit-to address in a set; the country defaults from system options${c('rta')}${c('rtctry')}.</li>
    <li>Add Receipt from Criteria: country, and optionally state and postal codes${c('rta')}${c('rtdef')}.</li>
    <li>Optionally verify the address${c('rtver')}.</li></ol>`,
  accounting: `<p>If AutoAccounting uses memo line, the memo line's revenue segments combine with the rest of AutoAccounting. Debit memos and on-account credit memos with memo lines credit the original item's revenue account; debit memo reversals and chargebacks use the original item's revenue flexfield${c('mlrev')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Where / effect${c('rta')}</th></tr>
    <tr><td>Print remit-to address</td><td>System options; prints on statements and dunning letters${c('rtuse')}</td></tr>
    <tr><td>Print home country</td><td>System options; prints the home country on addresses in it</td></tr>
    <tr><td>Default Country</td><td>System options; defaults on new remit-to addresses</td></tr>
    <tr><td>Remit-to Address Set</td><td>Common set or a business-unit set</td></tr>
    <tr><td>Receipt from Criteria</td><td>Country, State, Postal Code</td></tr></table>`,
  flow: [['Memo lines', 'Non-inventory charges'], ['Remit-to', 'Address in a set'], ['Criteria', 'Country, state, postal code'], ['Default', 'Transactions and statements']],
  example: `<p>Vision Gulf creates a remit-to address in its business-unit set with Receipt from Criteria country United Arab Emirates, so every UAE bill-to site defaults to it and AutoInvoice can import UAE invoices${c('rtdef')}${c('rtai')}.</p>`,
  gotchas: `<ul><li>Every transaction needs a remit-to address. Without a default, enter it first (Show More, Payment tab) before changing anything else${c('rta')}.</li>
    <li>AutoInvoice rejects invoices when it can't find a remit-to address${c('rtai')}.</li>
    <li>Tax memo lines need a tax setup that allows manual tax lines${c('taxml')}.</li>
    <li>Verify Address needs Trading Community Data Quality${c('rtver')}.</li></ul>`,
  reports: `<p>The remit-to address prints on statements and dunning letters when Print remit-to address is on${c('rtuse')}.</p>`,
  security: `<p>Remit-to sets follow reference data set sharing${c('rta')}.</p>`,
  takeaways: `<ul><li>Memo lines for non-inventory charges.</li><li>Default a remit-to address for every country you bill.</li></ul>`,
}));
})();
