// Section 3: What's New 26A–27A for Receivables, billing and credit (ar-3-1). Sources: Financials What's New readiness pages.
(function () {
const T = (keys, fn) => FFA.topic(SRC, keys, fn);
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const SRC = {
  fbc: W('26a', 'f41919', 'Fulfillment-Based Consolidated Invoices with Charges from Multiple Sources'),
  self: W('26a', 'f42202', 'Prevention of Self-Review and Completion of Receivables Transactions'),
  cash: W('26a', 'f42086', 'Cash Basis Accounting Method for Payables and Receivables Subledgers'),
  prep: W('26b', 'f43307', 'Automated Revenue Recognition for Sales Invoices with Prepayment Applications'),
  einv: W('26b', 'f46549', 'Embedded Receivables E-Invoice Integration with Thomson Reuters'),
  cba: W('26c', 'f50502', 'Customer Billing Agent'),
  rebill: W('26c', 'f49248', 'Original Invoice and Credit Memo References for Rebill Invoices'),
  cpr: W('26c', 'f50544', 'Cash Processing Agent for Receipt Processing and Cash Application'),
  bow: W('26d', 'f51329', 'Billing Operations Workspace for billing readiness and dispute resolution'),
  tax: W('26d', 'f50640', 'Exclusion of Receivables transactions from tax partner integration'),
  rcp: W('26d', 'f51477', 'Cash Processing Agent for receipt processing and cash application'),
  audit: W('27a', 'f52418', 'Receivables transaction attribute audit history'),
  rba: W('27a', 'f52860', 'Remittance Batch Approval Assistant'),
  rate: W('27a', 'f52870', 'Billing Operations Workspace for resolving missing bill rates'),
  exp: { label: 'Oracle Cloud Applications › Current Opt-In Expirations', url: 'https://docs.oracle.com/en/cloud/saas/readiness/common/opt-in-features/optincurrent.html' },
};

FFA.topics['ar-3-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Receivables, billing and credit features in 26A–26D, and what 27A brings.</li><li>How each one is enabled.</li></ul>`,
  concept: `<p>Themes across 26A–26D: tighter controls (no self-approval, rebill references, audit history), consolidated and fulfillment-based billing, e-invoicing, and AI agents for billing inquiries, billing operations and cash application. Read each feature's "Steps to enable and configure" before relying on it.</p>`,
  config: `
    <table><tr><th>Update</th><th>Feature</th><th>What it does</th><th>How to enable</th><th>Course topic</th></tr>
      <tr><td>26A</td><td>Fulfillment-based consolidated invoices</td><td>Consolidate charge lines from several sources into one invoice when fulfillment events (shipment, provisioning, delivery) complete; review drafts first${c('fbc')}</td><td>Needs the 25D multi-source consolidation feature, activated through a service request; then Manage Consolidated Billing Terms (Billing work area) and the profile's Consolidated Billing section${c('fbc')}</td><td>1I.1</td></tr>
      <tr><td>26A</td><td>No self-review or self-completion of transactions</td><td>A user can't approve their own transaction, even as a named approver or with force-approve${c('self')}</td><td>Set profile option ORA_AR_ALLOW_SELF_APPROVAL to No at site level${c('self')}</td><td>1C</td></tr>
      <tr><td>26A</td><td>Cash Basis for Secondary Ledger method</td><td>Receivables records revenue on receipt in a secondary ledger${c('cash')}</td><td>Depends on the 25D accounting event exclusion feature; see <a href="#t--gl--gl-3-1">GL 3</a>${c('cash')}</td><td>1K</td></tr>
      <tr><td>26B</td><td>Revenue recognition on invoices with prepayment application lines</td><td>Standard lines can carry invoicing and revenue scheduling rules; prepayment application lines default to Immediate${c('prep')}</td><td>Nothing to enable; the Immediate rule (Fixed schedule) must be active${c('prep')}</td><td>1J.1, 1K</td></tr>
      <tr><td>26B</td><td>Embedded e-invoice integration with a partner network</td><td>Receivables e-invoices sent in a standard format through a preconfigured partner integration; PEPPOL non-clearance countries first${c('einv')}</td><td>Partner agreement and onboarding, then the documented setup${c('einv')}</td><td>1I</td></tr>
      <tr><td>26C</td><td>Customer Billing Agent</td><td>Natural-language questions about invoices, payment status, disputes, credit memos and balances${c('cba')}</td><td>Available by default in ERP Agents; complete the security prerequisites${c('cba')}</td><td>1C</td></tr>
      <tr><td>26C</td><td>Rebill Source Transaction</td><td>Link a rebill invoice to its original invoice; read-only after completion, with drill-down${c('rebill')}</td><td>Nothing to enable${c('rebill')}</td><td>1E</td></tr>
      <tr><td>26C, 26D</td><td>Cash Processing Agent for receipts and cash application</td><td>Receipt creation and application exceptions in one conversational view; 26D adds more actions${c('cpr')}${c('rcp')}</td><td>See <a href="#t--cm--cm-3-1">CM 3</a></td><td>1F</td></tr>
      <tr><td>26D</td><td>Billing Operations Workspace</td><td>Agents resolve billing exceptions by policy, from project billing readiness to consolidation, delivery and disputes${c('bow')}</td><td>Policy configuration and email account setup as documented${c('bow')}</td><td>1I</td></tr>
      <tr><td>26D</td><td>Exclude transactions from tax partner integration</td><td>Skip partner tax calculation by transaction type, source, document fiscal classification or bill-to customer class${c('tax')}</td><td>Controlled through lookups (ORA_ERP_CONTROLLED_CONFIG and ZX_ lookups)${c('tax')}</td><td>2B</td></tr>
      <tr><td>27A (Upcoming)</td><td>Transaction attribute audit history</td><td>Before and after values, who and when, for transactions, lines, receipts, applications and payment schedules${c('audit')}</td><td>Manage Audit Policies: Audit Level Auditing, then pick Receivables objects and attributes${c('audit')}</td><td>2I</td></tr>
      <tr><td>27A (Upcoming)</td><td>Remittance Batch Approval Assistant</td><td>Approve batches of online receipts where physical cash is present; Supervisory, Centralized Accounting, then Treasury${c('rba')}</td><td>Custom role with ORA_AR_REMITTANCE_BATCH_APPROVAL_ASSISTANT_DUTY; approval policies${c('rba')}</td><td>1H</td></tr>
      <tr><td>27A (Upcoming)</td><td>Billing Operations Workspace: missing bill rates</td><td>Policy-based fixes and recommendations for missing project bill rates${c('rate')}</td><td>Extends the 26D setup; needs a Project Financial Management feature${c('rate')}</td><td>1I</td></tr></table>
    <p><b>Opt-in expirations</b>: the current Opt-In Expirations page lists no Receivables, billing or Credit Management features${c('exp')}.</p>`,
  example: `<p>Vision India sets ORA_AR_ALLOW_SELF_APPROVAL to No. A billing specialist who creates an invoice no longer sees Approve and Rework on it; a colleague with approval authority approves it instead${c('self')}.</p>`,
  gotchas: `<ul><li>Rebill Source Transaction lists only completed Invoice-class transactions and isn't supported through Receivables SOAP services${c('rebill')}.</li>
    <li>Tax partner exclusion applies only to transactions that already have tax lines; excluded transactions don't go to the Partner Transaction Data Extract${c('tax')}.</li>
    <li>Audit history records only objects and attributes enabled before the change${c('audit')}.</li>
    <li>The Customer Billing Agent's Billing Inquiry doesn't support insights or predefined prompts; include identifiers in questions${c('cba')}.</li></ul>`,
  takeaways: `<ul><li>Controls: no self-approval (26A), rebill links (26C), audit history (27A).</li><li>Agents for billing inquiries, billing operations and cash application.</li><li>No Receivables opt-in expirations currently listed.</li></ul>`,
}));
})();
