// Section 1I: reports and analytics ap-1i-1 to ap-1i-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t);
const SRC = {
  pre: P('Oracle Fusion Payables Predefined Reports'),
  pprs: P('Payment Process Request Status Reports'),
  pfr: P('Payment File Register Reports'),
  r1099: P('Overview of US 1099 Report'),
  single: P('Submit a Single 1099 Return for a Tax Reporting Entity'),
  inex: P('Overview of US 1099 Invoice Exceptions Report'),
  sa: P('Payables Subject Areas, Folders, and Attributes'),
};

FFA.topics['ap-1i-1'] = T(['pre'], c => ({
  learn: `<ul><li>The predefined invoice reports and the question each answers.</li></ul>`,
  concept: `<p>Payables has predefined reports for invoices, payments, reconciliation, period close, prepayments, income tax and withholding, and netting. Run them from Scheduled Processes; some also open from Reports and Analytics${c('pre')}.</p>
    <table><tr><th>Question</th><th>Report</th></tr>
      <tr><td>What do we owe by age?</td><td>Payables Invoice Aging; Supplier Balance Aging${c('pre')}</td></tr>
      <tr><td>Show invoice detail</td><td>Payables Invoice Register${c('pre')}</td></tr>
      <tr><td>Audit invoices over an amount for a supplier</td><td>Payables Invoice Audit Listing${c('pre')}</td></tr>
      <tr><td>Check voucher number sequence</td><td>Payables Invoice Audit by Voucher Number Listing${c('pre')}</td></tr>
      <tr><td>Which credit memos match which invoices?</td><td>Payables Credit Memo Matching${c('pre')}</td></tr>
      <tr><td>How was an invoice matched?</td><td>Payables Matching Detail; Matching Hold Detail${c('pre')}</td></tr>
      <tr><td>Receipts changed after matching?</td><td>Payables Matched and Modified Receipts${c('pre')}</td></tr>
      <tr><td>Suppliers we have a debit balance with</td><td>Payables Negative Supplier Balance${c('pre')}</td></tr>
      <tr><td>Activity counts: suppliers, invoices, payments, holds</td><td>Payables Key Indicators${c('pre')}</td></tr></table>`,
  example: `<p>Vision India's AP manager runs Payables Invoice Aging every Monday with 0–30, 31–60, 61–90 and 90+ day buckets to prioritize overdue invoices${c('pre')}.</p>`,
  takeaways: `<ul><li>Aging for what's owed.</li><li>Audit listings for control.</li><li>Matching reports for PO issues.</li></ul>`,
}));

FFA.topics['ap-1i-2'] = T(['pre', 'pprs', 'pfr'], c => ({
  learn: `<ul><li>Payment reports before, during and after a payment run.</li></ul>`,
  concept: `<table><tr><th>When</th><th>Report</th><th>Shows</th></tr>
      <tr><td>Before</td><td>Payables Cash Requirement${c('pre')}</td><td>Forecast of immediate cash needs</td></tr>
      <tr><td>During</td><td>Payables Selected Installments${c('pre')}</td><td>Installments the PPR selected, to test the criteria</td></tr>
      <tr><td>During</td><td>Payment Process Request Status${c('pprs')}</td><td>All payments created by a PPR</td></tr>
      <tr><td>After</td><td>Payment File Register${c('pfr')}</td><td>Payments in a payment file, for your records</td></tr>
      <tr><td>After</td><td>Payables Payment Register${c('pre')}</td><td>Payment detail</td></tr>
      <tr><td>After</td><td>Payables Discounts Taken and Lost${c('pre')}</td><td>Discounts taken and missed</td></tr>
      <tr><td>Audit</td><td>Payment Audit by Voucher Number; Escheated Payments Listing${c('pre')}</td><td>Sequence and escheatment control</td></tr></table>`,
  config: `<ul><li>PPR Status report automatically: Manage Disbursement System Options › Payment Process Request Status Report: format Payment Process Request Status Report Format and Automatically submit at payment process request completion${c('pprs')}.</li>
    <li>Payment File Register automatically: profile Reporting tab › Automatically submit when payments are confirmed; or run the Payment File Register process${c('pfr')}.</li></ul>`,
  example: `<p>Vision US reviews Discounts Taken and Lost monthly. Lost discounts from a supplier with 2% 10 net 30 terms lead it to move that supplier into an earlier pay group${c('pre')}.</p>`,
  takeaways: `<ul><li>Cash Requirement before, Selected Installments during, registers after.</li><li>Discounts Taken and Lost measures money left on the table.</li></ul>`,
}));

