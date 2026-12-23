// Section 3: What's New 26A–27A (gl-3-1). Sources: Financials What's New readiness pages.
(function () {
const T = (keys, fn) => FFA.topic(SRC, keys, fn);
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const SRC = {
  la26a: W('26a', 'f44033', 'Ledger Agent for Agentic AI-Powered General Ledger Experience'),
  cash: W('26a', 'f42086', 'Cash Basis Accounting Method for Payables and Receivables Subledgers'),
  aem: W('26a', 'f42085', 'Advanced Event Model Configuration in Accounting Hub'),
  icrt: W('26a', 'f42244', 'User-Defined Rate Type to Generate Accounted Amounts for Agreement Based Intercompany Transactions'),
  pcb: W('26a', 'f42090', 'Relocation of the Permanently Close Control Budget Action'),
  la26b: W('26b', 'f43814', 'Ledger Agent for Agentic AI-Powered General Ledger Experience'),
  opt: W('26b', 'f43348', 'Optimized Maintenance for Account Balances'),
  dl: W('26b', 'f43446', 'Deep Links for Budget Entries and Budgetary Control Balances'),
  pay: W('26b', 'f43498', 'Payroll Encumbrance and Liquidation'),
  lapp26c: W('26c', 'f50687', 'Ledger Agentic Application'),
  baa: W('26c', 'f49403', 'Budget Adjustment Assistant'),
  icauto: W('26c', 'f49224', 'AutoApproved Multitier Intercompany Transaction'),
  iccm: W('26c', 'f46535', 'Intercompany Batch Reversals with Standard Credit Memos'),
  rev: W('26c', 'f47293', 'Budget Entry Creation from Revenue for Control Budget'),
  lapp26d: W('26d', 'f51915', 'Ledger Agentic Application'),
  baap: W('26d', 'f51221', 'Budget Adjustment Assistant with policy and approvals'),
  fed: W('26d', 'f50778', 'Budget-level control budget management using Oracle Visual Builder Add-in for Excel'),
  optin: { label: "Financials What's New 26D › Optional Uptake of New Features (Opt In)", url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html26d/fins26d/26D-fin-wn-t78612.htm' },
  exp: { label: 'Oracle Cloud Applications › Current Opt-In Expirations', url: 'https://docs.oracle.com/en/cloud/saas/readiness/common/opt-in-features/optincurrent.html' },
};

FFA.topics['gl-3-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>GL-related features in updates 26A to 26D, and what 27A holds.</li><li>Which need opt-in, a service request or nothing.</li><li>Opt-in expirations that affect GL users.</li></ul>`,
  concept: `<p>Oracle ships an update every quarter. Some features arrive enabled; others are delivered disabled and you opt in via Navigator → My Enterprise → <b>New Features</b>, with the Review Applications Offering and Configure Oracle Fusion Applications Offering privileges${c('optin')}. An <b>opt-in expiration</b> is when a disabled feature becomes enabled automatically in a later update${c('optin')}.</p>`,
  config: `
    <table><tr><th>Update</th><th>Feature</th><th>What it does</th><th>How to enable</th><th>Course topic</th></tr>
      <tr><td>26A</td><td>Ledger Agent</td><td>AI monitoring prompts and natural-language questions on balances, variances and process status${c('la26a')}</td><td>Early adoption only in 26A${c('la26a')}; in 26B needs the Ledger Inquiry Assistant role${c('la26b')}</td><td>1H</td></tr>
      <tr><td>26A</td><td>Cash Basis accounting method for Payables and Receivables</td><td>New method "Cash Basis for Secondary Ledger": expense on payment, revenue on receipt${c('cash')}</td><td>Depends on the 25D Accounting Event Exclusion feature${c('cash')}</td><td>1G.4</td></tr>
      <tr><td>26A</td><td>Advanced Event Model Configuration (Accounting Hub)</td><td>Several event classes per Accounting Hub application, so journals get separate categories in GL${c('aem')}</td><td>Opt in (Fusion Accounting Hub)${c('aem')}</td><td>1G</td></tr>
      <tr><td>26A</td><td>User-defined rate type for agreement-based intercompany</td><td>Rate type and rate captured per transaction for provider and receiver${c('icrt')}</td><td>Opt in (Financials)${c('icrt')}</td><td>2G.1</td></tr>
      <tr><td>26A</td><td>Permanently Close control budget moved</td><td>Action now on Manage Control Budgets; set status Close on Edit Control Budget first${c('pcb')}</td><td>Automatic${c('pcb')}</td><td>1F.8</td></tr>
      <tr><td>26B</td><td>Optimized Maintenance for Account Balances</td><td>Income statement balances in a new year are kept only from the first period with posted activity, improving posting, open period and translation${c('opt')}</td><td>Opt in; <b>permanent</b> once enabled${c('opt')}</td><td>1C, 2E.7</td></tr>
      <tr><td>26B</td><td>Deep links for budget entries and budgetary control balances</td><td>Drill from reports to Review Budget Entries / Review Budgetary Control Balances${c('dl')}</td><td>Automatic${c('dl')}</td><td>1F.6</td></tr>
      <tr><td>26B</td><td>Payroll Encumbrance and Liquidation</td><td>Calculate Payroll Encumbrances reserves estimated payroll costs${c('pay')}</td><td>Encumbrance accounting must be enabled for the ledger${c('pay')}</td><td>1F.7</td></tr>
      <tr><td>26C</td><td>Ledger Agentic Application</td><td>Ledger Workspace on the Ledger springboard: conversational inquiry, account analysis, recommendations and actions${c('lapp26c')}</td><td>No extra setup for Ledger Agent users${c('lapp26c')}</td><td>1H</td></tr>
      <tr><td>26C</td><td>Budget Adjustment Assistant</td><td>Natural-language budget entries for EPM-sourced control budgets${c('baa')}</td><td>Budget Adjustment Assistant role (AI Agent Studio)${c('baa')}</td><td>1F.3</td></tr>
      <tr><td>26C</td><td>AutoApproved multitier intercompany</td><td>Approval Flow column on Intercompany Document Preparation; autoapproval creates transactions and invoices${c('icauto')}</td><td>Automatic${c('icauto')}</td><td>1D</td></tr>
      <tr><td>26C</td><td>Intercompany batch reversals with standard credit memos</td><td>Credit memos applied directly to the original invoice${c('iccm')}</td><td>Option on Manage Intercompany Receivables Assignments; no longer optional from 26C${c('iccm')}</td><td>2G.2</td></tr>
      <tr><td>26C</td><td>Budget entry from revenue for a control budget</td><td>New optional Control Budget parameter on Create Budget Entry from Revenue${c('rev')}</td><td>Automatic; review scheduled processes${c('rev')}</td><td>1F.3</td></tr>
      <tr><td>26D</td><td>Ledger Agentic Application with Fusion Claw</td><td>Agentic runtime for long-running analysis and actions${c('lapp26d')}</td><td>Existing users need no extra steps for outcomes${c('lapp26d')}</td><td>1H</td></tr>
      <tr><td>26D</td><td>Budget Adjustment Assistant with policy and approvals</td><td>Policy validation and approval routing for budget adjustments${c('baap')}</td><td>Controlled release: log a service request${c('baap')}</td><td>1F.3</td></tr>
      <tr><td>26D</td><td>Budget-level control budgets in VB Excel (U.S. Federal)</td><td>New tab in the Federal Ledger Options template${c('fed')}</td><td>Opt in to U.S. Federal Financials${c('fed')}</td><td>2I</td></tr>
      <tr><td>27A <span class="tag">Upcoming</span></td><td colspan="4">No GL-specific features listed in the 27A Financials What's New table of contents at the time of writing.</td></tr></table>
    <p><b>Opt-in expirations affecting GL users</b>${c('exp')}: Accounting Event Exclusion for Adjustment-Only Accounting Method Representation (Accounting Hub) was introduced in 25D and its opt-in expired in 26C: now enabled, small-scale impact, no action. It is the prerequisite for the 26A cash basis method${c('cash')}. Intercompany batch reversals with standard credit memos are no longer optional from 26C${c('iccm')}.</p>`,
  example: `<p>Vision Group's review for 26D: keep Optimized Maintenance for Account Balances off until tested (it can't be reversed), request the Ledger Inquiry Assistant role for the controllers to trial Ledger Agent, and note that intercompany reversals now create standard credit memos.</p>`,
  gotchas: `<ul><li>Read each feature's "Steps to enable" before opting in; some are permanent${c('opt')}.</li><li>AI features may need roles or service requests, not just opt-in${c('la26b')}${c('baap')}.</li><li>Oracle says upcoming expirations beyond the current update are announced on Cloud Customer Connect forums; those need sign-in and weren't used here${c('optin')}.</li></ul>`,
  takeaways: `<ul><li>Review What's New every quarter.</li><li>Opt-in, role, SR or automatic: each feature differs.</li><li>Watch opt-in expirations.</li></ul>`,
}));
})();
