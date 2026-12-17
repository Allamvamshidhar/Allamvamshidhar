// Section 2F: Invoice processing and approval setup ap-2f-1, ap-2f-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const IP = t => S('faipp', t);
const SRC = {
  img: IP('How Integrated Invoice Imaging Works for Oracle Cloud Implementations'),
  email: IP('Considerations for Receiving Invoice Images from Email'),
  appr: IP('How Invoices Are Approved'),
  attr: IP('Attributes for Invoice Approval Rules'),
};

FFA.topics['ap-2f-1'] = T(['img', 'email'], c => ({
  learn: `<ul><li>How the integrated imaging flow works end to end.</li><li>Routing attributes in the email subject.</li></ul><p>For Intelligent Document Recognition options see <a href="#t--ap--ap-1c-12">1C.12</a>.</p>`,
  concept: `<p>Integrated invoice imaging gives scanned image import, intelligent character recognition and automatic invoice creation, and routes exceptions to AP staff${c('img')}.</p>`,
  process: `<ol><li>Get the designated email address when you sign up for the service${c('img')}.</li>
    <li>Tell suppliers your imaging requirements (for example TIFF at 300 dpi minimum), or scan paper invoices yourself${c('img')}.</li>
    <li>The solution checks for new images every minute and creates invoices${c('img')}.</li>
    <li>Invoices with exceptions are marked incomplete and appear in the Scanned information tile on the Invoices landing page${c('img')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
      <tr><td>Routing attributes in subject</td><td>Up to four, after an underscore (_) separator, in a fixed order${c('email')}</td></tr>
      <tr><td>Routing Attribute 1</td><td>Can override the default business unit on an unmatched scanned invoice${c('email')}</td></tr>
      <tr><td>Incomplete invoices</td><td>A preconfigured rule routes them to users with View Scanned Payables Invoice privilege${c('email')}</td></tr>
      <tr><td>Attachments</td><td>Single or multi-page, one or several invoices per attachment, several attachments per email${c('email')}</td></tr></table>`,
  example: `<p>Vision US scanning staff change the subject "INV-88 attached" to "INV-88 attached_Urgent_Plant-1". "Urgent" becomes Routing attribute 1 and a routing rule assigns it to the senior AP specialist, as in Oracle's example${c('email')}.</p>`,
  gotchas: `<ul><li>If an attribute is longer than its maximum length, the imaging process errors. Oracle's worked limit for all attributes together is 170 characters${c('email')}.</li>
    <li>The attribute number isn't linked to a category, so values must always be in the same order${c('email')}.</li></ul>`,
  takeaways: `<ul><li>Email → recognition → invoice; exceptions go to the Scanned tile.</li><li>Subject attributes drive routing.</li></ul>`,
}));

FFA.topics['ap-2f-2'] = T(['appr', 'attr'], c => ({
  learn: `<ul><li>Turning on invoice approval and where its rules live.</li><li>What attributes rules can use.</li></ul><p>How approvals run day to day is in <a href="#t--ap--ap-1e-1">1E.1</a>.</p>`,
  process: `<ol><li>Enable <b>Invoice Approval</b> on Manage Invoice Options for the BU${c('appr')}.</li>
    <li>Use the default rules or change them with <b>Manage Task Configuration for Financials</b>${c('appr')}.</li>
    <li>Submit approval from the invoice, or schedule <b>Initiate Invoice Approval Workflow</b>${c('appr')}.</li></ol>`,
  concept: `<p>Predefined rules: invoices of 1000 or more need approval by the requester's immediate supervisor; invoices under 1000 are approved automatically${c('appr')}. Header-level approval means approvers approve or reject the whole invoice${c('appr')}.</p>`,
  config: `<p>Oracle publishes the full list of attributes for invoice approval rules. Header examples: Invoice Amount, Business Unit Name, Supplier Name, Supplier Type, Pay Group Lookup Code, Requester Name, Is Matched, PO Number, Routing Attribute 1-5, Descriptive Flexfield Attribute 1-15${c('attr')}.</p>`,
  example: `<p>Vision Gulf adds a rule on Invoice Amount and Business Unit Name so invoices above AED 50,000 also go to the finance manager. Unmatched invoices (Is Matched = false) can go to the cost-centre owner${c('attr')}.</p>`,
  gotchas: `<ul><li>Approvers can respond from email, the Worklist, the Invoices landing page or Edit Invoice${c('appr')}.</li><li>Oracle states the 1000 threshold without a currency${c('appr')}. ⚠ Unverified — field knowledge: review it for INR and AED business units before go-live.</li></ul>`,
  takeaways: `<ul><li>Turn on in invoice options; rules in Manage Task Configuration for Financials.</li></ul>`,
}));
})();