FFA.topics['ap-1i-3'] = T(['pre', 'r1099', 'single', 'inex'], c => ({
  learn: `<ul><li>US 1099 and 1096 reporting.</li><li>Withholding tax reports.</li><li>Consolidating returns across BUs.</li></ul>`,
  concept: `<p>The <b>US 1099 Report</b> totals 1099-MISC and 1099-NEC payments per supplier and prints the forms on preformatted IRS stock for each tax reporting entity. It covers distributions whose Income Tax Type is MISC1–18 (except MISC9) for MISC, and MISC7 for NEC${c('r1099')}.</p>
    <table><tr><th>Report</th><th>Use</th></tr>
      <tr><td>US 1099 Invoice Exceptions</td><td>Paid distributions with wrong or missing 1099 data; run before the 1099 report, after accounting${c('inex')}</td></tr>
      <tr><td>US 1099 Supplier Exceptions</td><td>Suppliers with incomplete 1099 data${c('pre')}</td></tr>
      <tr><td>US 1096</td><td>Summary per 1099 form type sent on paper${c('pre')}</td></tr>
      <tr><td>US 1099 Electronic Media; Forms (Comma Delimited)</td><td>Electronic filing and extracts${c('pre')}</td></tr>
      <tr><td>Update and Report Income Tax Details</td><td>Fix income tax type or region on distributions${c('pre')}</td></tr>
      <tr><td>Withholding Tax Report; by Tax Authority; Withholding Tax Letter</td><td>Withholding detail, by authority, and periodic letters to suppliers${c('pre')}</td></tr></table>`,
  process: `<ol><li>Account the invoices${c('inex')}.</li><li>Run Supplier and Invoice Exceptions and fix the data, using Update and Report Income Tax Details where needed${c('pre')}.</li><li>Run the 1099 report, 1096 and electronic media${c('pre')}.</li></ol>`,
  config: `<p>For one return per tax reporting entity across BUs, leave Business Unit blank when submitting the 1099 processes${c('single')}.</p>`,
  example: `<p>Vision US has two BUs under one tax reporting entity. In January it runs the exceptions reports, fixes three contractors' income tax types, then runs the 1099 report with Business Unit blank to file one return${c('single')}${c('inex')}.</p>`,
  gotchas: `<ul><li>Recurring 1099 schedules must be cancelled and recreated to pick up new parameters${c('single')}.</li><li>The 1099 report only considers payments whose invoices are in Payables${c('r1099')}.</li></ul>`,
  takeaways: `<ul><li>Exceptions first, forms second.</li><li>Blank BU consolidates the return.</li></ul>`,
}));

FFA.topics['ap-1i-4'] = T(['sa'], c => ({
  learn: `<ul><li>The Payables real-time subject areas for OTBI analyses.</li><li>Facts, dimensions and attributes.</li></ul>`,
  concept: `<p>An analysis starts from a [[Subject area]]; each has one fact folder (measures such as available discount and unpaid amount) and dimension folders (attributes such as bank account number and due date). Shared folders like Time are common dimensions${c('sa')}.</p>
    <ul><li>Payables Invoices - Installments Real Time</li><li>Payables Invoices - Prepayment Applications Real Time</li><li>Payables Invoices - Transactions Real Time</li><li>Payables Invoices - Trial Balance Real Time</li><li>Payables Invoices - Withholding Real Time</li><li>Payables Payments - Disbursements Real Time</li><li>Payables Payments - Payment History Real Time${c('sa')}</li></ul>`,
  example: `<p>Vision Gulf builds an analysis on Payables Invoices - Installments Real Time showing unpaid amount by supplier and due date, to plan next week's AED payments${c('sa')}.</p>`,
  gotchas: `<ul><li>Folders differ in granularity: Invoices Installment Details is per installment, Invoice Details has subfolders${c('sa')}.</li></ul>`,
  takeaways: `<ul><li>Seven real-time subject areas.</li><li>Facts measure; dimensions describe.</li></ul>`,
}));
})();
