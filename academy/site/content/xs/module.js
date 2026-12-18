// Cross-module Scenarios topic map (approved 2026-12-17, see docs/FA_SLA_SCENARIOS_TOPIC_MAP.md). Topics: [id, title, level].
FFA.modules.push({
  id: 'xs', title: 'Cross-module Scenarios', order: 8, release: '26D',
  summary: 'Step-by-step walk-throughs of real situations that cross modules: which module does each step, the accounting at each step, the order that matters and what blocks you. Each links to the module topics instead of repeating them.',
  sections: [
    { id: '1', title: 'Payables scenarios', path: 'process', topics: [
      ['xs-1-1', 'Cancel an invoice that is already paid and reconciled', 'advanced'],
      ['xs-1-2', 'Void a payment when its original period is closed', 'intermediate'],
      ['xs-1-3', 'A partially paid invoice that must go: credit memo instead of cancel', 'intermediate'],
      ['xs-1-4', 'Duplicate invoice paid twice: credit memo and supplier refund', 'advanced'],
      ['xs-1-5', 'Prepayment, then the invoice, then a return', 'intermediate'],
    ] },
    { id: '2', title: 'Receivables and cash scenarios', path: 'process', topics: [
      ['xs-2-1', 'Customer check bounced after reconciliation', 'advanced'],
      ['xs-2-2', 'Customer overpaid: on-account, refund, reconcile', 'advanced'],
      ['xs-2-3', 'Netting a party that is both customer and supplier', 'advanced'],
      ['xs-2-4', 'Foreign currency invoice paid later: realized gain or loss and revaluation', 'intermediate'],
    ] },
    { id: '3', title: 'Assets scenarios', path: 'process', topics: [
      ['xs-3-1', 'From Payables invoice to a depreciating asset', 'intermediate'],
      ['xs-3-2', 'Invoice cancelled or corrected after the asset was created', 'advanced'],
      ['xs-3-3', 'Wrong category or cost found after depreciation ran', 'advanced'],
    ] },
    { id: '4', title: 'Ledger and close scenarios', path: 'process', topics: [
      ['xs-4-1', 'Intercompany charge between Vision India and Vision US', 'advanced'],
      ['xs-4-2', 'Wrong account on a posted subledger journal', 'advanced'],
      ['xs-4-3', 'Month-end close order across modules', 'intermediate'],
    ] },
  ],
});
