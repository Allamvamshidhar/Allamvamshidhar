// Section 1B (part 4): allocations (gl-1b-14 to gl-1b-16) and encumbrance journals (gl-1b-17).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  alov: S('faugl', 'Overview of Allocations and Periodic Entries'),
  cmov: S('faugl', 'Overview of Calculation Manager'),
  alsec: S('faugl', 'Allocation Security'),
  alaud: S('faugl', 'How Allocations Are Audited'),
  ruleov: S('faugl', 'Overview of Allocation Rules'),
  rulecomp: S('faugl', 'Create an Allocation Rule with an Allocation Component'),
  ruleform: S('faugl', 'Create an Allocation Rule with a Formula Component'),
  gen: S('faugl', 'Generate Allocations and Periodic Entries Manually'),
  dateeff: S('faugl', 'Date Effective Allocation Rules and Rule Sets'),
  rsov: S('faugl', 'Overview of Allocation Rule Sets'),
  varov: S('faugl', 'Overview of Allocation Variables'),
  reccreate: S('faugl', 'Create Recurring Journals'),
  recsched: S('faugl', 'Schedule Recurring Journals'),
  xla: S('faugl', 'Cross-Ledger Allocations'),
  apcons: S('faugl', 'Considerations for Defining Journal Approval Rules'),
  bcov: S('faups', 'Overview of Budgetary Control and Encumbrance Accounting'),
  bcdiff: S('faups', 'Difference between Budgetary Control and Encumbrance Accounting'),
  bcdec: S('faups', 'Deciding Between Budgetary Control and Encumbrance Accounting'),
  encen: S('faups', 'Enable Encumbrance Accounting'),
  codes: S('faugl', 'Error Codes for Journal Import'),
  wb: S('faugl', 'How You Create Journals in Workbooks'),
  revwhen: S('faugl', 'When does a journal become reversible?'),
  imp: S('faugl', 'How Journals Are Imported'),
};

FFA.topics['gl-1b-14'] = T(['alov', 'cmov', 'alsec', 'alaud'], c => ({
  learn: `<ul><li>What an allocation is and why companies allocate.</li><li>How Fusion does it: Calculation Manager rules running on the GL balances cubes.</li><li>The three object types: components, rules, rule sets.</li><li>The limits you must design around, and the four allocation privileges.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> Shared costs (rent, IT, head office) sit in one cost centre but serve many. An <i>allocation</i> spreads them to the users, usually by a driver such as headcount or revenue, so each department's profit is fair.</p>
    <p><b>In Fusion</b>, allocations and other formula journals are built in <b>Calculation Manager</b> and run against preaggregated balances in the [[GL balances cube|GL balances cubes]], giving real-time balances and fast performance${c('alov')}. Rules can be primary, statistical or foreign currency, recursive, grouped in rule sets and scheduled${c('alov')}.</p>
    <table><tr><th>Object</th><th>Holds</th></tr>
      <tr><td>Component</td><td>Point of view, allocation or formula${c('cmov')}</td></tr>
      <tr><td>Rule</td><td>Components that together calculate one allocation${c('cmov')}</td></tr>
      <tr><td>Rule set</td><td>Rules run in sequence${c('cmov')}</td></tr></table>`,
  process: `<ol><li>Journals work area or General Accounting dashboard › <b>Create Allocation Rules</b> opens Calculation Manager${c('alov')}.</li><li>Design and deploy rules (1B.15) and rule sets (1B.16).</li><li><b>Generate General Ledger Allocations</b> creates the journals; they post if Post Allocations is selected.</li></ol>`,
  accounting: `<p>Vision US spreads USD 90,000 of IT cost from cost centre 1300 Finance to Sales and Admin by headcount (60%/40%): Dr 1200 IT expense 54,000; Dr 1100 IT expense 36,000; Cr 1300 IT expense (offset) 90,000. Total expense unchanged; only its location moves.</p>`,
  flow: [['Shared cost pool', 'e.g. IT in Finance'], ['Driver', 'Headcount, revenue, area'], ['Rule in Calculation Manager', 'Source, target, offset, basis'], ['Generate', 'Journal created'], ['Post', 'Costs land in users\' cost centres']],
  example: `<p>Vision India allocates office rent monthly by floor-space STAT balances (1B.4); Vision US allocates IT by headcount; Vision Gulf has no shared costs and runs none.</p>`,
  usecases: `<ul><li>Overhead allocation by headcount, area or revenue${c('cmov')}.</li><li>Step-down allocations in sequence (rule sets)${c('cmov')}.</li><li>Recurring formula journals such as provisions${c('alov')}.</li></ul>`,
  gotchas: `<ul>
    <li>No allocations on average daily balance cubes${c('alov')}.</li>
    <li>A rule can't be shared across rule sets; rule sets hold only rules, not other rule sets${c('cmov')}.</li>
    <li>Within a rule or rule set, two components can't write to the same target or offset${c('cmov')}.</li>
    <li>Runtime prompts other than the User Point of View in an allocation component cause an error at generation${c('cmov')}.</li>
    <li>Audit covers only the allocation definitions stored in GL tables; deploying a cube rewrites them${c('alaud')}.</li></ul>`,
  security: `<ul><li>Four privileges${c('alsec')}: <b>Generate General Ledger Allocation Formula</b> (generate), <b>Define General Ledger Allocation Formula</b> (edit own, view all), <b>Define Self Managed General Ledger Allocation Formula</b> (edit own only), <b>Administer General Ledger Allocation Formula</b> (edit all, including owner).</li></ul>`,
  takeaways: `<ul><li>Allocations = Calculation Manager rules on GL balances cubes.</li><li>Component → rule → rule set.</li><li>Know the limits: one target per component per rule set, no nested rule sets.</li></ul>`,
}));

