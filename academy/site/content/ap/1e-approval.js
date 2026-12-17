// Section 1E: invoice approval ap-1e-1 to ap-1e-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  appr: P('How Invoices Are Approved'),
  act: P('Considerations for Approval Actions'),
  force: P('What happens if I force approve an invoice?'),
  otp: P('How can I enable approvals for One Time Payments?'),
  sheet: P('How You Create Invoice Approval Rules Using a Spreadsheet'),
  attrs: IP('Attributes for Invoice Approval Rules'),
  notif: P('Configuring Payables Workflow Notifications'),
  fnotif: P('Overview of Financials Configurable Workflow Notifications'),
  skip: P('Exclude Approval for Invoices Imported from a Specific Source'),
};

FFA.topics['ap-1e-1'] = T(['appr', 'act', 'force', 'otp'], c => ({
  learn: `<ul><li>How the invoice approval workflow builds and notifies approvers.</li><li>The predefined rules.</li><li>Initiate, Withdraw, Hold, Force Approve and Resubmit.</li></ul>`,
  concept: `<p>The predefined invoice approval workflow builds a list of approvers from rules and notifies them set by set until all have approved${c('appr')}. With header-level approval, approvers approve or reject the whole invoice${c('appr')}. Approvers can respond from the email, the Worklist, the Invoices landing page or the Edit Invoice page${c('appr')}.</p>
    <p>Predefined rules: invoices of 1000 or more need approval from the requester's immediate supervisor; invoices under 1000 are approved automatically${c('appr')}.</p>`,
  process: `<ol><li>Enable <b>Invoice Approval</b> on Manage Invoice Options for the business unit${c('appr')}.</li>
    <li>Enter invoices by import, imaging, spreadsheet or manually${c('appr')}.</li>
    <li>Initiate approval with the action, or schedule <b>Initiate Invoice Approval Workflow</b>${c('appr')}.</li>
    <li>Approvers respond to the notification${c('appr')}.</li></ol>`,
  config: `<table><tr><th>Action</th><th>Status change</th></tr>
      <tr><td>Initiate</td><td>Required → Initiated${c('act')}</td></tr>
      <tr><td>Withdraw</td><td>Initiated → Withdrawn; cancels pending workflows and notifications${c('act')}</td></tr>
      <tr><td>Hold</td><td>Required → Held from Approval; still needs approval later${c('act')}</td></tr>
      <tr><td>Force approve</td><td>→ Manually approved; if Initiated, also ends workflows and cancels notifications${c('force')}</td></tr>
      <tr><td>Resubmit</td><td>From Rejected, Withdrawn, Held from approval or Resubmit for approval; or after approval if amounts, accounts, tax or lines changed${c('act')}</td></tr></table>`,
  flow: [['Required', 'Invoice approval enabled'], ['Initiated', 'Workflow builds approvers'], ['Workflow approved', 'All approvers responded'], ['Or Manually approved', 'Force approve']],
  example: `<p>Vision US has an urgent USD 18,000 invoice from Desert Logistics LLC to avoid a shipment stop. The AP manager, who has the force approve privilege, force approves it. Pending notifications are cancelled and the history records it${c('force')}.</p>`,
  usecases: `<ul><li>Automatic approval of small invoices.</li><li>Withdraw to correct an invoice mid-approval, then resubmit.</li></ul>`,
  gotchas: `<ul><li>Changing the invoice amount, a line, distribution combination or set, or tax after approval makes the invoice eligible for <b>Resubmit</b>${c('act')}.</li>
    <li>Force approve needs the Force Approve Payables Invoice privilege <b>and</b> Allow force approval on Manage Invoice Options${c('act')}.</li>
    <li>Approvals for standard invoices also cover One Time Payments; payment requests from Receivables and Expenses aren't approved in Payables${c('otp')}.</li></ul>`,
  security: `<p>Force approval needs the AP_FORCE_APPROVE_PAYABLES_INVOICE_PRIV privilege${c('act')}.</p>`,
  takeaways: `<ul><li>Enable per BU, then initiate or schedule.</li><li>Default: 1000 or more goes to the supervisor.</li><li>Force approve is privileged and audited.</li></ul>`,
}));

