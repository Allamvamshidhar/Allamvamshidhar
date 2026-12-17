// Section 1F (Tax books): fa-1f-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  ov: A('Overview of the Perform Periodic Mass Copy Process'),
  gp: A('Guidelines for Running the Perform Periodic Mass Copy Process'),
  run: A('Run the Perform Periodic Mass Copy Process'),
  gi: A('Guidelines for Running the Perform Initial Mass Copy Process'),
  jp: A('How Previous Year Tax Report Import Data Is Processed'),
};

FFA.topics['fa-1f-1'] = T(['ov', 'gp', 'run', 'gi', 'jp'], c => ({
  learn: `<ul><li>How a tax book gets its assets: Perform Initial Mass Copy.</li><li>How it stays in step each period: Perform Periodic Mass Copy.</li><li>Where different fiscal years and period dates cause rejections.</li></ul>`,
  usecases: `<ul><li>Vision US opens a new tax book and loads every existing corporate asset into it.</li><li>Each month Vision US copies new additions, adjustments and retirements to the tax book.</li><li>Japanese operations import last year's depreciable assets tax data.</li></ul>`,
  concept: `<p>A tax book is an [[Asset book|asset book]] tied to a corporate book. It shares the corporate book's categories and assignments, so reclassifications and transfers never need copying${c('gp')}.</p>
    <ul><li><b>Perform Initial Mass Copy</b> populates a new tax book. It copies all assets added to the corporate book before the end of the tax book's current fiscal year. Cost, original cost, units, date placed in service and salvage value (if chosen) come from the corporate book. Depreciation rules come from the tax book's category defaults${c('gi')}.</li>
    <li><b>Perform Periodic Mass Copy</b> keeps it current. It copies additions, adjustments, retirements and reinstatements from one corporate period into the open tax period. You can run it as often as needed, even daily, and in parallel for volume${c('ov')}${c('gp')}.</li></ul>
    <p>Neither process copies CIP assets or expensed items${c('gp')}${c('gi')}.</p>`,
  process: `<ol><li>Set up the tax book's category defaults first${c('gi')}.</li>
    <li>Run Perform Initial Mass Copy for the first tax period. Rerun it as needed; it only picks up assets it hasn't copied yet${c('gi')}.</li>
    <li>Close the initial period. Assets calculates NBV for assets with zero reserve and opens the next period${c('gi')}.</li>
    <li>Each period, run Perform Periodic Mass Copy, one period at a time without skipping. Only the last period run and the next one are in the list of values${c('ov')}.</li>
    <li>Check the output file. It lists each asset, the transaction and the action, plus counts of processed, warning and failed records${c('run')}.</li></ol>`,
  accounting: `<p>The tax book depreciates under its own rules, so NBV differs from the corporate book even when cost matches. In Oracle's example, after copying a 1,000 cost addition, both books show cost 15,000. Corporate NBV is 13,500.00 and tax NBV is 12,666.66${c('run')}. The book-to-tax difference is the deferred depreciation (see 1D.2).</p>`,
  config: `<table><tr><th>Tax book option</th><th>What it controls</th></tr>
    <tr><td>Copy Adjustments</td><td>Whether corporate adjustments copy${c('gp')}</td></tr>
    <tr><td>Copy retirements</td><td>Whether full and partial retirements and reinstatements copy${c('gp')}</td></tr>
    <tr><td>Copy salvage value</td><td>Salvage adjustments copy only if both books had the same salvage before${c('gp')}</td></tr>
    <tr><td>Other copy controls</td><td>Additions; changes when cost isn't synchronized; amortized additions and adjustments as expensed; group asset additions; member asset assignments${c('gp')}</td></tr></table>`,
  flow: [['Category defaults', 'Tax book rules'], ['Perform Initial Mass Copy', 'Existing assets'], ['Close first period', 'NBV calculated'], ['Perform Periodic Mass Copy', 'Every period, in sequence'], ['Output file', 'Check failures']],
  example: `<p>Vision US adds a 1,000 installation charge to a 14,000 machine in its corporate book in April. It runs Perform Periodic Mass Copy, and the output shows "The asset adjustment has been created" with 0 failures. The tax book's cost is now 15,000 too${c('run')}.</p>`,
  gotchas: `<ul><li><b>Different fiscal years:</b> a retirement or reinstatement that crosses a fiscal year boundary in the tax book fails. Example: the corporate year is July–June and the tax year is January–December. In the tax book, retire as of the first period of its open year instead. A failed reinstatement can't be copied; only a manual cost adjustment can restore the cost${c('ov')}.</li>
    <li><b>Different period dates:</b> transactions dated after the open tax period ends are rejected. Rerun the copy for the same corporate period after the tax period closes, before moving on${c('ov')}.</li>
    <li>Several transactions in an overlap period can land in different tax periods. A retirement can then apply to a different cost than in the corporate book. Change the transaction sequence or backdate them${c('ov')}.</li>
    <li>Running the copy once after several adjustments groups them into one tax adjustment${c('ov')}.</li>
    <li>Tax books don't allow partial unit retirements. Partial unit retirements become proportional cost retirements: tax cost retired = corporate cost retired ÷ total corporate cost × total tax cost${c('gp')}.</li>
    <li>For subcomponents, copy the parent first. Group assets copy only if the same category exists in both books${c('gi')}.</li></ul>`,
  reports: `<p>The Perform Periodic Mass Copy output file gives, per asset, the action or the failure reason and the fix${c('run')}. For Japan, the Japanese Depreciable Assets Tax Reports process uses previous-year data loaded with the Import Previous Year Tax Report Data template (tab FA_DEPRNTAXREP_INTERFACE)${c('jp')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Initial copy once, periodic copy every period in sequence.</li><li>Transfers and reclasses never need copying.</li><li>Fiscal year and period-date mismatches are the main source of rejections.</li></ul>`,
}));
})();
