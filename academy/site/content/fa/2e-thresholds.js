// Section 2E (Capitalization thresholds): fa-2e-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  ov: I('Overview of Capitalization Threshold Amounts'),
  en: I('Enable Capitalization Thresholds'),
  set: I('Set Capitalization and Low Value Thresholds'),
  val: I('Validate Capitalization Threshold Results'),
  post: I('How to Default Asset Status to Post for Payables Invoice Lines'),
};

FFA.topics['fa-2e-1'] = T(['ov', 'en', 'set', 'val', 'post'], c => ({
  learn: `<ul><li>Automatically expensing or capitalizing lines by cost.</li><li>Low-value assets that are capitalized but fully depreciated at once.</li><li>Defaulting Payables lines straight to Post.</li></ul>`,
  usecases: `<ul><li>Vision US expenses anything below 3,000 USD and fully depreciates items between 3,000 and 5,000.</li><li>Vision Gulf keeps its threshold in USD although its ledger is AED.</li></ul>`,
  concept: `<p>Prepare Asset Transaction Data compares each Payables or FBDI addition line with the thresholds and decides how to treat it${c('ov')}:</p>
    <ul><li><b>Below the capitalization threshold:</b> expensed.</li><li><b>At or above the capitalization threshold but below the low value threshold:</b> capitalized as a low-value asset and fully depreciated.</li><li><b>At or above the low value threshold:</b> capitalized.</li></ul>
    <p>The <b>threshold type</b> compares either total cost (Cost) or cost per unit (Unit). Seven units at 4,400 each total 30,800, so with a 5,000 threshold Cost capitalizes them but Unit expenses them${c('ov')}.</p>
    <p>A threshold in a foreign currency is converted at the threshold conversion rate type on the date placed in service. This needs the Capitalization Threshold in Foreign Currency opt-in${c('ov')}.</p>`,
  process: `<ol><li>Manage Fixed Assets Lookups: in ORA_FA_ALLOW_CAP_THRESHOLD add a code equal to the book name, enabled${c('en')}.</li>
    <li>Manage Asset Books > Advanced Rules: set the threshold type, threshold currency and rate type (if opted in), and the capitalization and low value threshold amounts${c('set')}.</li>
    <li>Optionally, on each category's Default Rules tab, set category thresholds and the low-value method, life and prorate convention. These override the book${c('set')}.</li>
    <li>Add assets from Payables or FBDI, then Additions infotile > Actions > Prepare Additions Automatically to run Prepare Asset Transaction Data${c('val')}.</li>
    <li>Check the results on Edit Source Line. Evaluation ticked means the line was validated, and Low value asset is ticked for low-value lines${c('val')}.</li></ol>`,
  accounting: `<p>Expensed lines don't become capitalized assets. Low-value assets get the low-value method from the category and are fully depreciated in the period of acquisition or the first year${c('ov')}${c('val')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Capitalization Threshold Type</td><td>Cost or Unit${c('set')}</td></tr>
    <tr><td>Capitalization Threshold Amount</td><td>Below this, expensed${c('set')}</td></tr>
    <tr><td>Low Value Threshold Amount</td><td>Below this (and at or above capitalization), low value. Set it equal to the capitalization amount if you don't need low value${c('set')}</td></tr>
    <tr><td>Threshold Currency / Conversion Rate Type</td><td>Foreign-currency threshold (opt-in)${c('set')}</td></tr>
    <tr><td>Default status to Post for Payables invoice lines</td><td>Book Invoice Rules tab. Lines go to Post once category, location and expense account are defaulted${c('post')}</td></tr>
    <tr><td>Suppress defaulting status to Post for Payables invoice lines</td><td>Category override${c('post')}</td></tr></table>`,
  flow: [['Lookup', 'ORA_FA_ALLOW_CAP_THRESHOLD'], ['Book thresholds', 'Advanced Rules'], ['Category override', 'Optional'], ['Prepare Asset Transaction Data', 'Expense, low value or capitalize'], ['Review', 'Edit Source Line']],
  example: `<p>Vision US sets a capitalization threshold of 3,000 and a low value threshold of 5,000. A 2,500 printer is expensed, a 4,000 laptop is capitalized as low value and fully depreciated, and a 9,000 server is capitalized normally${c('ov')}.</p>`,
  gotchas: `<ul><li>Validation runs once per line. Later edits don't revalidate it${c('val')}.</li>
    <li>A cost adjustment after addition doesn't change low-value status. To switch, adjust the Low value checkbox and the method${c('val')}.</li>
    <li>Don't use Default status to Post if additions need approval, required DFF segments exist, or segregation of duties is on${c('post')}.</li>
    <li>Mass copy evaluates thresholds for tax books independently${c('val')}.</li></ul>`,
  reports: `<p>Validation results show on Edit Source Line${c('val')}.</p>`,
  security: `<p>Setup task for implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Below capitalization: expense. Between the thresholds: low value. Above: capitalize.</li><li>Category thresholds override the book.</li><li>Validation happens once per line.</li></ul>`,
}));
})();
