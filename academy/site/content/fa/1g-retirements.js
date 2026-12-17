// Section 1G (Retirements): fa-1g-1 … fa-1g-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  con: A('Considerations for Retiring Assets'),
  dep: A('How Depreciation for Retirements Is Calculated'),
  je: A('Review Journal Entries for Retirement Transactions'),
  part: A('Partially Retire an Asset'),
  sub: A('What happens to subcomponent assets if I retire a parent asset?'),
  rein: A('Reinstate Assets'),
  rdep: A('How Depreciation for Reinstatements Is Calculated'),
  rje: A('Review Journal Entries for Reinstatement Transactions'),
  what: A("What's a reinstatement?"),
  imp: A('How Mass Retirements Import Data Is Processed'),
  proc: A('How Mass Retirements Are Processed'),
  mc: A('Perform a Mass Cost Retirement'),
  wb: A('Perform a Mass Retirement Using an Integrated Workbook'),
  sl: A('Perform a Source Line Retirement Using an Integrated Workbook'),
  mr: A('Perform a Mass Reinstatement'),
  ib: A('How Asset Retirements Are Synchronized Between Installed Base and Oracle Assets'),
  ibs: A('Synchronize Asset Retirements Between Installed Base and Oracle Assets'),
};

FFA.topics['fa-1g-1'] = T(['con', 'dep', 'je', 'part', 'sub', 'mc'], c => ({
  learn: `<ul><li>When to retire an asset, and full compared with partial retirement.</li><li>Unit, cost and source line retirements.</li><li>How gain or loss is calculated and journalled.</li></ul>`,
  usecases: `<ul><li>Vision India sells an old printing press.</li><li>Vision US scraps 5 of 10 desks in one asset.</li><li>Vision Gulf writes off a stolen laptop.</li></ul>`,
  concept: `<p>You retire an asset when it is no longer in service, for example stolen, lost, damaged, sold or returned. Retire it fully, or partly if only part is out of service${c('con')}.</p>
    <table><tr><th>Type</th><th>How it works</th><th>Limits</th></tr>
    <tr><td>Unit retirement</td><td>Retire some or all units; the cost retired per unit is calculated</td><td>Not in tax books or for CIP assets${c('con')}</td></tr>
    <tr><td>Cost retirement</td><td>Retire an amount; units stay and the retired cost is spread evenly over them</td><td>Corporate and tax books${c('con')}</td></tr>
    <tr><td>Source line retirement</td><td>Retire the cost of one imported source line</td><td>Partial or full${c('con')}</td></tr></table>
    <p>CIP assets allow only full cost retirements${c('con')}.</p>
    <p><b>Gain or loss</b> = Proceeds of sale − Cost of removal − NBV retired + Revaluation reserve retired. A positive result is a gain${c('je')}.</p>`,
  process: `<ol><li>Retire Assets panel tab: search for the asset${c('part')}.</li><li>Click Retire Cost and enter Cost Retired, or Retire Units and enter Retired Units${c('part')}.</li><li>Enter the other details, such as proceeds of sale, cost of removal and retirement convention${c('part')}${c('mc')}.</li><li>For a parent asset, use View Subcomponents to see affected subcomponents and retire them separately if needed${c('sub')}.</li><li>Submit, then run Create Accounting${c('mc')}.</li></ol>`,
  accounting: `<p>Assets creates entries for each part of the gain or loss: proceeds of sale, cost of removal and NBV retired. It also clears the proceeds and removal clearing accounts. Proceeds come in through Receivables and removal costs through Payables, both via clearing accounts${c('je')}.</p>
    <p>Illustration from Oracle's formula: Vision India retires a press costing 400,000 with 250,000 reserve (NBV 150,000). It sells it for 200,000 and pays 20,000 to remove it. Gain = 200,000 − 20,000 − 150,000 = 30,000${c('je')}.</p>
    <table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Accumulated depreciation</td><td>250,000</td><td></td></tr><tr><td>NBV retired gain</td><td>150,000</td><td></td></tr><tr><td>Asset cost</td><td></td><td>400,000</td></tr>
    <tr><td>Proceeds of sale clearing</td><td>200,000</td><td></td></tr><tr><td>Proceeds of sale gain</td><td></td><td>200,000</td></tr>
    <tr><td>Cost of removal gain</td><td>20,000</td><td></td></tr><tr><td>Cost of removal clearing</td><td></td><td>20,000</td></tr></table>
    <p>For a single net line instead, enter the same gain and loss account on Manage Asset Books. Then enable Merge Matching Lines on the journal line rules in the subledger accounting method${c('je')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Cost Retired / Retired Units</td><td>The amount or units to retire${c('part')}</td></tr>
    <tr><td>Retirement Convention</td><td>Decides whether the asset gets more depreciation in the retirement year, or some is reversed${c('dep')}</td></tr>
    <tr><td>Proceeds of Sale, Cost of Removal</td><td>Feed the gain or loss${c('mc')}${c('je')}</td></tr>
    <tr><td>Retirement Reason</td><td>Why the asset was retired${c('mc')}</td></tr></table>`,
  flow: [['Retire Cost or Retire Units', 'Amount, proceeds, removal'], ['Submit', 'Retirement pending'], ['Calculate Gains and Losses', 'Gain or loss worked out'], ['Create Accounting', 'Journals to GL']],
  example: `<p>Vision US has an asset of 10 desks. It clicks Retire Units and enters 5 Retired Units. Assets calculates the cost retired for those 5 desks${c('part')}${c('con')}.</p>`,
  gotchas: `<ul><li>For several partial retirements on one asset in a period, run Calculate Gains and Losses between them${c('con')}.</li>
    <li>For a partly retired units of production asset, adjust the capacity manually${c('con')}.</li>
    <li>For a method that doesn't depreciate in the retirement year, the year's depreciation is reversed. Flat-rate methods depreciate the remaining cost after a partial retirement${c('dep')}.</li></ul>`,
  reports: `<p>See gain or loss on Asset Inquiry or the Asset Retirements Report${c('je')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Unit retirements aren't allowed in tax books or for CIP.</li><li>Gain or loss = proceeds − removal − NBV retired + revaluation reserve retired.</li><li>Merge Matching Lines gives a single net gain or loss line.</li></ul>`,
}));

