// Section 1A (How SLA works): sla-1a-1, sla-1a-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const H = t => S('faiac', t), I = t => S('faisl', t), U = t => S('fausl', t);
const SRC = {
  em: H('Accounting Event Model'),
  src: H('Accounting Sources'),
  aaa: I('Accounting Attribute Assignments'),
  am: I('Accounting Method'),
  ov: H('Overview of Ledger and Subledgers'),
  opt: I('Subledger Accounting Options'),
  je: U('Overview of Subledger Journal Entry'),
  exc: U('Review and Correct Accounting Exceptions'),
  ml: H('Create Accounting for Multiple Ledger Processing in Accounting Automation'),
};

FFA.topics['sla-1a-1'] = T(['em', 'src', 'aaa', 'am'], c => ({
  learn: `<ul><li>What an accounting event is, and how event types and [[Accounting event class|event classes]] are grouped.</li><li>Sources versus source values.</li><li>Which accounting attributes every journal needs.</li></ul>`,
  usecases: `<ul><li>A Vision US Payables invoice is validated, and SLA must know it is an invoice event, its date, currency and amount.</li><li>Vision India wants the supplier number on every Payables journal line for reporting.</li></ul>`,
  concept: `<p>An <b>accounting event</b> is a transaction with possible financial effect, such as issuing a loan or disposing of an asset. Create Accounting turns events into journals${c('em')}.</p>
    <ul><li><b>Event types</b> separate events with different fiscal or operational effects, for example Loan Origination and Loan Scheduled Payments${c('em')}.</li>
    <li><b>Event classes</b> group related event types. Accounting rules are defined by event class and event type${c('em')}.</li>
    <li><b>User transaction identifiers</b> (up to ten) let you recognise the transaction in event inquiries and reports, even before it is accounted${c('em')}.</li></ul>
    <p><b>Sources</b> are the transaction and reference attributes that rules can use. A source is the name, such as Transaction Date; the <b>source value</b> is what one transaction holds, such as Aug 01, 2017${c('src')}.</p>
    <p><b>Accounting attribute assignments</b> tell Create Accounting which source fills each journal attribute, such as entered currency. Attributes are at header or line level${c('aaa')}.</p>`,
  process: `<ol><li>The subledger raises an event for the transaction (for example, invoice validated).</li>
    <li>Create Accounting reads the event class and type, and the source values${c('em')}${c('src')}.</li>
    <li>It copies values to the journal through accounting attribute assignments${c('aaa')}.</li>
    <li>It applies the journal entry rule set that the ledger's accounting method assigns to that event class and type, but only if the assignment is active${c('am')}.</li></ol>`,
  accounting: `<p>Accounted amount = entered amount × conversion rate. If the entered currency equals the ledger currency, the rate type and rate are ignored${c('aaa')}.</p>`,
  config: `<table><tr><th>Required attribute</th><th>Predefined source (Accounting Hub)</th></tr>
    <tr><td>Accounting Date</td><td>Transaction Date; must be in an open GL period${c('aaa')}</td></tr>
    <tr><td>Distribution Type</td><td>Accounting Event Type Code${c('aaa')}</td></tr>
    <tr><td>Entered Amount</td><td>Default Amount${c('aaa')}</td></tr>
    <tr><td>Entered Currency Code</td><td>Default Currency${c('aaa')}</td></tr>
    <tr><td>First Distribution Identifier</td><td>Line Number${c('aaa')}</td></tr></table>`,
  flow: [['Transaction', 'In the subledger'], ['Event', 'Class and type'], ['Sources', 'Values copied via attributes'], ['Rule set', 'From the accounting method'], ['Journal', 'Subledger journal entry']],
  example: `<p>Oracle's loan example maps to any subledger: one event class per source system, and event types for each transaction type that is accounted differently${c('em')}. For a Vision US invoice, the invoice date fills Accounting Date and the invoice currency fills Entered Currency Code${c('aaa')}.</p>`,
  gotchas: `<ul><li>Leave Transfer to GL Indicator unassigned unless you want some journals kept out of GL. Journals with N aren't transferred and don't block GL close${c('aaa')}.</li>
    <li>Configure the Accrual Reversal Accounting Date Source before the journal entry rules for an event class if you need automatic accrual reversal${c('aaa')}.</li>
    <li>Multiperiod attributes are all-or-nothing: assign every one or none${c('aaa')}.</li>
    <li>In Accounting Hub, download the latest transaction template after adding sources and before importing new transactions${c('src')}.</li></ul>`,
  reports: `<p>Accounting event reports and inquiries show the user transaction identifiers for each event class${c('em')}.</p>`,
  security: `<p>Event and source registration is an implementation task; see 2A.1 for SLA security.</p>`,
  takeaways: `<ul><li>Event type → event class → rules.</li><li>Source = attribute name; source value = transaction data.</li><li>Five accounting attributes are always required.</li></ul>`,
}));

