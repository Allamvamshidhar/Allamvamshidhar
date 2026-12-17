// Section 1A (Receivables foundations): ar-1a-1 to ar-1a-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  ov: I('Overview of Oracle Receivables'),
  cfg: I('Simple Configuration to Operate Receivables'),
  rds: I('Reference Data Sets in Receivables'),
  letrx: U('What legal entity is assigned to a transaction?'),
  lercp: I('What legal entity is assigned to a receipt?'),
  sla: I('Predefined Receivables Data in Subledger Accounting'),
  evm: I('Receivables Accounting Event Model'),
  acc: U('Receivables Accrual Accounting Entries'),
};

FFA.topics['ar-1a-1'] = T(['ov', 'cfg'], c => ({
  learn: `<ul><li>The four Receivables work areas and what each one is for.</li><li>The seven setups that make Receivables operational.</li></ul>`,
  concept: `<p>Receivables handles day-to-day accounts receivable work from four work areas${c('ov')}:
    <ul><li><b>Billing</b>: incomplete transactions, pending adjustments, AutoInvoice import and errors, invoices, debit memos and credit memos, and customer records.</li>
    <li><b>Receivables Balances</b>: receipts (manual, lockbox, spreadsheet, automatic), applications, reversals, remittance batches, funds transfer errors, reconciliation to GL and period statuses.</li>
    <li><b>Revenue Management</b>: the Recognize Revenue process, revenue adjustments, contingencies and revenue policies.</li>
    <li><b>Credit Management</b>: credit profiles, credit reviews, scoring models and case folder templates.</li></ul>
    All four give access to creating accounting and reviewing journal entries${c('ov')}.</p>`,
  process: `<p>Oracle lists seven setups, done in this order, for an operational [[Business unit|business unit]]${c('cfg')}:</p>
    <ol><li>Set Receivables System Options</li><li>Define Receivables Activities</li><li>Define AutoAccounting Rules</li><li>Define Receipt Classes and Methods</li>
    <li>Define Remit-to Addresses</li><li>Define Approval Limits</li><li>Define Statement Cycles</li></ol>
    <p>Everything else is optional or predefined${c('cfg')}. If you're moving from a legacy system, also plan the customer data migration${c('cfg')}.</p>`,
  flow: [
    ['Customer', 'Party, account, site and profile (1B).'],
    ['Bill', 'Manual invoice or AutoInvoice import (1C, 1D); credit memos and adjustments (1E).'],
    ['Collect', 'Receipts, lockbox, automatic receipts, remittance and clearing (1F–1H).'],
    ['Recognize', 'Revenue scheduling and contingencies (1K).'],
    ['Close', 'Create Receivables Accounting, reconcile to GL, close the period (1M).'],
  ],
  example: `<p>Vision US's AR team works in Billing to import the day's orders through AutoInvoice. In Receivables Balances it applies the morning's lockbox receipts. The credit team uses Credit Management for new customers' credit reviews${c('ov')}.</p>`,
  gotchas: `<ul><li>Without a remit-to address you can't complete a transaction, and AutoInvoice rejects every transaction for which it can't determine one${c('cfg')}.</li>
    <li>AutoAccounting is required for billing, and receipt classes and methods are required for customer payments${c('cfg')}.</li></ul>`,
  takeaways: `<ul><li>Four work areas: Billing, Receivables Balances, Revenue Management, Credit Management.</li><li>Seven required setups, in order.</li></ul>`,
}));

FFA.topics['ar-1a-2'] = T(['rds', 'letrx', 'lercp'], c => ({
  learn: `<ul><li>How reference data sets share Receivables setup across business units.</li><li>How a transaction and a receipt get their legal entity.</li></ul>`,
  concept: `<p>Reference data sets decide whether setup is shared by all business units (the predefined Common set) or kept to one BU${c('rds')}.</p>
    <table><tr><th>Object</th><th>Sharing</th></tr>
    <tr><td>Transaction types, transaction sources, payment terms, remit-to addresses, memo lines, salespersons</td><td>Common set or BU-specific${c('rds')}</td></tr>
    <tr><td>AutoCash, AutoMatch and application exception rule sets; revenue scheduling rules; revenue contingencies; lockboxes</td><td>Common set or BU-specific${c('rds')}</td></tr>
    <tr><td>Customer sites, customer account relationships</td><td><b>BU-specific only</b>${c('rds')}</td></tr></table>`,
  process: `<p><b>Legal entity on a transaction</b>: the first one found in this order${c('letrx')}:</p>
    <ol><li>The transaction type's legal entity</li><li>The transaction source's legal entity</li><li>The business unit's default legal entity</li></ol>
    <p>You can change it in the Miscellaneous section to another [[Legal entity|legal entity]] on the BU's active ledger${c('letrx')}.</p>
    <p><b>Legal entity on a receipt</b>: it comes from the remittance bank account chosen through the receipt method. Refunds take the legal entity of the original receipt${c('lercp')}.</p>`,
  example: `<p>Vision Group keeps transaction types and payment terms in the Common set, so all three BUs share them. Each BU has its own set for customer sites and account relationships, as Oracle requires${c('rds')}. Vision Gulf's AED receipts take the legal entity Vision Gulf FZE from the VGF Operating account (CM 1A.2)${c('lercp')}.</p>`,
  gotchas: `<ul><li>A receipt can be applied across legal entities only within one business unit. The subledger records it as intercompany accounting${c('lercp')}.</li>
    <li>To show transaction types, sources or receipt methods in a local language, use lookups ORA_AR_TRANSLATED_TRX_TYPE, ORA_AR_TRANSLATED_TRX_SOURCE and ORA_AR_TRANSLATED_RCPT_METHOD. Nothing validates the text, so the meaning must match exactly${c('rds')}.</li></ul>`,
  takeaways: `<ul><li>Common set for shared setup. Customer sites and relationships are always BU-specific.</li><li>Transaction legal entity: type → source → BU default. Receipt legal entity: the bank account.</li></ul>`,
}));

