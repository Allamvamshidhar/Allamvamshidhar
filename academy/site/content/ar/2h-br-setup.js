// Section 2H (Bills receivable setup): ar-2h-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  sys: I('Enable System Options for Bills Receivable'),
  crm: I('Create a Bills Receivable Creation Receipt Method'),
  prep: I('Prepare Transactions for Bills Receivable Batches'),
  rrm: I('Create a Bills Receivable Remittance Receipt Method'),
  rba: I('Create a Remittance Bank Account for Bills Receivable'),
  drawee: I('How can I create a customer drawee?'),
  signed: I("What's the difference between a signed and unsigned bill receivable?"),
  issued: I('When is a bill receivable issued by the drawee?'),
  late: I('How can I present late charges on bills receivable?'),
};

FFA.topics['ar-2h-1'] = T(['sys', 'crm', 'prep', 'rrm', 'rba', 'drawee', 'signed', 'issued', 'late'], c => ({
  learn: `<ul><li>System options, drawee sites and receipt methods for [[Bill receivable|bills receivable]].</li><li>Grouping and maturity rules for creating bills from transactions.</li><li>Remittance receipt methods and remittance bank accounts.</li></ul>`,
  usecases: `<ul><li>Vision Gulf converts customer invoices into bills receivable each month and remits them to its bank.</li><li>Vision Gulf factors some bills with recourse for early cash.</li></ul>`,
  concept: `<p>Bills receivable need the Enable bills receivable system option, customers set up as [[Drawee|drawees]], a creation receipt method to build bills from transactions, and a remittance receipt method with a remittance bank account to send them to the bank${c('sys')}${c('crm')}${c('rrm')}.</p>
    <p>A signed bill needs drawee acceptance before completion; an unsigned bill doesn't. A bill issued by the drawee is a promissory note${c('signed')}${c('issued')}.</p>`,
  process: `<ol><li>Enable bills receivable in system options (Cash Processing tab)${c('sys')}.</li>
    <li>Create drawees: a customer site with both Drawee and Bill-to purposes and the four bills receivable reference accounts${c('drawee')}${c('prep')}.</li>
    <li>Create a creation receipt method (receipt class creation method Bills Receivable) and assign it to drawee sites, one as Primary${c('crm')}${c('prep')}.</li>
    <li>Add the drawee bank account to the site as Primary, in the transactions' currency${c('prep')}.</li>
    <li>Create a remittance receipt method (creation method Bills Receivable Remittance) with a remittance bank account${c('rrm')}${c('rba')}.</li></ol>`,
  accounting: `<p>Drawee sites carry bills receivable, unpaid, remitted and factored bills receivable accounts${c('prep')}. The remittance bank account carries the remitted and factored bills receivable accounts and, for factoring, the short-term debt account${c('rba')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Allow payment of unrelated transactions</td><td>Apply other customers' transactions to a bill${c('sys')}</td></tr>
    <tr><td>Bills Receivable Transaction Source</td><td>Default source on bills${c('sys')}</td></tr>
    <tr><td>Allow factoring of bills receivable without recourse</td><td>Lets you clear Factored with recourse on remittance batches${c('sys')}</td></tr>
    <tr><td>Number of Bills Receivable Rule</td><td>One per Customer, Customer Due Date, Invoice, Payment Schedule, Site, or Site Due Date${c('crm')}</td></tr>
    <tr><td>Bills Receivable Maturity Date Rule</td><td>Earliest or Latest due date${c('crm')}</td></tr>
    <tr><td>Bills receivable inherit transaction numbers</td><td>Only for single-transaction bills${c('crm')}</td></tr>
    <tr><td>Lead Days; Minimum and Maximum Amount</td><td>How early transactions join; bill size limits${c('crm')}</td></tr>
    <tr><td>Remittance Method</td><td>Standard or Factoring${c('rrm')}</td></tr>
    <tr><td>Clearing Days; Risk Elimination Days; Collection Days</td><td>Bank clearing timing; risk clearance after maturity for factoring with recourse; collection after maturity${c('rba')}</td></tr>
    <tr><td>Override bank</td><td>Change remittance bank on a batch after creation${c('rba')}</td></tr></table>`,
  flow: [['Options', 'Enable bills receivable'], ['Drawees', 'Drawee + Bill-to site, accounts, bank'], ['Creation method', 'Grouping, maturity, limits'], ['Remittance method', 'Standard or factoring, bank account']],
  example: `<p>Vision Gulf uses One per Customer Due Date and maturity Latest, with a maximum of AED 90,000. An AED 100,000 invoice applied to one bill leaves AED 10,000 open on the invoice${c('crm')}.</p>`,
  gotchas: `<ul><li>A maximum amount must be matched exactly; a minimum means no bill unless the total is above it${c('crm')}.</li>
    <li>For One per Customer rules, Drawee must be the primary business purpose of the site${c('prep')}.</li>
    <li>Disputed transactions and other bills can't be batched into bills${c('prep')}.</li>
    <li>Late charges on bills can only be debit memos or invoices; adjustment-type late charges skip bills${c('late')}.</li>
    <li>For an unsigned bill type, leave both Signed and Issued by drawee unchecked${c('signed')}.</li>
    <li>The Factoring field on the remittance bank account isn't used for bills receivable${c('rba')}.</li></ul>`,
  reports: `<p>See <a href="#t--ar--ar-1j-2">AR 1J.2</a> and <a href="#t--ar--ar-1j-3">1J.3</a> for batches and remittances in use.</p>`,
  security: `<p>Bills receivable setup is part of the Receivables implementation tasks.</p>`,
  takeaways: `<ul><li>Drawee = site with Drawee and Bill-to.</li><li>Creation method builds bills; remittance method sends them.</li></ul>`,
}));
})();
