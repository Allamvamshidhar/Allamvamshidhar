// Section 1L (Credit Management): ar-1l-1 to ar-1l-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  ov: U('Overview of Credit Management'),
  cf: U('Components of a Credit Case Folder'),
  hier: U('How the Credit Limit is Derived in a Party Hierarchy'),
  dp: U('Overview of Data Points'),
  dpupd: U('Guidelines for Updating Data Points in a Credit Case Folder'),
  rec: U('Guidelines for Entering Recommendations for Customer Credit'),
  appr: U('Credit Case Folder Approvals'),
  per: U('How You Run Periodic Credit Reviews'),
  exceed: U('When does a customer exceed the credit limit?'),
  fail: U('How can I review a credit checking failure?'),
  addl: U('How can I use additional data points?'),
  sumupd: U('What happens when the summary tables are updated?'),
  pts: U('What are points earned and weighted points earned?'),
  close: U('What happens when I close a credit case folder?'),
  cwr: U("What's the difference between closing, withdrawing and rejecting a case folder?"),
  prof: I('Components of the Credit Profile'),
  roles: I('Credit Analysts and Credit Managers'),
  sm: I('Create a Scoring Model'),
  calc: I('How You Define a Scoring Model Calculation'),
  tmpl: I('Create a Credit Case Folder Template'),
  sum: I('How You Maintain the Summary Tables for Data Points'),
  third: I('How You Import Third-Party Credit Data for Data Points'),
  rating: I("What's the difference between credit rating and credit classification?"),
  nocur: I('What happens if no credit currency is defined?'),
  smedit: I("Why can't I edit or delete a scoring model?"),
  smadd: I("Why can't I add data points to a scoring model?"),
  nullz: I("What's the difference between a null data point value and a zero data point value?"),
  dflt: I('How can I assign a default case folder template?'),
};

FFA.topics['ar-1l-1'] = T(['ov', 'cf', 'hier', 'dpupd', 'rec', 'appr', 'per', 'exceed', 'fail', 'sumupd', 'close', 'cwr'], c => ({
  learn: `<ul><li>What starts a credit review and what a case folder holds.</li><li>Recommendations and approvals.</li><li>Periodic reviews and credit limits in a party hierarchy.</li></ul>`,
  usecases: `<ul><li>A Vision US order fails credit check; the analyst reviews and approves a higher limit.</li><li>Vision Gulf reviews high-risk customers quarterly.</li></ul>`,
  concept: `<p>Credit reviews start when a customer fails a credit authorization, is picked up by Periodic Credit Review, or an analyst starts one. Each review is a [[Credit case folder|credit case folder]], worked in the Credit Reviews work area${c('ov')}.</p>
    <p>Review types: Ad Hoc Review, Credit Checking Failure, Periodic Review. The template is chosen by credit classification and review type, or the default template if there's no classification${c('cf')}.</p>
    <p>Available credit = credit limit − open credit authorizations − open receivables. At or above the limit (in the credit currency), a review starts${c('exceed')}.</p>`,
  process: `<ol><li>Open the case folder; complete data points (system-derived ones can't be edited) and calculate the score${c('dpupd')}.</li>
    <li>Enter recommendations${c('rec')}.</li>
    <li>Approve, or approve and name the next approver; status goes Pending Approval, then Approved, then Closed once recommendations are applied${c('appr')}.</li>
    <li>Withdraw to change a folder in approval; a reviewer can reject it back to the analyst${c('cwr')}.</li></ol>`,
  config: `<table><tr><th>Recommendation</th><th>Effect${c('rec')}</th></tr>
    <tr><td>No change</td><td>Profile stays; a credit-checking-failure request is denied</td></tr>
    <tr><td>Approve / Decline Source Transaction Credit Request</td><td>Credit Checking Failure only; approve creates an authorization even without enough credit</td></tr>
    <tr><td>Place / Release customer from credit hold</td><td>Hold or release</td></tr>
    <tr><td>Set credit classification, credit limit, order amount limit, credit review cycle, next review date</td><td>Updates the credit profile</td></tr></table>`,
  example: `<p>Vision US's party hierarchy: parent limit USD 10 million; one child has USD 4 million; two children without limits share the other 6 million. A child-limit increase must not push the children's total above the parent${c('hier')}${c('rec')}.</p>`,
  gotchas: `<ul><li>Party hierarchies are used only if the Hierarchy Type for Credit Management profile option names one (default None)${c('hier')}.</li>
    <li>Periodic Credit Review includes only profiles with both Credit Review Cycle and Next Review Date, on or before today; it can't run for a subset${c('per')}.</li>
    <li>You can save a folder with missing required data points, but not approve it${c('dpupd')}.</li>
    <li>Missing system data: run Process Receivables Transactions for Customer Account Summaries, then Refresh Data on the folder${c('sumupd')}${c('dpupd')}.</li>
    <li>Closed folders can't be reopened; closing raises the Credit Case Folder Closure business event${c('close')}${c('cwr')}.</li>
    <li>Each failed request from an account gets its own case folder${c('cf')}.</li></ul>`,
  reports: `<p>Periodic Credit Review Report: new folders created and customers with folders already active${c('per')}. Credit Checking Request Information shows a failure's details${c('fail')}.</p>`,
  takeaways: `<ul><li>Three triggers, one case folder each.</li><li>Recommendations update the profile once approved.</li></ul>`,
}));

