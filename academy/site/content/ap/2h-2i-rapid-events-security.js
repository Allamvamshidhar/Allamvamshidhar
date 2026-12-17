// Sections 2H (rapid implementation, business events) and 2I (security) ap-2h-1, ap-2h-2, ap-2i-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const IP = t => S('faipp', t), R = t => S('oafrm', t);
const SRC = {
  rapid: IP('Overview of Invoice and Payment Configuration for Rapid Implementation'),
  common: IP('Guidelines for Common Options for Payables and Procurement'),
  pub: IP('Overview of Public Business Events'),
  apev: IP('Business Events for Payables'),
  approf: IP('Enable the Payables Business Events Profile Option'),
  ibyev: IP('Business Events for Payments'),
  ibyprof: IP('Enable the Payments Business Events Profile Option'),
  spec: R('Accounts Payable Specialist (Job Role)'),
  sup: R('Accounts Payable Supervisor (Job Role)'),
  isup: R('Accounts Payable Invoice Supervisor (Job Role)'),
  psup: R('Accounts Payable Payment Supervisor (Job Role)'),
  mgr: R('Accounts Payable Manager (Job Role)'),
};

FFA.topics['ap-2h-1'] = T(['rapid', 'common'], c => ({
  learn: `<ul><li>What the rapid implementation task list covers for Payables.</li></ul>`,
  concept: `<p>The task list <b>Define Invoicing and Payments Configuration for Rapid Implementation</b> holds the Payables setup tasks that are required or used often${c('rapid')}. When you define Common Options for Payables and Procurement for a new business unit, its invoice and payment options are created with default values${c('rapid')}${c('common')}.</p>`,
  process: `<ol><li>Define common options for the new BU (see <a href="#t--ap--ap-2a-1">2A.1</a>)${c('common')}.</li><li>Review the defaulted invoice and payment options${c('rapid')}.</li><li>Use the standard implementation template for anything the rapid list doesn't include${c('rapid')}.</li></ol>`,
  example: `<p>When Vision Gulf FZE is added as a BU, defining its common options creates its invoice and payment options automatically. The team then changes only what differs from the defaults${c('rapid')}.</p>`,
  takeaways: `<ul><li>Common options first; invoice and payment options are created with defaults.</li></ul>`,
}));

FFA.topics['ap-2h-2'] = T(['pub', 'apev', 'approf', 'ibyev', 'ibyprof'], c => ({
  learn: `<ul><li>Which Payables and Payments events can trigger outside integrations.</li><li>How to enable them.</li></ul>`,
  concept: `<p>A public (business) event sends a signal with a payload when something happens, such as an invoice being created. Integrations subscribe through Oracle Integration Cloud's ERP Cloud Adapter${c('pub')}.</p>`,
  config: `<table><tr><th>Event</th><th>Profile option</th><th>First release</th></tr>
      <tr><td>Payables Invoice Created / Approved / Canceled / Validated</td><td>AP: Enable Business Events</td><td>18C${c('apev')}</td></tr>
      <tr><td>Invoice Hold Applied / Released</td><td>AP: Enable Business Events</td><td>18B${c('apev')}</td></tr>
      <tr><td>Payables Payment Created</td><td>AP: Enable Business Events</td><td>18C${c('apev')}</td></tr>
      <tr><td>Payables Payment Voided</td><td>AP: Enable Business Events</td><td>19A${c('apev')}</td></tr>
      <tr><td>Payment File Created</td><td>IBY: Enable Business Events</td><td>18C${c('ibyev')}</td></tr></table>`,
  process: `<ol><li>Setup and Maintenance › <b>Manage Administrator Profile Values</b>${c('approf')}.</li><li>Search for AP: Enable Business Events (or IBY: Enable Business Events for Payments)${c('approf')}${c('ibyprof')}.</li><li>Set Yes at site level and save${c('approf')}.</li></ol>`,
  example: `<p>Vision US sends Payables Invoice Validated to its procurement portal so requesters see when their invoices are ready to pay${c('apev')}.</p>`,
  gotchas: `<ul><li>Payables events fire for the UI and REST only. They don't fire for scheduled processes such as Import Payables Invoices, or for SOAP web services${c('apev')}.</li></ul>`,
  takeaways: `<ul><li>Two profile options: AP: and IBY: Enable Business Events.</li><li>No events from import or SOAP.</li></ul>`,
}));

FFA.topics['ap-2i-1'] = T(['spec', 'sup', 'isup', 'psup', 'mgr'], c => ({
  learn: `<ul><li>The predefined Payables job roles and what each does.</li></ul>`,
  concept: `<table><tr><th>Job role</th><th>Oracle description (paraphrased)</th></tr>
      <tr><td>Accounts Payable Specialist</td><td>Enters invoices accurately and matches them to the right POs or receipts${c('spec')}</td></tr>
      <tr><td>Accounts Payable Supervisor</td><td>Oversees specialists, runs pay runs, resolves non-data-entry holds${c('sup')}</td></tr>
      <tr><td>Accounts Payable Invoice Supervisor</td><td>Responsible for creating invoices${c('isup')}</td></tr>
      <tr><td>Accounts Payable Payment Supervisor</td><td>Responsible for managing payments; includes Disbursement Process Management and Disbursement Data Management duties${c('psup')}</td></tr>
      <tr><td>Accounts Payable Manager</td><td>Manages the department, overrides exceptions, analyses balances, submits income tax and withholding reports${c('mgr')}</td></tr></table>`,
  example: `<p>For segregation of duties, Vision India gives its invoice team Accounts Payable Specialist and its treasury team Accounts Payable Payment Supervisor, so the person who enters an invoice can't also pay it${c('spec')}${c('psup')}. ⚠ Unverified — field knowledge: check the role hierarchies in the Security Reference first. Some roles inherit both invoice and payment duties.</p>`,
  security: `<p>The full role hierarchies, duties, privileges and data security policies are in the Security Reference for Financials pages linked under Sources${c('spec')}.</p>`,
  takeaways: `<ul><li>Five predefined AP job roles.</li><li>Copy and trim them to match your segregation of duties.</li></ul>`,
}));
})();
