// Daily insights, batch 11: Receivables setup decisions. Each paraphrases the cited 26D FAQ page (Implementing Receivables). Append only.
(function () {
const S = FFA.S, R = t => S('fairp', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(R('Does a new customer belong to a customer account?'), { id: 'ins-ar-party-vs-account', title: 'A new customer isn\'t billable until it has an account and a bill-to site', modules: ['ar'], level: 'basic', topics: ['ar-1b-1'] }, c => ({
  problem: `A customer was created, but it doesn't appear when entering an invoice.`,
  flow: [['Party only', `Creating the person or organization only records a selling relationship ${c('a')}.`], ['Needed', `At least one customer account and one account site with a bill-to purpose ${c('a')}.`], ['Profile', `Manually created accounts get the DEFAULT profile ${c('a')}.`]],
  resolution: `<ol><li>Add the account and a bill-to site ${c('a')}.</li><li>Change the profile class if DEFAULT isn't right.</li></ol>`,
  why: `Party, account and site are three separate records.`,
}));
add(R('How can I update other customer information?'), { id: 'ins-ar-inactivate-party', title: 'Inactivating a customer party doesn\'t inactivate its accounts', modules: ['ar'], level: 'intermediate', topics: ['ar-1b-1'] }, c => ({
  problem: `A customer was inactivated, but users can still invoice it.`,
  flow: [['How', `Inactivate an account or site by entering its end date ${c('a')}.`], ['Catch', `If you inactivate the party, also inactivate its accounts; otherwise they stay available for transactions and receipts ${c('a')}.`]],
  resolution: `<ol><li>End-date the accounts and sites, not just the party ${c('a')}.</li></ol>`,
  why: `It stops sales to a closed customer.`,
}));
add(R('What happens if a customer hierarchy type is deactivated?'), { id: 'ins-ar-hierarchy-deactivate', title: 'Deactivating a customer hierarchy type: end-date its paying relationships too', modules: ['ar'], level: 'advanced', topics: ['ar-1b-3'] }, c => ({
  problem: `A group restructure retired a customer hierarchy type.`,
  flow: [['Effect', `Its active paying relationship assignments stop being valid ${c('a')}.`], ['Required', `End-date each assignment on or before the deactivation date ${c('a')}.`]],
  resolution: `<ol><li>End-date the assignments as part of the same change ${c('a')}.</li></ol>`,
  why: `Leftover assignments confuse who can pay for whom.`,
}));
add(R('How can I arrange the creation of transaction types?'), { id: 'ins-ar-trx-type-order', title: 'Create transaction types in order: credit memo, invoice, then debit memo', modules: ['ar'], level: 'basic', topics: ['ar-2b-1'] }, c => ({
  problem: `An invoice type can't be saved because its credit memo type doesn't exist yet.`,
  flow: [['Order', `Credit memo types, then invoice types, then debit memo types, so dependencies exist when needed ${c('a')}.`]],
  resolution: `<ol><li>Follow that order in setup ${c('a')}.</li></ol>`,
  why: `Saves rework in rapid implementation.`,
}));
add(R('How can I use transaction types to review and update customer balances?'), { id: 'ins-ar-preliminary-type', title: 'A Preliminary transaction type with Open Receivable = No keeps drafts off customer balances', modules: ['ar'], level: 'advanced', topics: ['ar-2b-1'] }, c => ({
  problem: `Sensitive credit memos should be reviewed before they reduce what the customer owes.`,
  flow: [['Preliminary', `A type with Open Receivable = No doesn't update customer balances ${c('a')}.`], ['Final', `After review, switch the transactions to a type with Open Receivable = Yes ${c('a')}.`]],
  resolution: `<ol><li>Create Preliminary and Final types and use them as a review step ${c('a')}.</li></ol>`,
  why: `An approval step built from configuration alone.`,
}));
add(R('How can I manage credit memos with transaction sources?'), { id: 'ins-ar-cm-source', title: 'Separate credit memo numbering: put a credit transaction source on the invoice source', modules: ['ar'], level: 'intermediate', topics: ['ar-2b-2'] }, c => ({
  problem: `Credit memos use the same number range as invoices, and auditors want them separate.`,
  flow: [['Approval-created credit memos', `Use a Manual transaction source ${c('a')}.`], ['Different numbering', `Define a credit memo transaction source and assign it in the invoice source's Credit Transaction Source field ${c('a')}.`]],
  resolution: `<ol><li>Create the credit memo source first, then link it ${c('a')}.</li></ol>`,
  why: `Number ranges are hard to change after go-live.`,
}));
add(R('How can I define a default remit-to address?'), { id: 'ins-ar-remit-to', title: 'Remit-to addresses are assigned by country, region and postal code range', modules: ['ar'], level: 'basic', topics: ['ar-2b-3'] }, c => ({
  problem: `Invoices to Gulf customers show the India remit-to address.`,
  flow: [['Assignment', `In Receipts from Criteria, pick a country; optionally a state or region and a postal code range ${c('a')}.`], ['Country only', `All bill-to sites in that country get it ${c('a')}.`]],
  resolution: `<ol><li>Assign a remit-to per country or region you bill ${c('a')}.</li></ol>`,
  why: `Customers pay where the invoice tells them to.`,
}));
add(R('How does AutoInvoice validate remit-to addresses?'), { id: 'ins-ar-autoinvoice-remit', title: 'AutoInvoice rejects invoices with no remit-to address for the bill-to location', modules: ['ar'], level: 'intermediate', topics: ['ar-1d-2', 'ar-2b-3'] }, c => ({
  problem: `Invoices for a new country all failed import.`,
  flow: [['Rule', `AutoInvoice rejects invoices when it can't find a remit-to address ${c('a')}.`]],
  resolution: `<ol><li>Define a remit-to for the location, or a default one ${c('a')}.</li></ol>`,
  why: `Expanding into a new country needs this first.`,
}));
add(R('Can I generate balance forward bills in advance of the scheduled billing cycle date?'), { id: 'ins-ar-bfb-draft', title: 'Preview next month\'s balance forward bill with a draft future run', modules: ['ar'], level: 'intermediate', topics: ['ar-1i-3'] }, c => ({
  problem: `A customer wants to see their consolidated bill before the cycle date.`,
  flow: [['How', `Run Create Balance Forward Bills with Generate Bill = Print draft future balance forward bills ${c('a')}.`], ['Content', `Everything up to the next cycle end, including earlier unbilled and future-dated items; due dates follow the terms ${c('a')}.`]],
  resolution: `<ol><li>Send the draft; the final bill runs on the cycle date ${c('a')}.</li></ol>`,
  why: `Large customers like to check before they're billed.`,
}));
add(R("How can I change a customer's billing cycle?"), { id: 'ins-ar-bfb-cycle', title: 'Change a billing cycle by changing the profile\'s balance forward payment terms', modules: ['ar'], level: 'intermediate', topics: ['ar-1i-3', 'ar-2c-1'] }, c => ({
  problem: `A customer moves from weekly to monthly consolidated billing.`,
  flow: [['How', `Assign different balance forward payment terms on the customer profile; future transactions take them ${c('a')}.`]],
  resolution: `<ol><li>Change the profile's terms; existing transactions keep theirs ${c('a')}.</li></ol>`,
  why: `The cycle lives on the payment terms, not the customer.`,
}));
add(R('How can I create a statement site?'), { id: 'ins-ar-statement-site-setup', title: 'Statement site: one active bill-to site per account', modules: ['ar'], level: 'basic', topics: ['ar-1i-5'] }, c => ({
  problem: `Statements should consolidate all of a customer's sites.`,
  flow: [['Rules', `Only a bill-to site can be the statement site, and only one active per account ${c('a')}.`], ['Effect', `One consolidated statement for all bill-to sites ${c('a')}.`]],
  resolution: `<ol><li>Mark the head-office bill-to site as statement site ${c('a')}.</li></ol>`,
  why: `It turns many statements into one.`,
}));
add(R('How do on-account and unapplied receipts appear on statements?'), { id: 'ins-ar-statement-unapplied', title: 'Unapplied cash on a consolidated statement prints on its own page', modules: ['ar'], level: 'intermediate', topics: ['ar-1i-5'] }, c => ({
  problem: `A customer can't find their unapplied payment on the statement.`,
  flow: [['Without statement site', `Receipts show on each bill-to site's statement ${c('a')}.`], ['With statement site', `On-account and unapplied receipts are summarized as credits on a separate page, before the per-site subtotals ${c('a')}.`]],
  resolution: `<ol><li>Point the customer to the credits page ${c('a')}.</li></ol>`,
  why: `It saves a support call.`,
}));
add(R('How can I present late charges on bills receivable?'), { id: 'ins-ar-br-late-charges', title: 'Late charges on bills receivable: debit memo or invoice, never adjustment', modules: ['ar'], level: 'advanced', topics: ['ar-1i-4', 'ar-1j-2'] }, c => ({
  problem: `Late charges were set up as adjustments, and overdue bills receivable got none.`,
  flow: [['Rule', `Bills receivable can't be adjusted, so late charges there must be debit memos or interest invoices ${c('a')}.`], ['With Adjustment type', `Late charges are created for all overdue items except bills receivable ${c('a')}.`]],
  resolution: `<ol><li>Use debit memo or invoice late charges if you issue bills receivable ${c('a')}.</li></ol>`,
  why: `Otherwise bills receivable escape late charges.`,
}));
add(R('How can I create a customer drawee?'), { id: 'ins-ar-drawee', title: 'Bills receivable need a site with both Drawee and Bill-to purposes', modules: ['ar'], level: 'advanced', topics: ['ar-1j-2', 'ar-2h-1'] }, c => ({
  problem: `Transactions can't be selected for bills receivable creation.`,
  flow: [['Setup', `Create a customer site with both Drawee and Bill-to purposes, for each account using bills receivable ${c('a')}.`], ['Transactions', `Use that drawee site as the bill-to customer ${c('a')}.`]],
  resolution: `<ol><li>Add the Drawee purpose and bill from that site ${c('a')}.</li></ol>`,
  why: `Both purposes on one site is the easy-to-miss part.`,
}));
add(R("What's the difference between a signed and unsigned bill receivable?"), { id: 'ins-ar-br-signed', title: 'Signed vs unsigned bills receivable: acceptance first or not', modules: ['ar'], level: 'advanced', topics: ['ar-1j-2', 'ar-2h-1'] }, c => ({
  problem: `A bill is stuck waiting for something before remittance.`,
  flow: [['Signed', `Needs drawee acceptance before you complete and remit it ${c('a')}.`], ['Unsigned', `No acceptance; the bill itself is the claim. Leave Signed and Issued by drawee unchecked on the type ${c('a')}.`]],
  resolution: `<ol><li>Pick the type that matches local practice ${c('a')}.</li></ol>`,
  why: `Signed bills add a step that can stall remittance.`,
}));
add(R('How can I use partial receipts?'), { id: 'ins-ar-partial-receipts', title: 'AutoCash and late charges: why a full payment can look partial', modules: ['ar'], level: 'advanced', topics: ['ar-1f-3', 'ar-1i-4'] }, c => ({
  problem: `A ₹1,00,000 receipt for a ₹1,00,000 invoice wasn't applied by AutoCash.`,
  flow: [['Option', `Apply partial receipts, with Apply to the Oldest Invoice First, lets AutoCash apply less than the full amount ${c('a')}.`], ['Late charge trap', `If late charges count in the open balance and partial receipts are off, a payment equal to the invoice but not its late charge looks partial, so it isn't applied ${c('a')}.`]],
  resolution: `<ol><li>Enable partial receipts, or exclude late charges from the open balance calculation ${c('a')}.</li></ol>`,
  why: `It explains unapplied cash after late charges start.`,
}));
add(R('How is an AutoCash rule set selected and used?'), { id: 'ins-ar-autocash-select', title: 'When AutoCash applies: after Match Receipts By fails, from site, account, then system options', modules: ['ar'], level: 'intermediate', topics: ['ar-1f-3'] }, c => ({
  problem: `Two customers' receipts are applied by different logic.`,
  flow: [['First', `Match Receipts By rules try to match receipts to transactions ${c('a')}.`], ['Then', `AutoCash rule set from the site profile, else the account profile, else system options (with the profile's discount grace days) ${c('a')}.`]],
  resolution: `<ol><li>Check the site profile first when behaviour differs ${c('a')}.</li></ol>`,
  why: `Profile-level rule sets override your standard.`,
}));
add(R('How does AutoApply manage invalid transaction numbers?'), { id: 'ins-ar-autoapply-invalid', title: 'Lockbox AutoApply with bad invoice numbers: Post Partial Amount as Unapplied', modules: ['ar'], level: 'intermediate', topics: ['ar-1g-1', 'ar-1g-2'] }, c => ({
  problem: `A lockbox receipt quoted three invoices, one with a typo.`,
  flow: [['Rule', `Receipts are applied to the valid invoices; the rest is handled by Post Partial Amount as Unapplied and left Unapplied ${c('a')}.`]],
  resolution: `<ol><li>Enable the option so valid parts still apply ${c('a')}.</li></ol>`,
  why: `Otherwise one typo can hold up the whole receipt. ⚠ Unverified — field knowledge.`,
}));
add(R('What are the exception rule activities?'), { id: 'ins-ar-exception-activities', title: 'Over- and under-payment handling: two default activities in system options', modules: ['ar'], level: 'advanced', topics: ['ar-2a-1', 'ar-2a-2'] }, c => ({
  problem: `Small over- and under-payments should be written off automatically.`,
  flow: [['Rule set', `The application exception rule set decides the action on over- and under-payments ${c('a')}.`], ['Defaults', `System options › Cash Processing: Exception Rule Adjustment Activity and Exception Rule Write-off Activity ${c('a')}.`]],
  resolution: `<ol><li>Set both activities before turning on exception rules ${c('a')}.</li></ol>`,
  why: `Without them, the rule has nowhere to post.`,
}));
add(R('What are distribution sets?'), { id: 'ins-ar-dist-sets', title: 'Miscellaneous receipts take their accounts from distribution sets', modules: ['ar'], level: 'basic', topics: ['ar-1f-5'] }, c => ({
  problem: `Interest received from the bank must hit Interest Income automatically.`,
  flow: [['What they are', `Groups of GL accounts giving credit accounts for positive miscellaneous receipts and debit accounts for negative ones ${c('a')}.`]],
  resolution: `<ol><li>Define an interest income distribution set and use it on the receipt ${c('a')}.</li></ol>`,
  why: `It removes manual coding on non-invoice receipts.`,
}));
add(R('What legal entity is assigned to a receipt?'), { id: 'ins-ar-receipt-le', title: 'A receipt\'s legal entity comes from its bank account; cross-entity applications become intercompany', modules: ['ar'], level: 'advanced', topics: ['ar-1f-1', 'gl-1d-1'] }, c => ({
  problem: `Vision India's receipt paid an invoice of another legal entity in the same business unit.`,
  flow: [['Source', `The receipt method's remittance bank account sets the legal entity. Refunds inherit the original receipt's ${c('a')}.`], ['Across entities', `Allowed within one business unit; recorded in the subledger as intercompany accounting ${c('a')}.`]],
  resolution: `<ol><li>Expect intercompany lines when applying across legal entities ${c('a')}.</li></ol>`,
  why: `It explains intercompany entries on a plain receipt.`,
}));
add(R('What creation method should a receipt class have?'), { id: 'ins-ar-receipt-class-method', title: 'Receipt class creation method: Automatic for direct debit, Manual for entered and lockbox', modules: ['ar'], level: 'basic', topics: ['ar-1f-1'] }, c => ({
  problem: `Lockbox receipts were set up under an automatic receipt class.`,
  flow: [['Automatic', `Receipts created in batches from selected transactions; Payments captures the funds ${c('a')}.`], ['Manual', `Receipts entered by hand or imported by lockbox ${c('a')}.`]],
  resolution: `<ol><li>Lockbox → Manual class ${c('a')}.</li></ol>`,
  why: `The wrong class sends receipts down the wrong process.`,
}));
add(R('What happens if no credit currency is defined?'), { id: 'ins-ar-credit-currency', title: 'No credit currency anywhere? Credit checking falls back to USD at Corporate rates', modules: ['ar'], level: 'advanced', topics: ['ar-1l-2'] }, c => ({
  problem: `Vision India's credit limits behave oddly.`,
  flow: [['Fallback', `If no profile has a credit currency, AR: Default Credit Management Currency applies; if that's blank, USD ${c('a')}.`], ['Rate type', `With none defined, Corporate ${c('a')}.`]],
  resolution: `<ol><li>Set the profile option to INR for India ${c('a')}.</li></ol>`,
  why: `An INR limit compared in USD is badly wrong.`,
}));
add(R('How can I manage the users that have approval limits?'), { id: 'ins-ar-approval-limits', title: 'Receivables approval limits are per user, document type and currency', modules: ['ar'], level: 'basic', topics: ['ar-1e-3', 'ar-1e-1'] }, c => ({
  problem: `A collector's adjustment in AED went for approval although their INR limit is high.`,
  flow: [['Key', `User + document type + currency ${c('a')}.`], ['Upkeep', `Update limits when people move ${c('a')}.`]],
  resolution: `<ol><li>Define limits in each currency the user works in ${c('a')}.</li></ol>`,
  why: `A limit in one currency doesn't cover another.`,
}));
add(R('How can I modify a predefined aging method?'), { id: 'ins-co-aging-copy', title: 'Predefined aging methods can\'t be edited: duplicate them', modules: ['co', 'ar'], level: 'basic', topics: ['co-1b-1'] }, c => ({
  problem: `Collections wants a 0–15 bucket the standard method doesn't have.`,
  flow: [['Rule', `Predefined methods can't be changed. Duplicate one ("Copy 5 Bucket Aging") and edit the copy ${c('a')}.`]],
  resolution: `<ol><li>Manage Aging Methods › Duplicate ${c('a')}.</li></ol>`,
  why: `Copy first, then change.`,
}));
add(R("What's the difference between a null data point value and a zero data point value?"), { id: 'ins-co-null-zero', title: 'Scoring data points: null means no activity, zero means activity with a zero result', modules: ['co', 'ar'], level: 'advanced', topics: ['co-1b-2', 'ar-1l-2'] }, c => ({
  problem: `Two customers with "0" late payments score differently.`,
  flow: [['Null', `No activity, for example no payments ever made ${c('a')}.`], ['Zero', `Activity happened, but the value is zero, for example everything paid on time ${c('a')}.`]],
  resolution: `<ol><li>Score null and zero ranges separately ${c('a')}.</li></ol>`,
  why: `A new customer shouldn't look like a perfect payer.`,
}));
})();
