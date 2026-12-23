// Flow lab: Revenue Management. Event sequences from 26D fafrm "Basic Accounting Entries in Revenue Management";
// amounts are a Vision India example (INR) with allocation equal to billing, so no discount line.
(function () {
const S = FFA.S, R = t => S('fafrm', t);
const SRC = { basic: R('Basic Accounting Entries in Revenue Management') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, ['basic'], c => ({
  id: 'rm-obligation', module: 'rm', title: 'Revenue Management: contract asset, liability and clearing, fulfilment-first or invoice-first',
  intro: `Vision India has a ₹1,20,000 implementation obligation in a revenue contract, billed through Receivables. The order of events decides which contract accounts move first ${c('basic')}. The allocated amount equals the invoice amount here; when they differ, the difference goes to the Contract Discount account ${c('basic')}.`,
  topics: ['rm-1b-1', 'rm-1a-3', 'rm-1d-1'],
  start: 'pick',
  steps: {
    pick: { title: 'Which happens first?', did: 'The contract is identified and the price allocated. Nothing is accounted yet.', entries: [],
      note: `Revenue Management accounts for the first performance event, then for satisfaction and billing as they happen ${c('basic')}.`,
      choices: [['The work is delivered before the invoice', 'f1'], ['The invoice goes out before the work', 'i1']] },
    f1: { title: 'Initial performance event (delivery)', did: 'Delivery creates the initial performance event; run Create Accounting.',
      entries: [['Contract Asset', 120000, 0], ['Contract Liability', 0, 120000]], note: `The first event debits Contract Asset and credits Contract Liability ${c('basic')}.`,
      choices: [['The obligation is satisfied: recognize revenue', 'f2']] },
    f2: { title: 'Recognize revenue', did: 'The satisfaction event recognizes revenue.', entries: [['Contract Liability', 120000, 0], ['Contract Revenue', 0, 120000]],
      note: `Fulfilment debits Contract Liability and credits Contract Revenue ${c('basic')}. Revenue is booked and nothing is billed yet, so the Contract Asset balance is the unbilled amount.`,
      choices: [['Bill the customer in Receivables', 'f3']] },
    f3: { title: 'Invoice and billing event', did: 'Receivables completes the invoice; the billing event is imported into Revenue Management.', tag: 'derived',
      entries: [['Receivables', 120000, 0], ['Contract Clearing', 0, 120000], ['Contract Clearing', 120000, 0], ['Contract Asset', 0, 120000]],
      note: `The billing event debits Contract Clearing and credits Contract Asset ${c('basic')}. The Receivables side credits the clearing account, so clearing nets to zero once both are accounted. The Receivables leg is our reading of Oracle's example table.`, end: true },
    i1: { title: 'Invoice: initial performance event', did: 'Receivables completes the invoice first; the billing event is the initial performance event.',
      entries: [['Contract Asset', 120000, 0], ['Contract Liability', 0, 120000]], note: `When invoicing comes first, it creates the initial entry: Contract Asset to Contract Liability ${c('basic')}.`,
      choices: [['Account the billing', 'i2']] },
    i2: { title: 'Billing event', did: 'The Receivables invoice and the billing event are accounted.', tag: 'derived',
      entries: [['Receivables', 120000, 0], ['Contract Clearing', 0, 120000], ['Contract Clearing', 120000, 0], ['Contract Asset', 0, 120000]],
      note: `Billing debits Contract Clearing and credits Contract Asset ${c('basic')}. The Contract Liability balance is now billed-but-unearned revenue (deferred revenue).`,
      choices: [['The work is delivered: recognize revenue', 'i3']] },
    i3: { title: 'Recognize revenue', did: 'The satisfaction event recognizes revenue.', entries: [['Contract Liability', 120000, 0], ['Contract Revenue', 0, 120000]],
      note: `Fulfilment debits Contract Liability and credits Contract Revenue ${c('basic')}. Same end position as the other path: Receivables and Contract Revenue only.`, end: true },
  },
})));
})();
