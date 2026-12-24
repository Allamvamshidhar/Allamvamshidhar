// Daily insights, batch 4: Payables, Cash Management and Tax. Each paraphrases the cited 26D FAQ. Append only.
(function () {
const S = FFA.S, P = t => S('fappp', t), T = t => S('fautx', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(P('Can I cancel an invoice that has a no rate hold?'), { id: 'ins-ap-norate-cancel', title: 'An invoice with a No rate hold can\'t even be cancelled until it has a rate', modules: ['ap'], level: 'intermediate', topics: ['ap-1d-1', 'ap-1c-1'] }, c => ({
  problem: `A USD invoice entered by mistake has a No rate hold, and Cancel fails.`,
  flow: [['Why', `Cancel needs conversion rates, and this invoice has none ${c('a')}.`]],
  resolution: `<ol><li>Load the daily rate.</li><li>Run Apply Missing Conversion Rates.</li><li>Check the rate is on the invoice.</li><li>Cancel again ${c('a')}.</li></ol>`,
  why: `Even reversing a mistake needs the accounting to be complete.`,
}));

add(P("Why can't I reverse an invoice distribution?"), { id: 'ins-ap-reverse-dist', title: 'Reverse distribution is greyed out: matched, tax and variance lines are the usual reasons', modules: ['ap'], level: 'intermediate', topics: ['ap-1c-3', 'ap-1c-4'] }, c => ({
  problem: `You want to move an invoice line to another cost centre by reversing its distribution, and the action isn't allowed.`,
  flow: [['The distribution', `Already reversed, a variance distribution (invoice price or conversion rate variance), or withholding ${c('a')}.`],
    ['The line', `Matched to a PO or receipt, corrected or correcting, a tax line, an item line with tax calculated, or one with charge allocations ${c('a')}.`],
    ['The invoice', `Canceled ${c('a')}.`]],
  resolution: `<ol><li>For a recoverable tax distribution, Reverse is refused ("This invoice action isn't applicable for the invoice distribution in its current state"); use Adjust Tax Recovery instead (✓ Checked in a test instance (Dec 2026)).</li><li>⚠ Unverified — field knowledge: for matched lines, correct through the match, for example a credit memo matched to the PO.</li></ol>`,
  why: `Most real invoices are matched and taxed, so this rule bites often.`,
}));

add(P("Why can't I delete an invoice?"), { id: 'ins-ap-delete', title: 'Delete versus cancel: once validated, matched or taxed, an invoice can only be cancelled', modules: ['ap'], level: 'basic', topics: ['ap-1c-1', 'ap-1d-1'] }, c => ({
  problem: `A duplicate invoice was keyed. Delete is refused.`,
  flow: [['Delete is blocked when', `The invoice is validated, matched to a PO or receipt, has tax calculated, or is in approval with a status other than Required or Not required ${c('a')}.`]],
  resolution: `<ol><li>Cancel instead. That's the auditable route for anything already processed.</li></ol>`,
  why: `Delete leaves no trace, so Oracle allows it only before anything happens to the invoice.`,
}));

add(P('What happens if I force approve an invoice?'), { id: 'ins-ap-force-approve', title: 'Force approve: what it ends and what it records', modules: ['ap'], level: 'basic', topics: ['ap-1e-1'] }, c => ({
  problem: `An approver is on leave and a critical supplier invoice is stuck.`,
  flow: [['If approval is Initiated', `Force approve ends the approval process, cancels pending notifications, sets the status to Manually approved, and records it in the approval history ${c('a')}.`],
    ['Otherwise', `It sets Manually approved and records it in the history ${c('a')}.`]],
  resolution: `<ol><li>Give the force approve privilege to a small group, and review the history at audit.</li></ol>`,
  why: `It's traceable, but it bypasses the workflow completely.`,
}));

add(P('What happens if I terminate the payment process?'), { id: 'ins-ap-terminate-ppr', title: 'Terminating a payment file sends every invoice back for reselection', modules: ['ap'], level: 'intermediate', topics: ['ap-1f-1'] }, c => ({
  problem: `A payment file was built with the wrong bank account.`,
  flow: [['Result', `The payment file becomes Terminated, each payment in it becomes Canceled, and Payables unlocks the documents payable so they can be selected again ${c('a')}.`]],
  resolution: `<ol><li>Terminate, fix the setup, and run a new payment process request.</li></ol>`,
  why: `Nothing was paid, so there's no void to do: the invoices are simply free again.`,
}));

add(P("Why didn't an installment get selected for payment?"), { id: 'ins-ap-not-selected', title: 'Invoice skipped by the payment run? The Not Selected tab tells you why', modules: ['ap'], level: 'basic', topics: ['ap-1f-1', 'ap-1e-1'] }, c => ({
  problem: `An invoice met the payment run's criteria but wasn't paid.`,
  flow: [['Where to look', `Review Installments, Not Selected tab ${c('a')}.`],
    ['Typical reasons', `Rejected by an approver, withholding calculation failed, a credit took the payment below zero, needs revalidation or approval, never validated, or the payment date is in a closed period ${c('a')}.`]],
  resolution: `<ol><li>Fix the reason shown, then include it in the next run.</li></ol>`,
  why: `A payment date in a closed period skips the installment without an error on the invoice, so check the calendar first ${c('a')}.`,
}));

add(P("Why didn't my invoices get picked up for validation?"), { id: 'ins-ap-coding-validation', title: 'Invoices skipped by validation: account coding still in progress', modules: ['ap'], level: 'basic', topics: ['ap-1d-1'] }, c => ({
  problem: `The validation process ran, but some invoices are still Not validated.`,
  flow: [['Why', `Invoices whose account coding status is Initiated are skipped, because accounting details are still being entered ${c('a')}.`]],
  resolution: `<ol><li>Finish the Invoice Account Coding workflow, then validate.</li></ol>`,
  why: `It looks like a validation error, but it's a workflow step.`,
}));

add(P('How can I exclude reversal journal entries from the bank statement reconciliation?'), { id: 'ins-cm-exclude-reversals', title: 'Keep reversed GL journals out of bank reconciliation', modules: ['cm', 'gl'], level: 'advanced', topics: ['cm-1d-2', 'cm-1g-1'] }, c => ({
  problem: `GL journals to the cash account and their reversals both show up as reconciliation candidates and clutter the Cash to GL report.`,
  flow: [['The feature', `<b>Exclude Reversal Journal Entries from Bank Statement Reconciliation</b> removes reversals and their original journals from reconciliation and from the Cash to General Ledger Reconciliation Report ${c('a')}.`],
    ['How to turn it on', `Set profile option <b>CE_GL_RECON_ENABLED</b> to Yes, then enable the feature in Opt In. This also allows reconciling statement lines directly to GL journal lines ${c('a')}.`]],
  resolution: `<ol><li>Profile option, then Opt In ${c('a')}.</li></ol>`,
  why: `A cleaner reconciliation workload with no configuration beyond a switch.`,
}));

add(P("Why can't I create a manual distribution?"), { id: 'ins-ap-manual-dist', title: 'Adjusting a paid invoice needs an option most teams forget', modules: ['ap', 'tx'], level: 'intermediate', topics: ['ap-1c-3', 'ap-2b-3'] }, c => ({
  problem: `You need to add a distribution to a paid invoice, and it's blocked.`,
  flow: [['Blocked when', `The invoice is canceled, paid without <b>Allow adjustments to paid invoices</b>, selected for payment, an interest invoice, a partly or fully applied prepayment, or in approval. Also when the line is canceled, a prepayment application, or a withholding line ${c('a')}.`]],
  resolution: `<ol><li>Enable Allow adjustments to paid invoices in Manage Invoice Options if your policy allows it ${c('a')}.</li></ol>`,
  why: `The same option also unlocks Edit Taxes on paid AP invoices (see the next insight).`,
}));

add(T("Why isn't Edit Taxes enabled for the AP invoice?"), { id: 'ins-tx-edit-taxes', title: 'Edit Taxes missing on an AP invoice: the same paid-invoice option', modules: ['tx', 'ap'], level: 'intermediate', topics: ['tx-1b-4', 'ap-1c-6'] }, c => ({
  problem: `Tax was calculated wrongly on a paid invoice, and Edit Taxes isn't available.`,
  flow: [['Why', `Edit Taxes depends on <b>Allow adjustments to paid invoice</b> in Manage Invoice Options for the business unit ${c('a')}.`]],
  resolution: `<ol><li>Setup and Maintenance → Manage Invoice Options → select the business unit → enable the option ${c('a')}.</li></ol>`,
  why: `One business-unit option controls two features that look unrelated.`,
}));

add(P("What happens if I don't define an interest rate for an overdue invoice?"), { id: 'ins-ap-interest-rate', title: 'Interest invoices switched on but never created? Check the rate on the day after due', modules: ['ap'], level: 'basic', topics: ['ap-1f-9'] }, c => ({
  problem: `Create interest invoices is enabled, yet no interest invoices appear for late payments.`,
  flow: [['Why', `If no interest rate is defined for the day after the invoice due date, no interest is calculated and no interest invoice is created ${c('a')}.`]],
  resolution: `<ol><li>Maintain interest rates with effective dates that cover every due date.</li></ol>`,
  why: `The failure is silent: no error, just no interest.`,
}));

add(P('What happens if I create recurring invoices for a Payables period with a status of Never Opened?'), { id: 'ins-ap-recurring-closed', title: 'Recurring invoices created ahead of time land on a closed period hold', modules: ['ap'], level: 'basic', topics: ['ap-1c-10', 'ap-2d-1'] }, c => ({
  problem: `You generated the year's rent invoices in April and they're all on hold.`,
  flow: [['Why', `Invoices for a Never Opened period get a closed period hold automatically ${c('a')}.`]],
  resolution: `<ol><li>When each period opens, run validation and the hold is released ${c('a')}.</li></ol>`,
  why: `It's expected behaviour, not an error.`,
}));

add(T("Why isn't the tax applied to a transaction?"), { id: 'ins-tx-not-applied', title: 'Tax not calculating: four checks, in order', modules: ['tx'], level: 'intermediate', topics: ['tx-1a-1', 'tx-1d-1'] }, c => ({
  problem: `A new business unit's invoices come through with no tax.`,
  flow: [['Check', `<ol><li>The business unit or legal entity is subscribed to the regime.</li><li>The party type is right: with <b>Use Legal Entity Subscription</b> on, subscribe as First Party Legal Entity, not Business Unit Owning Tax Content.</li><li>Regime, tax, status, jurisdiction and rate are active and not end-dated.</li><li>If the tax isn't applicable by default, applicability rules exist.</li></ol> ${c('a')}`]],
  resolution: `<ol><li>Work through the four checks before you open a service request.</li></ol>`,
  why: `The party type mismatch is easy to miss when a new business unit copies another's setup.`,
}));

add(T('What happens if I make the transaction line inclusive of tax?'), { id: 'ins-tx-inclusive', title: 'Inclusive tax: the rate-level setting wins', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-4'] }, c => ({
  problem: `Some supplier invoices quote tax-inclusive prices; others don't.`,
  flow: [['Behaviour', `Inclusive means the line amount contains the tax; the taxable amount is recalculated when you change the setting ${c('a')}.`],
    ['Where to allow it', `<b>Allow override and entry of inclusive tax lines</b> at tax or tax rate level. The rate-level setting takes precedence over every other level ${c('a')}.`]],
  resolution: `<ol><li>Enable override where suppliers mix inclusive and exclusive pricing ${c('a')}.</li></ol>`,
  why: `Without it, users key gross amounts and tax is added on top of tax.`,
}));
})();