FFA.topics['ar-1l-2'] = T(['prof', 'roles', 'dp', 'addl', 'sm', 'calc', 'pts', 'tmpl', 'sum', 'third', 'rating', 'nocur', 'smedit', 'smadd', 'nullz', 'dflt'], c => ({
  learn: `<ul><li>Credit profile fields.</li><li>Data points, scoring models and how the score is calculated.</li><li>Case folder templates and analyst/manager roles.</li></ul>`,
  usecases: `<ul><li>Vision India sets INR credit limits with 10% tolerance for distributors.</li><li>Credit managers score new customers on payment history.</li></ul>`,
  concept: `<p>The credit profile sits at customer (party, credit-only) or customer account level. Account settings apply to all sites${c('prof')}.</p>
    <p>A data point is one item of credit information. Categories include Aging, Bank References, Billing and Payments, Business Information and Credit, Collateral, Financial Data, Guarantors, References, Trade References, Venture Funding and Additional. Only scorable ones go into a [[Scoring model|scoring model]]${c('dp')}${c('smadd')}.</p>
    <p>Score = sum of (points earned × weight share), rounded to a whole number${c('calc')}${c('sm')}.</p>`,
  config: `<table><tr><th>Credit profile field</th><th>Meaning${c('prof')}</th></tr>
    <tr><td>Credit Limit, Order Amount Limit, Credit Currency, Tolerance</td><td>Limits in the credit currency; tolerance % above the limit</td></tr>
    <tr><td>Credit Classification</td><td>Picks the case folder template with the review type</td></tr>
    <tr><td>Credit Analyst</td><td>Default owner of case folders</td></tr>
    <tr><td>Credit Review Cycle, Last/Next Review Date</td><td>Quarterly, Semiannually, Annually</td></tr>
    <tr><td>Include in credit check</td><td>On by default</td></tr>
    <tr><td>Credit hold</td><td>Order Management holds orders; no AutoInvoice import from it; manual invoices still allowed</td></tr>
    <tr><td>Risk Code, Credit Rating</td><td>Notes only, no program use${c('rating')}</td></tr></table>`,
  process: `<ol><li>Assign the credit manager role (ORA_AR_CREDIT_MANAGER_JOB) and build an analyst role from it without Manage Credit Review Advanced${c('roles')}.</li>
    <li>Create scoring models: currency, Convert Null Values to Zero Values, data points, weights, ranges with scores (no gaps or overlaps)${c('sm')}.</li>
    <li>Create case folder templates per credit classification and review type, with required/optional data points and optional scoring model; set one default${c('tmpl')}${c('dflt')}.</li>
    <li>Schedule Process Receivables Transactions for Customer Account Summaries; import third-party data with Import Credit Data${c('sum')}${c('third')}.</li></ol>`,
  example: `<p>A Vision US model weights Percentage of Invoices Paid Late 75 and DSO 25. A customer at 57% late (range 10–60, score 50) and 15 days DSO (range 10–25, score 60) scores 50 × 0.75 + 60 × 0.25 = 52.5, shown as 53${c('calc')}${c('sm')}.</p>`,
  gotchas: `<ul><li>Scoring models in use can't be edited or deleted, only disabled or end-dated; end dates can't be changed once saved${c('smedit')}${c('sm')}.</li>
    <li>With Convert Null Values to Zero Values off, null data points stop the score until entered${c('sm')}. Null means no activity; zero means activity but no current value${c('nullz')}.</li>
    <li>No credit currency on profiles: AR: Default Credit Management Currency, else USD${c('nocur')}.</li>
    <li>Only one active, enabled template per classification and review type; the default must have no end date${c('tmpl')}${c('dflt')}.</li>
    <li>Analysts can reassign only their own folders; managers reassign and approve for the team${c('roles')}.</li>
    <li>Additional category: 15 user data points (6 alphanumeric, 6 numeric, 3 date)${c('addl')}. Points earned vs weighted points earned${c('pts')}.</li></ul>`,
  security: `<p>Credit manager: ORA_AR_CREDIT_MANAGER_JOB; credit analyst: your own role copied from it with fewer privileges${c('roles')}.</p>`,
  takeaways: `<ul><li>Profile → template → scoring model.</li><li>Keep summary data fresh.</li></ul>`,
}));
})();