FFA.topics['fa-1g-2'] = T(['what', 'rein', 'rdep', 'rje', 'mc'], c => ({
  learn: `<ul><li>What a reinstatement is and its limits.</li><li>How to reinstate an asset retired in error.</li><li>The reversing entries and catch-up depreciation.</li></ul>`,
  usecases: `<ul><li>Vision US retired a computer by mistake that is still in use.</li></ul>`,
  concept: `<p>A <b>reinstatement</b> reverses a retirement to correct an error. You can reinstate individual or mass retirements, but only the most recent processed retirement. You can't reinstate assets retired in a previous fiscal year${c('what')}.</p>
    <p>Assets calculates the depreciation missed while the asset was retired. The amount depends on the retirement convention, the date retired and the period of reinstatement${c('rdep')}.</p>`,
  process: `<ol><li>Reinstate Assets panel tab: select the book and click Search${c('rein')}.</li><li>Select the asset and click Reinstate${c('rein')}.</li><li>Confirm the warning with Yes, then OK${c('rein')}.</li><li>Run Create Accounting (see 1A.2).</li></ol>`,
  accounting: `<p>A reinstatement debits the asset cost, credits accumulated depreciation and reverses the gain or loss. It reverses the proceeds, removal, NBV retired and clearing entries. It also charges the missed and current-period depreciation${c('rje')}.</p>
    <p>Oracle's example, reinstated in the retirement period: cost 4,000; removal 500; proceeds 2,000; current depreciation 250${c('rje')}.</p>
    <table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Asset cost</td><td>4,000</td><td></td></tr><tr><td>Cost of removal clearing</td><td>500</td><td></td></tr><tr><td>Depreciation expense</td><td>250</td><td></td></tr>
    <tr><td>Accumulated depreciation</td><td></td><td>2,750</td></tr><tr><td>Proceeds of sale clearing</td><td></td><td>2,000</td></tr></table>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr><tr><td>Retirement convention, date retired, reinstatement period</td><td>Drive the catch-up depreciation${c('rdep')}</td></tr></table>`,
  flow: [['Reinstate Assets', 'Book and asset'], ['Reinstate', 'Confirm'], ['Entries reversed', 'Cost, reserve, gain or loss'], ['Catch-up depreciation', 'Missed periods']],
  example: `<p>Vision US finds that a computer retired this month is still in use. It reinstates it from the Reinstate Assets tab. The cost and reserve come back, and the month's depreciation is charged${c('rein')}${c('rje')}.</p>`,
  gotchas: `<ul><li>Only the latest retirement can be reinstated, and only within the same fiscal year${c('what')}.</li>
    <li>In a tax book with a different fiscal year, a copied reinstatement can fail (see 1F.1).</li></ul>`,
  reports: `<p>Review the reinstatement entries on the Asset Inquiry Transactions tab${c('rje')}${c('mc')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Reinstate only the latest retirement, in the same fiscal year.</li><li>All retirement entries reverse; missed depreciation is charged.</li></ul>`,
}));

