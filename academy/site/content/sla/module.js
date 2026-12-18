// Accounting Rules and Mappings (SLA) topic map (approved 2026-12-17, see docs/FA_SLA_SCENARIOS_TOPIC_MAP.md). Topics: [id, title, level].
FFA.modules.push({
  id: 'sla', title: 'Accounting Rules and Mappings (SLA)', order: 7, release: '26D',
  summary: 'How a subledger transaction becomes a journal: events, sources, accounting methods, journal entry rule sets, account rules, mapping sets, description rules, supporting references, Transaction Account Builder, running and correcting accounting, manual entries, accrual reversals, multiperiod accounting and control accounts.',
  sections: [
    { id: '1A', title: 'How SLA works', path: 'process', topics: [
      ['sla-1a-1', 'From transaction to journal: event model, event classes, sources', 'basic'],
      ['sla-1a-2', 'One transaction, several ledgers: primary, secondary and reporting currency accounting in SLA', 'intermediate'],
    ] },
    { id: '1B', title: 'Accounting rules', path: 'config', topics: [
      ['sla-1b-1', 'Accounting methods and assigning them to ledgers', 'intermediate'],
      ['sla-1b-2', 'Journal entry rule sets and journal line rules: conditions, accounting class, merge', 'intermediate'],
      ['sla-1b-3', 'Account rules: account, segment and value-set rules; conditions; overriding one segment', 'advanced'],
      ['sla-1b-4', 'Mapping sets: mapping a source value to a segment; import mappings; use across applications', 'advanced'],
      ['sla-1b-5', 'Description rules, conditions and user-defined formulas', 'intermediate'],
      ['sla-1b-6', 'Supporting references and balances', 'advanced'],
      ['sla-1b-7', 'Accounting attribute assignments and accounting class usages', 'advanced'],
      ['sla-1b-8', 'Transaction Account Builder: deriving default accounts on transactions', 'advanced'],
      ['sla-1b-9', 'Chart of accounts mapping: segment rules vs account rules', 'intermediate'],
    ] },
    { id: '1C', title: 'Running and correcting accounting', path: 'process', topics: [
      ['sla-1c-1', 'Running accounting: Create Accounting, the execution report, the online engine', 'basic'],
      ['sla-1c-2', 'Accounting exceptions, diagnostics and transfer-to-GL problems', 'intermediate'],
      ['sla-1c-3', 'Manual subledger journals, adjustments and reversals', 'intermediate'],
      ['sla-1c-4', 'Accrual reversals and multiperiod accounting', 'advanced'],
      ['sla-1c-5', 'Third-party control accounts, SLA balances and reports', 'advanced'],
    ] },
    { id: '2A', title: 'Options, performance and security', path: 'config', topics: [
      ['sla-2a-1', 'SLA options, profile options, performance, security, migrating rules', 'advanced'],
    ] },
  ],
});
