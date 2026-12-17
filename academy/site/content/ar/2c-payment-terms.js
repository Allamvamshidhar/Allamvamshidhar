// Section 2C (Payment terms and discounts): ar-2c-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  guide: I('Guidelines for Defining Payment Terms'),
  split: I('Split Payment Terms and Amounts Due'),
  basis: I('Payment Terms Discount Basis'),
  calc: I('How Discounts Are Calculated'),
  ex: I('Example of Deriving Discount Amounts'),
  types: I('Receivables Activity Types'),
  sysopt: I('Guidelines for Receivables System Option Settings'),
  bf: I("What's the difference between balance forward payment terms and other payment terms?"),
};

FFA.topics['ar-2c-1'] = T(['guide', 'split', 'basis', 'calc', 'ex', 'bf', 'types', 'sysopt'], c => ({
  learn: `<ul><li>How payment terms default onto manual transactions.</li><li>Discounts: basis, basis date, partial payments, earned and unearned.</li><li>Split terms, print lead days, prepayment and balance forward terms.</li></ul>`,
  usecases: `<ul><li>Vision US offers 2% 10, Net 30.</li><li>Vision India bills a project in two installments, with all tax in the first.</li></ul>`,
  concept: `<p>[[Payment terms|Payment terms]] set due dates and discount dates. You assign them to customer account and site profiles and to transaction types, and they default onto manual transactions${c('guide')}.</p>`,
  process: `<ol><li>Create the terms: discount lines, Discount Basis, Discount Basis Date, partial payment option${c('guide')}${c('basis')}.</li>
    <li>For installments, set the Installment Option and payment schedule${c('guide')}${c('split')}.</li>
    <li>Assign terms to profiles and transaction types; enable Override terms on profiles if users may change them${c('guide')}.</li></ol>`,
  accounting: `<p>Discounts are taken at receipt application using the Earned Discount and Unearned Discount [[Receivables activity|activities]]${c('types')}; unearned discounts need the Allow unearned discounts system option${c('sysopt')}.</p>
    <table><tr><th>Case</th><th>Formula${c('calc')}</th></tr>
    <tr><td>Maximum discount</td><td>Amount due original × (highest discount % − discount taken)</td></tr>
    <tr><td>Earned, partial allowed, receipt &gt; remaining − discount</td><td>Amount due remaining × discount %</td></tr>
    <tr><td>Earned, partial allowed, receipt ≤ remaining − discount</td><td>(Receipt × discount %) / (1 − discount %)</td></tr>
    <tr><td>Unearned, partial allowed</td><td>Maximum discount − earned discount</td></tr>
    <tr><td>Partial not allowed</td><td>Discount only if the receipt closes the installment</td></tr></table>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Discount Basis</td><td>Invoice Amount; Lines Only; Lines, Freight Items and Tax; Lines and Tax, not Freight Items and Tax${c('basis')}</td></tr>
    <tr><td>Discount Basis Date</td><td>Receipt Date, Receipt Application Date or Deposit Date${c('guide')}</td></tr>
    <tr><td>Allow discount on partial payments</td><td>Also needs the Discount on partial payment system option${c('guide')}</td></tr>
    <tr><td>Print Lead Days</td><td>Print transactions that many days before the transaction date${c('guide')}</td></tr>
    <tr><td>Installment Option</td><td>Allocate tax and freight across installments, or include them in the first installment${c('guide')}${c('split')}</td></tr>
    <tr><td>Prepayment</td><td>Marks terms that require prepayment; doesn't capture funds itself${c('guide')}</td></tr>
    <tr><td>Billing cycle (balance forward terms)</td><td>Passed to Create Balance Forward Bill; installment settings disabled${c('bf')}</td></tr></table>`,
  flow: [['Define', 'Discounts, basis, installments'], ['Assign', 'Site profile, account profile, transaction type'], ['Default', 'Onto manual transactions'], ['Apply', 'Discounts at receipt application']],
  example: `<p>Vision US invoice USD 1,000 on 2% 10, Net 30, partial-payment discounts allowed. A USD 980 receipt within 10 days is not more than remaining less discount (1,000 − 20), so earned discount = 980 × 0.02 / 0.98 = USD 20 and the invoice closes${c('calc')}.</p>
    <p>Split terms with base 100 and relative amounts 40 and 60 with Allocate tax and freight: a USD 1,000 invoice gives installments of 400 and 600 (relative ÷ base × invoice amount)${c('split')}.</p>`,
  gotchas: `<ul><li>Default order: bill-to site profile, then account profile, then transaction type${c('guide')}.</li>
    <li>Without Override terms, users can't change defaulted terms; if no terms default, none are available. Put terms on the transaction types you use${c('guide')}.</li>
    <li>Discount applies when transaction date + discount period ≥ the discount basis date${c('guide')}.</li>
    <li>With Lines Only, no discount is taken on amounts applied to tax, freight or late charges${c('calc')}.</li>
    <li>Balance forward terms can't be switched to ordinary terms and back${c('bf')}.</li></ul>`,
  reports: `<p>Print Receivables Transactions respects Print Lead Days${c('guide')}.</p>`,
  security: `<p>Payment terms are setup data, typically maintained by implementers.</p>`,
  takeaways: `<ul><li>Site, account, type: the default order.</li><li>Partial-payment discounts need both the terms option and the system option.</li></ul>`,
}));
})();