FFA.topics['gl-1b-15'] = T(['ruleov', 'rulecomp', 'ruleform', 'reccreate', 'gen', 'dateeff', 'apcons'], c => ({
  learn: `<ul><li>What a rule needs: point of view, allocation or formula component, target and offset.</li><li>Building a rule step by step.</li><li>Generating allocations and what the process does.</li><li>Date-effective rules.</li></ul>`,
  concept: `<p>An allocation rule is a set of formulas that produces resulting values${c('ruleov')}. Before building, understand how your data is stored and aggregated, at what level it's loaded, the calculation order and the drivers${c('ruleov')}.</p>
    <table><tr><th>Component</th><th>Purpose</th></tr>
      <tr><td><b>Point of View</b></td><td>Fixes dimension members shared by the rule, e.g. ledger, company, currency; period often as a variable${c('rulecomp')}</td></tr>
      <tr><td><b>Allocation</b></td><td>Wizard: source pool, allocation range, target, offset, basis (driver)${c('rulecomp')}</td></tr>
      <tr><td><b>Formula</b></td><td>Target = expression (e.g. receivables PTD × 0.05), with an offset${c('reccreate')}</td></tr></table>`,
  process: `
    <h3>Build</h3><ol><li>Create Allocation Rules › Calculation Manager › System View › Essbase › your cube › db › Rules › New${c('rulecomp')}.</li><li>Drag a <b>Point of View</b> between Begin and End; pick members or variables${c('rulecomp')}.</li><li>Drag an <b>Allocation</b> (or Formula) component and complete the wizard${c('rulecomp')}${c('ruleform')}.</li><li>Save, <b>Validate and Deploy</b>${c('reccreate')}.</li></ol>
    <h3>Generate</h3><ol><li>Period must be Open or Future Enterable (posting still needs Open)${c('gen')}.</li><li>Journals › <b>Generate Allocations</b>: pick rule or rule set, Ledger, Balancing Segment Value, Period. Accounting date and calculation effective date default to the last day of the period${c('gen')}.</li><li><b>Post Allocations</b> on: posts automatically. Off: post manually or by AutoPost${c('gen')}.</li></ol>
    <p>The process calculates, writes to GL_INTERFACE, imports and posts${c('reccreate')}.</p>`,
  config: `<table><tr><th>Setting</th><th>What it does</th><th>Default</th><th>Impact</th></tr>
    <tr><td>Post Allocations (generate parameter)${c('gen')}</td><td>Posts generated journals</td><td>Selected</td><td>Off = manual post or AutoPost</td></tr>
    <tr><td>Rule start and end dates (Properties tab), with the Date Effectivity for Allocation Rules and Rule Sets opt-in${c('dateeff')}</td><td>Generate only if the journal's accounting date is within the dates</td><td>Ignored unless opted in</td><td>In a rule set, all-or-nothing: one rule out of range blocks the whole set</td></tr></table>`,
  flow: [['Point of View', 'Fixed members'], ['Allocation/Formula', 'Source, basis, target, offset'], ['Validate + Deploy', 'Rule ready'], ['Generate Allocations', 'Interface → import'], ['Post', 'If Post Allocations']],
  example: `<p>Vision US: rule <i>IT by headcount</i>. Point of View: ledger Vision US, currency USD, company 201. Allocation: source = 1300 IT expense PTD; basis = STAT headcount by cost centre; target = IT expense in each cost centre; offset = 1300 IT expense. Generated on the last day of each month with Post Allocations on.</p>
    <p>With date effectivity opted in, a rule ending 31-May won't generate for June${c('dateeff')}.</p>`,
  usecases: `<ul><li>Pool-and-spread allocations (allocation component)${c('rulecomp')}.</li><li>Calculated entries like provisions (formula component)${c('reccreate')}.</li><li>Rules valid only for a project or a year (date effectivity)${c('dateeff')}.</li></ul>`,
  gotchas: `<ul><li>Generate in Open or Future Enterable; post only in Open${c('gen')}.</li><li>Allocation journals aren't routed through journal approval${c('apcons')}.</li></ul>`,
  security: `<ul><li>See 1B.14 for the four allocation privileges.</li></ul>`,
  takeaways: `<ul><li>Rule = Point of View + Allocation or Formula component.</li><li>Generate Allocations runs calculate → interface → import → post.</li><li>Opt in to date effectivity to stop rules running outside their dates.</li></ul>`,
}));

