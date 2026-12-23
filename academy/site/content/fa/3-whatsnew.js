// Section 3: What's New 26A–27A for Assets (fa-3-1). Sources: Financials What's New readiness pages.
(function () {
const T = (keys, fn) => FFA.topic(SRC, keys, fn);
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const SRC = {
  auto: W('26a', 'f41827', 'Automated Asset Creation from Payables Invoices'),
  sec: W('26a', 'f41861', 'Direct Asset Transactions in Secondary Ledger Tax Books with Different Currency'),
  rou: W('26a', 'f41927', 'Foreign Currency Lease Right-of-Use Asset Remeasurement'),
  inq: W('26c', 'f49378', 'Fixed Asset Inquiry Assistant'),
  rreq: W('26c', 'f49477', 'Retirement Request Assistant'),
  ret: W('26c', 'f49559', 'Retirement Assistant'),
  rest: W('26c', 'f43609', 'Attributes for Asset Addition Using ERP Integration REST API'),
  add: W('26d', 'f50889', 'Asset Additions Assistant'),
  proj: W('26d', 'f50895', 'Depreciation Expense Projection Assistant'),
  acq: W('26d', 'f50899', 'Asset Acquisition Cost Analyst'),
  taxadj: W('26d', 'f50297', 'Depreciation adjustment for tax book'),
  nsp: W('26d', 'f50484', 'Leases with nonstandard payment schedules'),
  part: W('27a', 'f53088', 'Partial transfer of asset from one book to another book'),
  reas: W('27a', 'f52326', 'Lease reassessments'),
  exp: { label: 'Oracle Cloud Applications › Current Opt-In Expirations', url: 'https://docs.oracle.com/en/cloud/saas/readiness/common/opt-in-features/optincurrent.html' },
};

FFA.topics['fa-3-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Assets features in 26A–26D, and what 27A brings.</li><li>How each one is enabled.</li><li>Related Lease Accounting opt-ins that become mandatory.</li></ul>`,
  concept: `<p>Themes across 26A–26D: automatic asset creation from Payables, tax books that work independently of the corporate book, prior-year tax depreciation adjustments, and AI assistants for inquiry, additions, retirements, depreciation projection and acquisition analysis. 27A adds partial transfers between books. Read each feature's "Steps to enable and configure" before relying on it.</p>`,
  config: `
    <table><tr><th>Update</th><th>Feature</th><th>What it does</th><th>How to enable</th><th>Course topic</th></tr>
      <tr><td>26A</td><td>Automated asset creation from Payables invoices</td><td>Location can default from the customer location (drop ship). Lines are set to Post when category and assignments default, and a default book is assigned from the second balancing segment of the clearing account${c('auto')}</td><td>Manage Asset Books: enable Default status to Post for Payables invoice lines and Second balancing${c('auto')}</td><td>1B.2, 2C.1</td></tr>
      <tr><td>26A</td><td>Direct transactions in secondary-ledger tax books with a different currency</td><td>Additions, adjustments and book transfers in such tax books without depending on the corporate book. Enter cost in the tax book currency or a conversion rate${c('sec')}</td><td>Download the latest Mass Additions and Mass Adjustments import templates; use the FA_MC_MASS_RATES sheet${c('sec')}</td><td>1B.6, 1F.1</td></tr>
      <tr><td>26C</td><td>Fixed Asset Inquiry Assistant</td><td>Conversational asset details (general, financial, depreciation, distribution) and current-period activity, one book at a time${c('inq')}</td><td>Set up the documented roles and privileges; open it from Explore on the AI Agents page${c('inq')}</td><td>1A.1</td></tr>
      <tr><td>26C</td><td>Retirement Request Assistant and Retirement Assistant</td><td>Employees request retirement of assets assigned to them; accountants review, retire by asset, serial or tag number, and fix failures${c('rreq')}${c('ret')}</td><td>Request assistant: roles and privileges. Retirement Assistant: no steps, but book data access is needed${c('rreq')}${c('ret')}</td><td>1G.1</td></tr>
      <tr><td>26C</td><td>Impairment attributes in addAsset REST</td><td>Add assets with impairment reserve and YTD impairment${c('rest')}</td><td>Review the REST service definition${c('rest')}</td><td>1B.4, 1K.1</td></tr>
      <tr><td>26D</td><td>Asset Additions Assistant</td><td>Create assets by conversation, save drafts and submit later; category defaults expense account and rules${c('add')}</td><td>Roles and privileges; only books with data access${c('add')}</td><td>1B.1</td></tr>
      <tr><td>26D</td><td>Depreciation Expense Projection Assistant</td><td>Submit and analyze projections by period range, category and location${c('proj')}</td><td>Roles and privileges${c('proj')}</td><td>1D.3</td></tr>
      <tr><td>26D</td><td>Asset Acquisition Cost Analyst</td><td>Summarize additions and adjustments by source system, with supplier-level insight and drill-down to invoices${c('acq')}</td><td>Roles and privileges${c('acq')}</td><td>1N.1</td></tr>
      <tr><td>26D</td><td>Depreciation adjustment for tax book</td><td>Adjust depreciation for a closed prior fiscal year in a tax book; reflected in that year and each later year${c('taxadj')}</td><td>Nothing to enable. Set the depreciation tax adjustment natural account on the book (CSV export/import), then load Mass Adjustments with Transaction Type TAX${c('taxadj')}</td><td>1F.1</td></tr>
      <tr><td>27A (Upcoming)</td><td>Partial transfer to another book</td><td>Move part of an asset, distribution-based, to a new asset in the same or a different book or ledger, by gross or NBV method${c('part')}</td><td>Manage Asset Books: Allow transfer to another book. FBDI or REST only${c('part')}</td><td>1E.2</td></tr></table>
    <p><b>Lease Accounting opt-ins</b> (a separate offering from Assets leases): foreign-currency ROU remeasurement (26A) becomes mandatory in 26C${c('rou')}; nonstandard payment schedules (26D) in 27B${c('nsp')}; lease reassessments (27A) in 27C${c('reas')}.</p>
    <p><b>Opt-in expirations</b>: the Assets entries on the current Opt-In Expirations page all expired before 26A. The latest is the annuity depreciation method, which expired in 25B${c('exp')}.</p>`,
  example: `<p>Vision US enables Default status to Post for Payables invoice lines and Second balancing on its corporate book. A drop-ship laptop invoice arrives with category and assignments defaulted, so the line goes straight to Post and becomes an asset in the next Post Mass Additions run${c('auto')}.</p>
    <p>Vision US's tax authority finalizes FY2025 depreciation in mid-2026. Vision US loads a TAX-type mass adjustment for FY2025 into the tax book. The change flows through FY2025 to the current year${c('taxadj')}.</p>`,
  gotchas: `<ul><li>Don't enable Default status to Post where additions need approval, required flexfield segments exist, or segregation of duties is on${c('auto')}.</li>
    <li>Partial transfers can't go to an existing asset. They aren't source-line or cost based, and total units moved must be a whole number. Source lines stay on the source asset${c('part')}.</li>
    <li>The Inquiry Assistant handles one book at a time; the Additions Assistant doesn't show alternate ledger currencies${c('inq')}${c('add')}.</li></ul>`,
  takeaways: `<ul><li>26A: automatic asset creation from Payables; independent secondary-ledger tax books.</li><li>26C–26D: assistants for inquiry, retirement, additions, projection and acquisition analysis; prior-year tax depreciation adjustments.</li><li>27A: partial transfers between books.</li><li>No Assets opt-ins pending expiry.</li></ul>`,
}));
})();
