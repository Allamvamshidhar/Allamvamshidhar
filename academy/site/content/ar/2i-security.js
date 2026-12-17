// Section 2I (Receivables security roles): ar-2i-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const R = t => S('oafrm', t);
const SRC = {
  mgr: R('Accounts Receivable Manager (Job Role)'),
  mgrseg: R('Accounts Receivable Manager Segregated Role (Job Role)'),
  spec: R('Accounts Receivable Specialist (Job Role)'),
  specseg: R('Accounts Receivable Specialist Segregated Role (Job Role)'),
  bmseg: R('Billing Manager Segregated Role (Job Role)'),
  bsseg: R('Billing Specialist Segregated Role (Job Role)'),
  cm: R('Credit Manager (Job Role)'),
};

FFA.topics['ar-2i-1'] = T(['mgr', 'mgrseg', 'spec', 'specseg', 'bmseg', 'bsseg', 'cm'], c => ({
  learn: `<ul><li>The predefined Receivables, billing and credit job roles.</li><li>How the segregated roles split billing from receipts.</li></ul>`,
  usecases: `<ul><li>Vision India separates invoice entry from cash application.</li><li>Vision US gives its credit team the Credit Manager role.</li></ul>`,
  concept: `<table><tr><th>Job role</th><th>Oracle description (paraphrased)</th></tr>
    <tr><td>Accounts Receivable Manager</td><td>Manages all receivables activity: policy and controls, processes, issues, balance analysis, reports${c('mgr')}</td></tr>
    <tr><td>Accounts Receivable Specialist</td><td>Handles customer payments: receiving payments and remittance advice, cash handling, processing and applying payments${c('spec')}</td></tr>
    <tr><td>Accounts Receivable Manager Segregated Role</td><td>Receipts, customer setup and maintenance, accounting and receivables setup${c('mgrseg')}</td></tr>
    <tr><td>Accounts Receivable Specialist Segregated Role</td><td>Manages receivables payments${c('specseg')}</td></tr>
    <tr><td>Billing Manager Segregated Role</td><td>Creates and manages receivables transactions, revenue management and related tasks${c('bmseg')}</td></tr>
    <tr><td>Billing Specialist Segregated Role</td><td>Manages customer billing${c('bsseg')}</td></tr>
    <tr><td>Credit Manager</td><td>Sets credit policies, controls and limits; oversees credit activity and authorizes exceptions${c('cm')}</td></tr></table>`,
  process: `<ol><li>Review each role's hierarchy, duties, privileges and data security policies in the Security Reference${c('mgr')}.</li>
    <li>Decide whether to use the standard or the segregated roles${c('mgrseg')}${c('bmseg')}.</li>
    <li>Copy roles to trim privileges where needed, and grant business unit data access.</li></ol>`,
  accounting: `<p>Roles grant access only; they don't change accounting.</p>`,
  config: `<table><tr><th>Role</th><th>Some inherited roles</th></tr>
    <tr><td>Accounts Receivable Manager</td><td>Accounts Receivable Setup Maintenance, Billing Management, Bills Receivable Management, Customer Maintenance${c('mgr')}</td></tr>
    <tr><td>Accounts Receivable Specialist</td><td>Accounts Receivable Monitoring, Billing Management, Bills Receivable Management, Customer Maintenance${c('spec')}</td></tr>
    <tr><td>Billing Manager Segregated Role</td><td>Accounts Receivable Setup Maintenance, Billing Management, Customer Maintenance Segregated${c('bmseg')}</td></tr>
    <tr><td>Billing Specialist Segregated Role</td><td>Billing Management, Bills Receivable Management, Customer Maintenance Segregated${c('bsseg')}</td></tr></table>`,
  flow: [['Review', 'Role hierarchies'], ['Choose', 'Standard or segregated'], ['Tailor', 'Copy and trim'], ['Grant', 'Business unit access']],
  example: `<p>Vision India's billing team gets Billing Specialist Segregated Role and its cash team Accounts Receivable Specialist Segregated Role, so billing and receipts sit with different people${c('bsseg')}${c('specseg')}. ⚠ Unverified — field knowledge: confirm the inherited duties in the Security Reference before relying on the split.</p>`,
  gotchas: `<ul><li>The standard Accounts Receivable Specialist also inherits Billing Management, so it isn't billing-free${c('spec')}.</li>
    <li>The Credit Manager role covers Credit Management; see <a href="#t--ar--ar-1l-2">AR 1L.2</a> for analyst roles${c('cm')}.</li></ul>`,
  reports: `<p>The Security Reference lists each role's duties, privileges and data security policies${c('mgr')}.</p>`,
  security: `<p>Use the segregated roles when billing and cash must be split${c('bmseg')}${c('specseg')}.</p>`,
  takeaways: `<ul><li>Manager, Specialist, and their segregated versions.</li><li>Billing roles are separate only in the segregated set.</li></ul>`,
}));
})();
