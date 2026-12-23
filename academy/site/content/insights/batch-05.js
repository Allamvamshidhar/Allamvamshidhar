// Daily insights, batch 5: General Ledger and Fixed Assets. Each paraphrases the cited 26D FAQ. Append only.
(function () {
const S = FFA.S, G = t => S('faugl', t), E = t => S('faigl', t), A = t => S('faalm', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(G("Why didn't my journal batch post?"), { id: 'ins-gl-not-posted', title: 'Journal won\'t post? The secondary ledger\'s or reporting currency\'s period may be the one that\'s closed', modules: ['gl'], level: 'intermediate', topics: ['gl-1b-9', 'gl-1c-1'] }, c => ({
  problem: `A journal fails to post even though the primary ledger's period is open.`,
  flow: [['Common reasons', `Account disabled or invalid on the accounting date; the period isn't open for the ledger <b>or for its secondary ledger or reporting currency</b>; imported into a future-enterable period that AutoPost tries to post; unbalanced with suspense off; unbalanced by balancing segment with intercompany balancing off ${c('a')}.`],
    ['Where to see it', `The Requiring Attention tab in Journals and on the General Accounting Dashboard, and the Posting Execution report ${c('a')}.`]],
  resolution: `<ol><li>Open the same period in every secondary ledger and reporting currency before posting ${c('a')}.</li></ol>`,
  why: `This answers the question of whether both periods need to be open: for posting, they do.`,
}));

add(G("Can I edit a journal that's approved and not yet posted?"), { id: 'ins-gl-edit-approved', title: 'Editing an approved journal sends it back for approval', modules: ['gl'], level: 'basic', topics: ['gl-1b-8', 'gl-1b-11'] }, c => ({
  problem: `A typo is found in an approved but unposted journal.`,
  flow: [['Behaviour', `You can edit it, but clicking Edit warns that the journal returns to unapproved; the status becomes Required ${c('a')}.`]],
  resolution: `<ol><li>Edit, save and resubmit for approval ${c('a')}.</li></ol>`,
  why: `Approval can't be bypassed by editing afterwards.`,
}));

add(G('What happens if I change the currency on a journal entry?'), { id: 'ins-gl-change-currency', title: 'Changing a journal\'s currency: only before posting, and the rate date must stay in the period', modules: ['gl'], level: 'basic', topics: ['gl-1b-3'] }, c => ({
  problem: `A journal was entered in INR but should have been USD.`,
  flow: [['Rules', `Currency can be changed only on an unposted journal. Amounts are recalculated; the conversion date defaults to the accounting date and can be overridden only within the journal's period ${c('a')}.`],
    ['Rates', `With User type you enter the rate; with Spot or Corporate it comes from daily rates ${c('a')}.`]],
  resolution: `<ol><li>For a posted journal, reverse it and enter a new one.</li></ol>`,
  why: `It explains why you can't use a rate from outside the period.`,
}));

add(G('When do I run the Closing Journals process for each ledger?'), { id: 'ins-gl-closing-journals', title: 'Year-end closing journals: run them for the ledger set, then post them yourself', modules: ['gl'], level: 'intermediate', topics: ['gl-1c-9'] }, c => ({
  problem: `Year-end closing journals were generated, but the income statement accounts still show balances.`,
  flow: [['How it runs', `Run Closing Journals for a ledger set (ledger plus its reporting currencies) to get one batch per ledger, reporting currency and entered currency. Or run it separately for each ${c('a')}.`],
    ['The catch', `Generated closing journals must be posted separately ${c('a')}.`]],
  resolution: `<ol><li>Generate, review, then post.</li></ol>`,
  why: `Generating them isn't the same as closing: nothing changes until they're posted.`,
}));

add(G('When do I use historical rates?'), { id: 'ins-gl-historical-rates', title: 'Define historical rates before translation, or translate again', modules: ['gl'], level: 'advanced', topics: ['gl-1c-6'] }, c => ({
  problem: `Translated equity in the USD reporting view doesn't match the consolidation team's figures.`,
  flow: [['Use them for', `Equity and investment in subsidiary accounts, stabilising long-term accounts, remeasurement in highly inflationary currencies, weighted average rates, and showing amounts in the money of the time ${c('a')}.`],
    ['Timing', `Define them before running translation to avoid retranslating ${c('a')}.`]],
  resolution: `<ol><li>Load historical rates for equity accounts first, then run translation ${c('a')}.</li></ol>`,
  why: `Equity translated at period-end rates creates a false translation difference.`,
}));

add(E('What happens if I change the retained earnings account?'), { id: 'ins-gl-change-re', title: 'Changing the retained earnings account is a three-step job: clear, change, reinstate', modules: ['gl'], level: 'advanced', topics: ['gl-1c-9', 'gl-1a-5'] }, c => ({
  problem: `Two years after go-live, the client wants a different retained earnings account.`,
  flow: [['Oracle\'s steps', `<ol><li>Post journals that bring each year's ending income statement balances to zero, offset to a temporary account such as suspense.</li><li>Change the retained earnings account.</li><li>Reverse those journals to reinstate each year's profit and loss, which then closes to the new account the following year.</li></ol> ${c('a')}`],
    ['Reversal method', `Oracle recommends Change Sign ${c('a')}.`]],
  resolution: `<ol><li>Avoid it if you can; Oracle calls it a very significant change ${c('a')}.</li></ol>`,
  why: `Skipping the steps corrupts opening balances.`,
}));

add(E('How can I use future accounting segments?'), { id: 'ins-gl-future-segment', title: 'Reserve a spare chart of accounts segment at implementation', modules: ['gl'], level: 'advanced', topics: ['gl-1a-5', 'gl-2c-8'] }, c => ({
  problem: `Two years in, the business wants a new segment for a dimension nobody planned.`,
  flow: [['Approach', `Add extra segments in the original implementation. All segments must be enabled, so give the unused ones a single-value value set and make that value the default. It fills in automatically on every combination ${c('a')}.`]],
  resolution: `<ol><li>Plan one or two future segments in the chart of accounts design ${c('a')}.</li></ol>`,
  why: `⚠ Unverified — field knowledge: adding a segment to a chart of accounts in use is generally not possible without a new chart of accounts and ledger.`,
}));

add(E('Can I change the period format of an existing calendar?'), { id: 'ins-gl-calendar-format', title: 'Changing the period name format: possible only when adding a year', modules: ['gl'], level: 'basic', topics: ['gl-2d-1'] }, c => ({
  problem: `Period names are "Jan-26", and the business wants "JAN-FY27" from next year.`,
  flow: [['Rule', `You can change the format when adding a year, unless the calendar is enabled for budgetary control or the frequency is Other ${c('a')}.`]],
  resolution: `<ol><li>Manage Accounting Calendars → Edit → Format, then check the First Period preview ${c('a')}.</li></ol>`,
  why: `Plan format changes for the year-end calendar maintenance window.`,
}));

add(E("Why didn't the AutoPost process post journal batches as expected?"), { id: 'ins-gl-autopost', title: 'AutoPost skipped journals: check the criteria set, then imports, then period status', modules: ['gl'], level: 'basic', topics: ['gl-1b-9', 'gl-2f-3'] }, c => ({
  problem: `Subledger journals sat unposted overnight despite AutoPost being scheduled.`,
  flow: [['Check', `The posting criteria set matches the journals you want posted; imports completed; batches are error free; the period is open ${c('a')}.`]],
  resolution: `<ol><li>Review the criteria set's source, category and period settings first ${c('a')}.</li></ol>`,
  why: `Most AutoPost "failures" are criteria that don't match.`,
}));

add(G('What happens when I set the option to exclude a category from manual journal entry?'), { id: 'ins-gl-exclude-category', title: 'Stop people keying manual journals into subledger categories', modules: ['gl'], level: 'basic', topics: ['gl-2f-1', 'gl-1b-2'] }, c => ({
  problem: `Users post manual journals with category Payables, which confuses reconciliation.`,
  flow: [['The option', `An excluded category disappears from Create Journal and the journal spreadsheet. Imported journals from subledgers or third parties can still use it, and existing journals stay visible ${c('a')}.`]],
  resolution: `<ol><li>Exclude subledger categories from manual entry ${c('a')}.</li></ol>`,
  why: `It keeps subledger-to-GL reconciliation clean with one setting.`,
}));

add(A('How can I delete an asset?'), { id: 'ins-fa-delete', title: 'Deleting an asset: only before accounting, and only in the period it was added', modules: ['fa'], level: 'basic', topics: ['fa-1b-1'] }, c => ({
  problem: `An asset was added twice from mass additions.`,
  flow: [['Rule', `You can delete an asset before accounting entries are created and in the period it was added. Group assets can't be deleted, only disabled ${c('a')}.`]],
  resolution: `<ol><li>Delete it before running Create Accounting for Assets; afterwards, retire it instead.</li></ol>`,
  why: `Review mass additions before the period's accounting run.`,
}));

add(A('How can I roll back an impairment transaction?'), { id: 'ins-fa-impair-rollback', title: 'Impairments: roll back only in the period posted, and no backdating that year', modules: ['fa'], level: 'advanced', topics: ['fa-1k-1'] }, c => ({
  problem: `An impairment was posted on the wrong asset.`,
  flow: [['Rollback', `Only Posted impairments can be rolled back, and only in the period they were posted; the status becomes Deleted ${c('a')}.`],
    ['Delete', `Impairments in New, Previewed, Depreciation Failed or Posting Failed status can be deleted ${c('a')}.`],
    ['Backdating', `After an impairment in a fiscal year, you can't enter backdated transactions on that asset in the same year, only current-period ones ${c('a')}.`]],
  resolution: `<ol><li>Catch mistakes before period close.</li><li>Post any backdated adjustments before the impairment.</li></ol>`,
  why: `This is part of the answer on adjusting cost and impairing in the same period: order matters.`,
}));

add(A('How can I capitalize a CIP asset?'), { id: 'ins-fa-reverse-cap', title: 'Capitalized a CIP asset too early? Reverse Capitalize exists', modules: ['fa'], level: 'basic', topics: ['fa-1h-1', 'fa-1c-2'] }, c => ({
  problem: `A building was capitalized before construction finished.`,
  flow: [['Actions', `Capitalize CIP Assets has both Capitalize and <b>Reverse Capitalize</b>, and Reverse Capitalize works for several assets at once ${c('a')}.`]],
  resolution: `<ol><li>Capitalize CIP Assets → search the capitalized asset → Reverse Capitalize ${c('a')}.</li></ol>`,
  why: `There's no need to retire and re-add.`,
}));

add(A('How can I enable asset revaluation for an existing asset book?'), { id: 'ins-fa-enable-reval', title: 'Turning on revaluation later: book rules plus category accounts', modules: ['fa'], level: 'intermediate', topics: ['fa-1k-2', 'fa-2h-1'] }, c => ({
  problem: `IFRS revaluation is now required for an existing book.`,
  flow: [['Two places', `Revaluation rules on the book, and revaluation accounts in the Accounting Rules section of each category ${c('a')}.`]],
  resolution: `<ol><li>Update the book, then every category that will be revalued ${c('a')}.</li></ol>`,
  why: `Revaluation needs both pieces: the rules on the book and the accounts on each category ${c('a')}.`,
}));
})();
