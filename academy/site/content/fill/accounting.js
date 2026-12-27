// Accounting sections for Tax and Budgetary Control topics that create journals but had no accounting section.
// Collections topics other than co-1a-2 (already covered) create no journals: promises, dunning, scoring and metrics only.
(function () {
const S = FFA.S;
const add = (id, src, fn) => {
  const t = FFA.topics[id]; if (!t) throw new Error('no topic ' + id);
  const c = k => {
    const s = src[k]; if (!s) throw new Error('cite ' + k + ' not in ' + id);
    let i = t.sources.findIndex(x => x.url === s.url);
    if (i < 0) { t.sources.push(s); i = t.sources.length - 1; }
    return `<a class="cite" href="${s.url}" target="_blank" rel="noopener" title="${s.label}">[${i + 1}]</a>`;
  };
  for (const [f, v] of Object.entries(fn(c))) { if (t[f]) throw new Error(id + ' already has ' + f); t[f] = v; }
};
const L = (href, text) => `<a href="#t--${href}">${text}</a>`;

add('tx-1e-3', { wht: S('faipp', 'Define Payables Setup for Withholding Tax'), point: S('faipp', 'Tax Invoice Creation Point Options') }, c => ({
  accounting: `<p>Oracle's example: a USD 100 invoice with USD 20 withholding gets a withholding tax line of −20. The withheld amount is −20 and the installment's unpaid amount drops to 80, so the supplier is paid 80${c('wht')}.</p>
    <p>Vision India, illustrative 10% withholding code, ₹1,00,000 service invoice:</p>
    <table><tr><th>Step</th><th>Account</th><th>Debit (INR)</th><th>Credit (INR)</th></tr>
    <tr><td rowspan="3">Invoice validated</td><td>Service expense</td><td>1,00,000</td><td></td></tr>
    <tr><td>Withholding tax payable</td><td></td><td>10,000</td></tr>
    <tr><td>Liability (supplier)</td><td></td><td>90,000</td></tr>
    <tr><td>Supplier paid</td><td>Liability (supplier) / Cash</td><td>90,000</td><td>90,000</td></tr>
    <tr><td>Tax authority invoice paid</td><td>Withholding tax payable / Cash</td><td>10,000</td><td>10,000</td></tr></table>
    <p>With Tax Invoice Creation Point set to Invoice, the withholding tax invoice to the tax authority is created automatically when the supplier invoice is validated. With Blank, you run the withholding reports and create those invoices yourself${c('point')}.</p>
    <p>⚠ Unverified — field knowledge: the line-by-line entry above (the −20 line credited to the withholding tax code's account, the net amount to the supplier liability) is how practitioners describe it; 26D states the line and amounts, not the journal.</p>`,
}));

add('bc-1d-3', { po: S('faups', 'Purchase Order Carry Forward'), enc: S('faups', 'Encumbrance Accounting') }, c => ({
  accounting: `<p>Carry Forward Purchase Order Budgetary Control Balances moves open purchase order obligations to the new budget year; the prior year's obligation balance is zeroed out unless the Default Date Rule is set to system date${c('po')}.</p>
    <p>With encumbrance accounting on, also run Create Accounting after the carry forward. It creates the encumbrance journals in GL that move the purchase order balances to the new period${c('enc')}. ⚠ Unverified — field knowledge: without encumbrance accounting, the carry forward changes Budgetary Control balances only and nothing posts to GL.</p>
    <p>Account all invoices before you start: an invoice matched to a purchase order that was final closed and reopened before accounting fails when Payables creates its accounting${c('po')}.</p>`,
}));

add('bc-1a-1', { enc: S('faups', 'Encumbrance Accounting') }, c => ({
  accounting: `<p>⚠ Unverified — field knowledge: Budgetary Control on its own checks and reserves funds against control budgets without posting journals. Encumbrance accounting adds encumbrance journals in GL, for example when Create Accounting runs after a purchase order carry forward${c('enc')}. The full encumbrance cycle, from purchase order to payment, is in ${L('bc--bc-1d-1', 'BC 1D.1')}.</p>`,
}));
})();
