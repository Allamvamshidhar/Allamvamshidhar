// Fusion Basics: starter module, taken before GL. Topics: [id, title, level]; a topic shows as "planned" until its content file exists.
FFA.modules.push({
  id: 'basics', title: 'Fusion Basics', order: 1, release: '26D',
  summary: 'Find your way around Oracle Fusion before you touch the ledger: pages, work areas, Setup and Maintenance, scheduled processes and spreadsheets.',
  sections: [
    { id: '0', title: 'Getting around Fusion', path: 'process', topics: [
      ['fb-0-1', 'What an ERP and a quarterly update (26A–26D) are', 'basic'],
      ['fb-0-2', 'Home page, Navigator, springboard; Redwood vs classic pages', 'basic'],
      ['fb-0-3', 'Work areas: General Accounting Dashboard, Journals, Period Close, Financial Reporting Center', 'basic'],
      ['fb-0-4', 'Setup and Maintenance: offerings, functional areas, tasks, scope', 'basic'],
      ['fb-0-5', 'Scheduled processes: submit, statuses, process sets, reading the log and output', 'basic'],
      ['fb-0-6', 'ADFdi spreadsheets: install, sign in, upload, the Status column', 'basic'],
      ['fb-0-7', 'FBDI: template → ZIP → Load Interface File for Import → import process', 'basic'],
      ['fb-0-8', 'Reports in one page: OTBI, BI Publisher, Financial Reporting, Smart View', 'basic'],
    ] },
  ],
});