FFA.topics['ap-1e-2'] = T(['sheet', 'attrs', 'notif', 'fnotif'], c => ({
  learn: `<ul><li>Writing approval rules in the spreadsheet templates.</li><li>Rule Evaluation Currency and data sets.</li><li>The four Payables workflow notifications and how to change them.</li></ul>`,
  concept: `<p>Approval rules for the Payables Invoice Approval workflow can be built in a spreadsheet from <b>Manage Workflow Rules in Spreadsheet</b>. There are four templates: Invoice Approval Basic and Sample templates 1–3, each with Instructions, Invoice Request Approval Rules, Invoice Approval Rules and Data Sets worksheets${c('sheet')}.</p>`,
  config: `<ul><li><b>Approval conditions</b> use Invoice Header, Line, Distribution and other attribute categories${c('sheet')}; FAIPP lists every attribute and type${c('attrs')}.</li>
    <li><b>Rule Evaluation Currency</b> (ISO 4217) evaluates amounts in one currency, using rate type Corporate and the invoice date${c('sheet')}.</li>
    <li><b>Data sets</b> map your data to different approvers, for example a Finance approval group by cost centre and BU${c('sheet')}.</li></ul>
    <table><tr><th>Notification</th><th>Workflow task</th></tr>
      <tr><td>Invoice Approval</td><td>FinApInvoiceApproval${c('notif')}</td></tr>
      <tr><td>Hold Resolution</td><td>FinApHoldApproval${c('notif')}</td></tr>
      <tr><td>Payment Approval</td><td>PaymentApproval${c('notif')}</td></tr>
      <tr><td>Invoice Account Coding</td><td>FinApInvoiceAccountCoding${c('notif')}</td></tr></table>
    <p>Notification layouts are Oracle Analytics Publisher reports; one template drives both email and in-app notifications${c('notif')}. Users see in-app notifications from the Notifications icon, the Worklist: Notifications and Approvals work area, or the In-App Notification link in the email${c('fnotif')}.</p>`,
  process: `<ol><li>Download a template and fill the worksheets${c('sheet')}.</li><li>Generate the rule file; it needs rules in at least one of the two rule worksheets${c('sheet')}.</li><li>Upload it: it replaces all existing rules for the workflow${c('sheet')}.</li></ol>`,
  example: `<p>Sample template 1 shows a policy Vision Gulf could reuse: unmatched invoices need supervisor approval, and invoices of USD 5000 or more need the Finance approval group for their cost centre and BU${c('sheet')}. Vision Gulf sets Rule Evaluation Currency to AED so its thresholds read in its own currency${c('sheet')}.</p>`,
  gotchas: `<ul><li>Each upload <b>overwrites all</b> existing rules for the workflow; keep the last file${c('sheet')}.</li>
    <li>The spreadsheet is only for Payables Invoice Approval; other Payables workflows use BPM${c('sheet')}.</li>
    <li>Invoice Request Approval Rules are only for Supplier Portal invoice requests; everything else uses Invoice Approval Rules${c('sheet')}.</li>
    <li>Never edit delivered notifications; customize copies, and don't rename standard components${c('notif')}.</li></ul>`,
  takeaways: `<ul><li>Spreadsheet rules for invoice approval; BPM for others.</li><li>Uploads replace everything.</li><li>Notifications are Analytics Publisher templates.</li></ul>`,
}));

FFA.topics['ap-1e-3'] = T(['skip'], c => ({
  learn: `<ul><li>Auto-approving invoices from a trusted import source.</li></ul>`,
  concept: `<p>You can skip invoice approval for invoices from a particular source, for example a trusted interface${c('skip')}.</p>`,
  config: `<ol><li>Setup and Maintenance › <b>Manage Standard Lookups</b>: create lookup type <b>AP_SKIP_SOA_APPROVAL</b>, meaning and description "Setting Invoices as Auto Approved", module Payables${c('skip')}.</li>
    <li><b>Manage Payables Lookups</b>: search for AP_SKIP_SOA_APPROVAL and add a lookup code equal to the source's Payables lookup code (lookup type Source), such as Spreadsheet${c('skip')}.</li>
    <li>Check the reference data set and that the meaning is "Setting Invoices as Auto Approved"${c('skip')}.</li></ol>`,
  example: `<p>Vision India's utility bills arrive through a validated interface with its own source code. Adding that code under AP_SKIP_SOA_APPROVAL means those invoices skip approval while all others still route${c('skip')}.</p>`,
  gotchas: `<ul><li>It doesn't work for manually created invoices or invoices created by REST API${c('skip')}.</li>
    <li>The lookup code must match the source's code exactly as Manage Payables Lookups shows it${c('skip')}.</li></ul>`,
  takeaways: `<ul><li>Lookup AP_SKIP_SOA_APPROVAL lists the sources that skip approval.</li><li>Import sources only.</li></ul>`,
}));
})();
