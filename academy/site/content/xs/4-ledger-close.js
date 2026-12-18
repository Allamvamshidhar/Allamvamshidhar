// Scenarios section 4: Ledger and close (xs-4-1 … xs-4-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const G = t => S('faugl', t), SL = t => S('fausl', t);
const SRC = {
  ictx: G('Intercompany Transactions'),
  inb: G('Manage Intercompany Inbound Transactions'),
  imp: G('Import Intercompany Transactions'),
  tad: G('Example of Setting Up Transaction Account Definition for Intercompany'),
  rev: G('Intercompany Reversals and Credit Memo Processing'),
  rec: G('Intercompany Reconciliation'),
  elim: G('Examples of Elimination Entries'),
  ictypes: S('faigl', 'Intercompany Transaction Types'),
  icbal: S('faigl', 'Intercompany Balancing Rules'),
  prevent: G('How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist'),
  reval: G('Revaluation Process'),
  sjov: SL('Overview of Subledger Journal Entry'),
  sjadj: SL('How You Manage Subledger Journal Adjustments'),
  sjrev: SL('Guidelines for Reviewing a Subledger Journal Entry'),
  arev: SL('Manage Accounting Reversals'),
  anz: SL('Analyze Journal Entry'),
  apclose: S('fappp', 'Considerations for Closing a Payables Period'),
  arper: S('faofc', 'What happens to accounting periods during reconciliation?'),
  arno: S('faofc', "Why can't I close an accounting period?"),
  c2g: S('faofc', 'Cash to General Ledger Reconciliation Report'),
  faafter: S('faalm', 'How can I execute additional transactions after processing depreciation?'),
  facalc: S('faalm', 'How Depreciation Is Calculated'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['xs-4-1'] = T(['ictx', 'inb', 'imp', 'ictypes', 'tad', 'rev', 'rec', 'elim', 'icbal', 'prevent'], c => ({
  learn: `<ul><li>An end-to-end recharge from Vision India to Vision US.</li><li>When it goes through Receivables and Payables and when straight to GL.</li><li>How it's reconciled and corrected.</li></ul>`,
  usecases: `<ul><li>Vision India's shared IT team bills Vision US for monthly support.</li></ul>`,
  concept: `<p>The provider enters the transaction with provider and receiver distributions; Intercompany adds the intercompany receivable line for the provider and the intercompany payable line for the receiver${c('ictx')}. The accounts come from the intercompany balancing rules${c('ictx')}${c('icbal')}.</p>
    <p>The transaction type decides whether invoices are needed${c('ictypes')}. If yes, the transaction goes to Receivables and Payables; if not, straight to GL${c('imp')}.</p>`,
  process: `<ol><li><b>Vision India (provider):</b> create the outbound transaction with an invoicing transaction type and submit it${c('ictypes')}.</li>
    <li><b>Vision US (receiver):</b> in Manage Intercompany Inbound Transactions, enter the receiver distributions and approve${c('inb')}.</li>
    <li>The transaction is transferred: a Receivables invoice for Vision India and a Payables invoice for Vision US${c('imp')}. A transaction account definition can default the distributions${c('tad')}.</li>
    <li>Each subledger accounts and transfers its invoice to GL as normal.</li>
    <li>At month end, run Prepare Intercompany Reconciliation Reporting Information and review the Period Summary${c('rec')}.</li>
    <li>For consolidated reporting, eliminate the intercompany balances${c('elim')}.</li></ol>`,
  accounting: `<table><tr><th>Entity</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Vision India (INR ledger)</td><td>Intercompany receivable</td><td>Service revenue${c('ictx')}</td></tr>
    <tr><td>Vision US (USD ledger)</td><td>IT support expense</td><td>Intercompany payable${c('ictx')}</td></tr></table>
    <p>Different currencies mean accounted amounts can differ; the reconciliation can convert to a common currency${c('rec')}.</p>`,
  flow: [['Provider', 'Outbound transaction'], ['Receiver', 'Distributions + approve'], ['AR / AP', 'Invoices'], ['GL', 'Post both sides'], ['Reconcile', 'IC report'], ['Consolidate', 'Eliminate']],
  example: `<p>Vision India bills Vision US the equivalent of USD 10,000 for April support. Vision US's controller approves the inbound transaction; the AR and AP invoices are created and accounted. The reconciliation for the pair shows no entered-amount difference.</p>
    <p>If the charge was wrong after invoicing, reverse it; Intercompany can create a credit memo against the original Receivables invoice${c('rev')}.</p>`,
  gotchas: `<ul><li>Credit memos on reversal apply only to transactions that need invoicing${c('rev')}.</li>
    <li>The reports exclude clearing company balancing lines and ledger balancing lines for second and third balancing segments${c('rec')}.</li>
    <li>Pending intercompany transactions can block the GL close (see ${L('xs--xs-4-3', 'scenario 4.3')})${c('prevent')}.</li></ul>`,
  reports: `<p>Intercompany Reconciliation (Period Summary, Summary by Source, Journal Lines)${c('rec')}. See ${L('gl--gl-1d-6', 'GL 1D.6')}.</p>`,
  security: `<p>Intercompany roles for each legal entity; AR and AP roles for the invoices.</p>`,
  takeaways: `<ul><li>Transaction type decides invoicing.</li><li>The receiver approves inbound transactions.</li><li>Reconcile by legal-entity pair before eliminating.</li></ul>`,
}));

FFA.topics['xs-4-2'] = T(['sjov', 'sjadj', 'sjrev', 'arev', 'anz'], c => ({
  learn: `<ul><li>Three ways to fix a wrong account on a subledger journal already in GL.</li><li>Why fixing in GL alone hurts reconciliation.</li></ul>`,
  usecases: `<ul><li>A Vision India Payables invoice for office rent posted to travel expense. GL already shows it.</li></ul>`,
  concept: `<p>Manual subledger adjustments keep the transaction information with the journal, which makes audit and reconciliation easier${c('sjadj')}. Options, from the source outward:</p>
    <ul><li><b>Fix the source</b>: change the transaction so Subledger Accounting creates an accounting reversal and a replacement${c('arev')}.</li>
    <li><b>Correct the account</b> on the completed subledger journal from Review Journal Entries; the correction shows with the original${c('sjrev')}.</li>
    <li><b>Manual subledger journal</b> to reclassify${c('sjadj')}.</li></ul>`,
  process: `<ol><li>Find out why: open Analyze Journal Entry to see which rule produced the account${c('anz')}.</li>
    <li>If the rule was wrong, fix it so future journals are right (see ${L('sla--sla-1b-2', 'SLA 1B.2')}).</li>
    <li>If the transaction was wrong (wrong distribution), correct it in Payables and run Create Accounting; the reversal and replacement transfer to GL${c('arev')}.</li>
    <li>If only the account on the journal is wrong, correct it on the completed journal (needs Override Subledger Journal Entry)${c('sjrev')}.</li>
    <li>Otherwise enter a manual subledger journal and complete it as Final${c('sjadj')}.</li></ol>`,
  accounting: `<p>Accounting reversal: the original line is reversed with the opposite sign, and a replacement line carries the correct value${c('arev')}. A reclass journal: Dr Rent expense / Cr Travel expense.</p>`,
  flow: [['Analyze', 'Which rule?'], ['Fix rule', 'Future journals'], ['Fix source', 'Reversal + replacement'], ['Or correct', 'Override privilege'], ['Or manual', 'Subledger journal'], ['GL', 'Transfer + post']],
  example: `<p>Vision India's rent invoice distribution used the travel account. The AP team corrects the distribution, runs Create Accounting, and GL receives the reversal of travel and the replacement to rent. The Payables-to-GL reconciliation stays clean.</p>`,
  gotchas: `<ul><li>Manual journals in the primary ledger aren't copied to subledger-level secondary ledgers${c('sjadj')}${c('sjov')}.</li>
    <li>Final manual journals can't be deleted; reverse them${c('sjadj')}.</li>
    <li>Without posting privilege, journals transfer to GL but don't post${c('sjadj')}${c('sjrev')}.</li></ul>`,
  reports: `<p>Review Journal Entries; Analyze Journal Entry${c('sjrev')}${c('anz')}.</p>`,
  security: `<p>Override Subledger Journal Entry for corrections${c('sjrev')}; Review Accounting Diagnostic for Analyze Journal Entry${c('anz')}.</p>`,
  takeaways: `<ul><li>Fix as close to the source as you can.</li><li>Fix the rule too, or it repeats.</li></ul>`,
}));

FFA.topics['xs-4-3'] = T(['apclose', 'c2g', 'arper', 'arno', 'faafter', 'facalc', 'reval', 'prevent'], c => ({
  learn: `<ul><li>A month-end sequence across Payables, Cash Management, Receivables, Assets and GL.</li><li>Why order matters: each step feeds the next.</li></ul>`,
  usecases: `<ul><li>Vision US closing June.</li></ul>`,
  concept: `<p>Subledgers account and transfer to GL; GL closes last. GL can be set to refuse closing while subledger periods are open, transactions are untransferred, interface rows are pending or journals are unposted${c('prevent')}.</p>`,
  process: `<ol><li><b>Payables:</b> finish transactions, reconcile payments in Cash Management, run Create Accounting with transfer to GL, sweep what can't be fixed, close${c('apclose')}. See ${L('ap--ap-1h-1', 'AP 1H.1')}.</li>
    <li><b>Payables → Assets:</b> open the next Payables period and run Create Mass Additions, as the Payables close guidance lists${c('apclose')}.</li>
    <li><b>Receivables:</b> set the period to Close Pending, reconcile to GL, close${c('arper')}${c('arno')}. See ${L('ar--ar-1m-1', 'AR 1M.1')}.</li>
    <li><b>Cash Management:</b> reconcile statements and run Cash to General Ledger Reconciliation${c('c2g')}.</li>
    <li><b>Assets:</b> post mass additions, depreciate, create accounting, reconcile, then depreciate with close${c('faafter')}${c('facalc')}. See ${L('fa--fa-1n-2', 'FA 1N.2')}.</li>
    <li><b>GL:</b> clear intercompany, post all journals, run revaluation, then close${c('reval')}${c('prevent')}.</li></ol>`,
  flow: [['AP', 'Account + close'], ['AP → FA', 'Mass additions'], ['AR', 'Reconcile + close'], ['CM', 'Cash to GL'], ['FA', 'Depreciate + close'], ['GL', 'Revalue + close']],
  example: `<p>Vision US's GL accountant tries to close June on the 3rd working day, but the close is refused: Receivables June is still open. AR closes it, and GL closes${c('prevent')}.</p>`,
  gotchas: `<ul><li>Intercompany transactions in some statuses (such as Approved, Error, Sent or Transferred to Receivables) block GL close${c('prevent')}.</li>
    <li>Assets is excluded from the strict close check by default${c('prevent')}.</li>
    <li>⚠ Unverified — field knowledge: the exact order of AR and CM varies by company; the order above follows each module's own close guidance.</li></ul>`,
  reports: `<p>Payables Period Close Exceptions; Receivables to GL Reconciliation; Cash to General Ledger Reconciliation${c('c2g')}; Assets reconciliation reports.</p>`,
  security: `<p>Each module's period-close privileges.</p>`,
  takeaways: `<ul><li>Subledgers first, GL last.</li><li>AP before FA, because of mass additions.</li><li>Use the strict close option to enforce it.</li></ul>`,
}));
})();