FFA.topics['sla-1a-2'] = T(['ov', 'am', 'opt', 'je', 'exc', 'ml'], c => ({
  learn: `<ul><li>How one transaction is accounted in a primary ledger, its secondary ledgers and reporting currencies.</li><li>Where each ledger's accounting method comes from.</li><li>Ledger-level SLA options.</li></ul>`,
  usecases: `<ul><li>Vision India keeps a primary ledger and a secondary ledger with a different method; each invoice needs both entries.</li><li>Vision Gulf (AED) reports in USD through a reporting currency.</li></ul>`,
  concept: `<p>A ledger sets the currency, chart of accounts, calendar and accounting method for its subledgers. Every setup has a primary ledger and may have secondary ledgers and reporting currencies (see <a href="#t--gl--gl-2e-1">GL 2E.1</a>)${c('ov')}.</p>
    <p>Assigning a different accounting method to each related ledger gives several accounting representations of the same transaction${c('am')}. When a subledger journal is completed, the matching secondary ledger and reporting currency journals are created too${c('je')}.</p>
    <p><b>Subledger Accounting Options</b> are set per subledger application for primary and secondary ledgers. On a secondary ledger, <i>Subledger Accounting Enabled</i> switches SLA on or off for that application${c('opt')}.</p>`,
  process: `<ol><li>Set up the ledgers and conversion levels (see <a href="#t--gl--gl-2e-4">GL 2E.4</a> and <a href="#t--gl--gl-2e-6">GL 2E.6</a>).</li>
    <li>Assign an accounting method to each primary and secondary ledger${c('am')}.</li>
    <li>Review Manage Subledger Accounting Options for each ledger and application${c('opt')}.</li>
    <li>Run Create Accounting for the primary ledger; the secondary ledger and reporting currency journals follow${c('je')}.</li>
    <li>Review errors in Manage Accounting Errors. Searching the primary ledger also shows errors in its subledger-level reporting currencies and secondary ledgers${c('exc')}.</li></ol>`,
  accounting: `<p>Same event, different journals: the secondary ledger uses its own method, accounts and currency; a reporting currency converts the primary journal${c('am')}${c('je')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Where</th><th>Effect</th></tr>
    <tr><td>Accounting method</td><td>Specify Ledger Options, per ledger</td><td>Which rule sets apply${c('am')}</td></tr>
    <tr><td>Subledger Accounting Enabled</td><td>SLA options, secondary ledger</td><td>Off: no entries for that application in that ledger${c('opt')}</td></tr>
    <tr><td>GL Journal Entry Summarization</td><td>SLA options</td><td>Summarize or group journals when transferred to GL${c('opt')}</td></tr>
    <tr><td>Multi-ledger accounting from Accounting Automation</td><td>Lookup ORA_ERP_CONTROLLED_CONFIG, code XLA_37258565</td><td>One Create Accounting run for all ledgers; default for new implementations${c('ml')}</td></tr></table>`,
  flow: [['Transaction', 'One event'], ['Primary ledger', 'Its method'], ['Secondary ledger', 'Its own method'], ['Reporting currency', 'Converted copy'], ['GL', 'Each ledger posts']],
  example: `<p>Vision India validates a 1,18,000 INR invoice. The primary ledger journal uses the primary method. The secondary ledger, with its own method, gets its own journal at completion. If Vision India later disables SLA for Payables in the secondary ledger, no Payables entries are made there${c('je')}${c('opt')}.</p>`,
  gotchas: `<ul><li>Manual subledger journals in a primary ledger are copied only to its reporting currencies, not to secondary ledgers. Enter secondary ledger manual journals separately${c('je')}.</li>
    <li>With multi-ledger Accounting Automation, journals go straight to GL without Post Subledger Journal Entries and Journal Import; sources that transfer to a non-Fusion GL are excluded${c('ml')}.</li>
    <li>Run Update Subledger Accounting Options after adding event classes${c('opt')}.</li></ul>`,
  reports: `<p>Manage Accounting Errors covers primary, secondary and reporting currency ledgers together${c('exc')}.</p>`,
  security: `<p>See 2A.1.</p>`,
  takeaways: `<ul><li>One method per ledger = one representation per ledger.</li><li>Secondary and reporting currency journals follow the primary at completion.</li><li>Manual primary journals don't reach secondary ledgers.</li></ul>`,
}));
})();