FFA.topics['ar-1a-3'] = T(['evm', 'sla', 'acc'], c => ({
  learn: `<ul><li>The Receivables accounting event model.</li><li>How AutoAccounting and Subledger Accounting work together.</li><li>The basic entries for an invoice and a receipt.</li></ul>`,
  concept: `<p>An accounting event is a Receivables business event with an accounting impact, such as creating or applying a receipt${c('evm')}. Event types are grouped into event classes, and classes into four event entities: Transactions, Receipts, Adjustments and Bills Receivable${c('evm')}.</p>
    <p><b>Create Receivables Accounting</b> takes the default accounts from AutoAccounting unchanged and creates [[Subledger Accounting|subledger]] journals with the predefined Receivables application. You can define your own rules to override the defaults${c('sla')}.</p>`,
  config: `<table><tr><th>Event class</th><th>Event types</th><th>Default journal category</th></tr>
    <tr><td>Invoice</td><td>Invoice Created, Invoice Updated${c('evm')}</td><td>Sales Invoices${c('sla')}</td></tr>
    <tr><td>Credit Memo</td><td>Credit Memo Created, Credit Memo Updated${c('evm')}</td><td>Credit Memos${c('sla')}</td></tr>
    <tr><td>Debit Memo</td><td>Debit Memo Created, Debit Memo Updated${c('evm')}</td><td>Debit Memos${c('sla')}</td></tr>
    <tr><td>Chargeback</td><td>Chargeback Created${c('evm')}</td><td>Chargebacks${c('sla')}</td></tr>
    <tr><td>Receipt</td><td>Receipt Created, Receipt Updated, Receipt Reverse${c('evm')}</td><td>Receipts${c('sla')}</td></tr>
    <tr><td>Miscellaneous Receipt</td><td>Created, Updated, Reverse${c('evm')}</td><td>Misc Receipts${c('sla')}</td></tr>
    <tr><td>Adjustment</td><td>Adjustment Created${c('evm')}</td><td>Adjustment${c('sla')}</td></tr>
    <tr><td>Bills Receivable</td><td>Bills Receivable Created, Bills Receivable Updated${c('evm')}</td><td>Bills Receivable${c('sla')}</td></tr></table>`,
  accounting: `<table><tr><th>Event</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Standard invoice</td><td>Receivables</td><td>Revenue, Tax, Freight${c('acc')}</td></tr>
    <tr><td>Receipt entered</td><td>Cash</td><td>Receivables${c('acc')}</td></tr>
    <tr><td>Unidentified receipt</td><td>Cash</td><td>Unidentified${c('acc')}</td></tr>
    <tr><td>Credit memo against an invoice</td><td>Revenue, Tax, Freight</td><td>Receivables${c('acc')}</td></tr></table>
    <p>Oracle's receipt examples assume Remittance Method No Remittance and Clearance Method Directly${c('acc')}. Remitted and cleared receipts are covered in 1H.</p>`,
  example: `<p>Vision India invoices INR 1,18,000 (INR 1,00,000 plus 18% GST). After Create Receivables Accounting: DR Receivables 1,18,000; CR Revenue 1,00,000; CR Tax 18,000${c('acc')}. When the customer pays, DR Cash, CR Receivables${c('acc')}.</p>`,
  gotchas: `<ul><li>You can't change the predefined sources, source assignments or accounting attribute assignments. You can add your own sources${c('sla')}.</li>
    <li>The Receivables SLA application has third-party control account type Customer${c('sla')}.</li></ul>`,
  takeaways: `<ul><li>AutoAccounting gives the default accounts. SLA builds the journals.</li><li>Four event entities: Transactions, Receipts, Adjustments, Bills Receivable.</li></ul>`,
}));
})();