FFA.topics['fa-1g-3'] = T(['proc', 'mc', 'wb', 'sl', 'mr', 'imp', 'ib', 'ibs'], c => ({
  learn: `<ul><li>Retiring and reinstating many assets in one batch.</li><li>The spreadsheet and FBDI routes.</li><li>Synchronizing retirements with Installed Base.</li></ul>`,
  usecases: `<ul><li>Vision US retires every flat-rate PC in a category at year end.</li><li>A Vision US maintenance team terminates a field asset, and Assets retires it too.</li></ul>`,
  concept: `<p>Mass retirements process cost, unit or source line retirements as a batch. Retirements are grouped only by batch number${c('proc')}.</p>
    <p>There are four routes: the Mass tab on Retire Assets${c('mc')}, Retire Assets in Spreadsheet${c('wb')}, the Mass Source Line Retirements workbook${c('sl')}, and the Fixed Asset Mass Retirements Import FBDI template. The template also handles reinstatements and group asset adjustments${c('imp')}.</p>
    <p><b>Installed Base sync:</b> retiring an asset in Assets can terminate the linked SCM Installed Base asset, and the reverse${c('ib')}.</p>`,
  process: `<p><b>Mass cost retirement</b>${c('mc')}</p><ol><li>Retire Assets > Mass tab > Create. Choose the book and Transaction Type Retirement.</li><li>Enter the transaction group and retire date, and selection criteria such as asset type, category and method.</li><li>Enter the retirement details: reason, convention, proceeds and removal cost. Units aren't needed for a cost retirement.</li><li>Submit.</li><li>On the Retirements infotile, open Incomplete, select the batch and click Prepare.</li><li>In the Retire Assets spreadsheet set Post and click Post.</li><li>When Post Mass Retirements succeeds, run Create Accounting.</li></ol>
    <p><b>Mass reinstatement:</b> same Mass tab with Transaction Type Reinstatement. Then Prepare from the Retirements infotile, set Post and click Save and Post Transactions${c('mr')}.</p>
    <p><b>FBDI:</b> fill FA_RETIREMENTS_T, FA_RETIREMENT_DIST_T (for unit retirements) and FA_RET_SRC_LINES_T (for source lines). Rows in status Post are processed by Post Mass Retirements${c('imp')}.</p>`,
  accounting: `<p>Each asset in the batch gets the same entries as a single retirement (see 1G.1). Run Create Accounting after Post Mass Retirements${c('mc')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Meaning</th></tr>
    <tr><td>Transaction Type</td><td>Retirement or Reinstatement${c('mc')}${c('mr')}</td></tr>
    <tr><td>Asset Selection Criteria</td><td>Asset type, category, depreciation method and more${c('mc')}</td></tr>
    <tr><td>Synchronize Changes Between Installed Base and Fixed Assets for Asset Terminations</td><td>Opt-in feature under Maintenance Management (Manufacturing and Supply Chain Materials Management offering)${c('ib')}</td></tr>
    <tr><td>Terminate installed base asset</td><td>Checkbox on Retire Cost or Retire Units. Only available when the Installed Base asset has Eligible to Sync${c('ibs')}</td></tr></table>`,
  flow: [['Mass tab: Create', 'Criteria and details'], ['Retirements infotile', 'Prepare'], ['Post', 'Post Mass Retirements'], ['Create Accounting', 'Journals']],
  example: `<p>Vision US creates a mass retirement for capitalized COMPUTER-PC assets on the FLAT method. It enters proceeds of 1,000 and removal of 200, then Prepares and Posts it. Post Mass Retirements succeeds, and Vision US runs Create Accounting${c('mc')}.</p>`,
  gotchas: `<ul><li>If Post Mass Retirements ends in error, correct the batch and post again${c('mc')}.</li>
    <li>Installed Base sync needs a one-to-one mapping and a full retirement. If several fixed assets share one Installed Base asset, only one may have Eligible to Sync${c('ib')}.</li>
    <li>For a zero-NBV asset still working in the field, don't tick Terminate installed base asset. The Installed Base asset stays active and only the link is end-dated${c('ibs')}.</li></ul>`,
  reports: `<p>Check Post Mass Retirements in Scheduled Processes. View the journals on the Asset Inquiry Transactions tab${c('mc')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Mass tab, Prepare, Post, Create Accounting.</li><li>FBDI covers retirements, reinstatements and group adjustments.</li><li>Installed Base sync is opt-in and needs one-to-one, full retirements.</li></ul>`,
}));
})();