FFA.topics['gl-1b-16'] = T(['rsov', 'cmov', 'varov', 'reccreate', 'recsched', 'dateeff', 'xla'], c => ({
  learn: `<ul><li>Why chain rules into rule sets.</li><li>Variables: execution vs replacement, runtime prompts.</li><li>Merging variables and scheduling.</li></ul>`,
  concept: `<p>A <b>rule set</b> runs rules in order, so later steps use earlier results (step-down allocations)${c('rsov')}. GL supports rule sets in sequential mode only, and rule sets can't contain rule sets${c('rsov')}.</p>
    <p><b>Variables</b> hold values used in components${c('varov')}:</p>
    <ul><li><b>Replacement</b>: substituted when designing or generating; usable in formula components. GL uses these.</li><li><b>Execution</b>: calculated at run time; <b>not supported</b> in Essbase aggregate storage applications, which GL uses${c('varov')}.</li><li><b>Runtime prompt</b> (RTP): asks the user for a value, e.g. accounting period, when generating${c('varov')}.</li></ul>`,
  process: `<ol><li>Calculation Manager › Rule Sets › New; drag rules in${c('reccreate')}.</li><li>On the rule set's Variables tab select <b>Merge Variables</b> so shared prompts are asked once${c('reccreate')}.</li><li>Save, Validate and Deploy${c('reccreate')}.</li><li>Create a runtime prompt variable: Tools › Variables; a default value is required and the name can't contain spaces${c('reccreate')}.</li><li>Schedule: Generate General Ledger Allocations › Advanced › Schedule; with a period RTP left blank, the period increments each run${c('recsched')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Rule</th></tr>
    <tr><td>Merge Variables (rule set)${c('reccreate')}</td><td>Common prompts asked once</td></tr>
    <tr><td>Variable scope${c('varov')}</td><td>Application or database (Essbase users use Database)</td></tr>
    <tr><td>Rule set dates${c('dateeff')}</td><td>If set, every rule's journals must fall inside them, or nothing generates</td></tr></table>`,
  flow: [['Rule 1', 'e.g. IT to departments'], ['Rule 2', 'Uses rule 1 results'], ['Rule set', 'Sequential'], ['Merge variables', 'One period prompt'], ['Schedule', 'Monthly']],
  example: `<p>Vision US runs a rule set each month: (1) IT cost to all departments by headcount, then (2) Admin (including its share of IT) to Sales and Finance by revenue. One merged AccountingPeriod prompt; scheduled monthly. For allocations across ledgers (e.g. Vision US to Vision Gulf), see cross-ledger allocations in 1D.7${c('xla')}.</p>`,
  usecases: `<ul><li>Step-down cost allocations${c('rsov')}.</li><li>One monthly run for all recurring formulas${c('recsched')}.</li></ul>`,
  gotchas: `<ul><li>Execution variables won't work in GL cubes${c('varov')}.</li><li>A rule belongs to only one rule set${c('cmov')}.</li><li>Rule-set date checks are all-or-nothing${c('dateeff')}.</li></ul>`,
  takeaways: `<ul><li>Rule sets = ordered rules, sequential only.</li><li>Use replacement and runtime prompt variables; merge them in rule sets.</li><li>Schedule with a period prompt so it increments.</li></ul>`,
}));

