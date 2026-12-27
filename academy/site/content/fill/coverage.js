// Points a quiz asks that the topic didn't teach yet. Appended to the topic's gotchas, cited to 26D; a new source
// is appended to the topic's sources so citation numbers stay in order. Checked by tools/quiz-coverage.cjs.
(function () {
const S = FFA.S;
const more = (id, src, fn) => {
  const t = FFA.topics[id]; if (!t) throw new Error('no topic ' + id);
  const c = k => {
    const s = src[k]; if (!s) throw new Error('cite ' + k + ' not in ' + id);
    let i = t.sources.findIndex(x => x.url === s.url);
    if (i < 0) { t.sources.push(s); i = t.sources.length - 1; }
    return `<a class="cite" href="${s.url}" target="_blank" rel="noopener" title="${s.label}">[${i + 1}]</a>`;
  };
  t.gotchas = (t.gotchas || '') + `<p><b>Also know:</b></p><ul>${fn(c).map(x => `<li>${x}</li>`).join('')}</ul>`;
};

more('gl-1b-1', { ed: S('faugl', "Can I edit a journal that's approved and not yet posted?") }, c => [
  `You can edit an approved journal that isn't posted yet. Editing returns it to an unapproved state (approval status Required), so you resubmit it for approval${c('ed')}.`,
]);
more('gl-1b-18', { rec: S('faugl', 'Types of Recurring Journals') }, c => [
  `Prepaid expense: INR 12,000 of insurance paid for 12 months is expensed 1,000 a month: Dr Insurance expense 1,000 / Cr Prepaid insurance 1,000. The amount never changes, so a standard recurring journal fits${c('rec')}.`,
  `Bank interest with no subledger transaction: Dr Bank / Cr Interest income, keyed as a manual journal if it doesn't come through Cash Management. These two entries are standard double entry, not taken from an Oracle page.`,
]);
more('gl-1c-9', { cj: S('faugl', 'Overview of Closing Journals') }, c => [
  `Why exclude closing journals from replication: with different currencies and conversion rates, replicated closing journals can be unbalanced. Run the closing processes directly in the secondary ledger or reporting currency so balances go to zero${c('cj')}.`,
]);
more('ap-2g-2', { ur: S('faipp', 'Usage Rules') }, c => [
  `If the usage rules of two payment process profiles both fit a document payable, Payments can't choose: a user must pick the profile. Rules that don't overlap, such as one profile per business unit, avoid this${c('ur')}.`,
]);
more('fa-2e-1', { tv: S('faias', 'Validate Capitalization Threshold Results') }, c => [
  `After Prepare Asset Transaction Data runs, the Evaluation checkbox on the source line shows whether the line was validated. You can still change the line, but threshold validation can't run on it again, so decide yourself whether its treatment must change${c('tv')}.`,
]);
})();