FFA.topics['gl-1b-17'] = T(['bcov', 'bcdiff', 'bcdec', 'encen', 'codes', 'wb', 'revwhen', 'imp'], c => ({
  learn: `<ul><li>What an encumbrance is.</li><li>Encumbrance accounting vs budgetary control.</li><li>How encumbrance journals reach GL, and the rules for entering them.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> Public sector and some companies track money promised before it's spent: a requisition is a <i>commitment</i>, a purchase order an <i>obligation</i>. Recording these as [[Encumbrance|encumbrances]] shows how much budget is already spoken for.</p>
    <p>In Fusion, <b>encumbrance accounting</b> creates journals for requisitions and purchase orders, kept as encumbrance balances in GL; <b>budgetary control</b> checks funds in real time without journals. They are independent and can be used together or separately${c('bcov')}${c('bcdiff')}.</p>
    <table><tr><th>Need</th><th>Feature${c('bcdec')}</th></tr>
      <tr><td>Validate transactions against budget in real time</td><td>Budgetary control</td></tr>
      <tr><td>GL journals and reports for PO obligations / requisition commitments</td><td>Encumbrance accounting</td></tr>
      <tr><td>Only budget vs actual reporting</td><td>Neither; GL alone</td></tr></table>`,
  process: `
    <ol><li>Enable encumbrance accounting for the ledger, business units and transaction types${c('encen')}.</li>
      <li>Assign the accounting method: <b>Accrual with encumbrance accounting</b> creates requisition/PO encumbrance journals; Standard accrual allows only GL/SLA manual encumbrances${c('encen')}.</li>
      <li>Manual GL encumbrances: Create Journal with balance type Encumbrance and an encumbrance type, or the <b>Create Encumbrance Journal in Spreadsheet</b> task${c('wb')}.</li>
      <li>Encumbrance journals can also be imported when encumbrance accounting is enabled${c('imp')}.</li></ol>`,
  accounting: `<p>Encumbrance journals hit encumbrance balances, not actual balances. When the invoice arrives, the encumbrance is relieved and actual expense is recorded by Subledger Accounting under the encumbrance method${c('bcdiff')}. Encumbrance journals need a Reserve for Encumbrance account to balance (import error EU03 otherwise)${c('codes')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Values</th><th>Impact</th></tr>
    <tr><td>Enable encumbrance accounting + method${c('encen')}</td><td>No / Yes with Accrual with encumbrance accounting / Yes with Standard accrual</td><td>Whether requisition and PO journals are created; manual encumbrances allowed when Yes</td></tr>
    <tr><td>Encumbrance types</td><td>Predefined and user-defined, predefined include Commitment, Obligation and Invoice. ✓ Checked in a test instance (Dec 2026)</td><td>Required on every encumbrance line (EE01)${c('codes')}</td></tr></table>`,
  flow: [['Requisition', 'Commitment encumbrance'], ['Purchase order', 'Obligation encumbrance'], ['Invoice', 'Encumbrance relieved, actual expense'], ['GL', 'Encumbrance + actual balances']],
  example: `<p>Vision India doesn't need encumbrances. A government grant unit using the same model would enable it so a ₹20 lakh PO shows as an obligation in GL before the invoice arrives.</p>`,
  usecases: `<ul><li>Public sector obligation reporting${c('bcdec')}.</li><li>Manual encumbrances for commitments outside Procurement.</li></ul>`,
  gotchas: `<ul><li>Encumbrance journals can't be in STAT (EE03)${c('codes')}. On foreign currency the docs conflict: import error EC10 says encumbrance journals can't be in a foreign currency${c('codes')}, while the import overview says foreign currency encumbrance journals can be imported${c('imp')}. ⚠ Logged in VERIFICATION.md.</li><li>Encumbrance journals can be reversed manually but not by AutoReverse${c('revwhen')}.</li><li>Average journals can't be created for encumbrances (EE05)${c('codes')}.</li></ul>`,
  takeaways: `<ul><li>Encumbrance = journals for commitments and obligations; budgetary control = real-time funds check. Independent.</li><li>Accounting method decides whether PO/requisition encumbrances are created.</li><li>Every encumbrance line needs an encumbrance type.</li></ul>`,
}));
})();
