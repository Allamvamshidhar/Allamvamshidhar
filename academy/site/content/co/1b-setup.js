// Advanced Collections section 1B (co-1b-1 … co-1b-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  pref: I('Define Collections Preferences'),
  gp: I("What's the difference between Global Preferences and Preferences?"),
  lvl: I("What's the difference between customer, account, and site at the Business Level?"),
  age: I('Aging Methods'),
  agec: I('Create an Aging Method'),
  agem: I('How can I modify a predefined aging method?'),
  colg: I('Guidelines for Setting Up a Collector'),
  colc: I('Create Collectors'),
  asg: I("What's the difference between an employee assignment and a group assignment?"),
  mcol: U('Manage Collectors'),
  sf: I('Scoring Formulas'),
  sfc: I('Create a Scoring Formula'),
  sfe: I('Edit a Scoring Formula'),
  dp: I('Scoring Formula Data Points'),
  pdp: I('Predefined Data Points for Collections'),
  sfs: I("What's a scoring formula status?"),
  seg: I("What's a scoring formula segment?"),
  ps: I('Processing Strategies'),
  cs: I('Collections Strategies'),
  csc: I('Create a Collections Strategy'),
  task: I('Create a Task'),
  ctask: U('Collections Task'),
  mset: U("What's a Collections method set?"),
  sasg: U('How can I assign a strategy to a customer?'),
  eng: U('How do scoring engines and strategies work together?'),
  sas: I('Scoring and Strategy Assignments by Segment'),
  dsa: I('Define Scoring Formula and Delinquent Strategy Assignments by Segment'),
  pre: I('Define Predelinquent Strategy Assignments by Segment'),
  ind: I('Enable Collections Strategy for Individual Transactions'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['co-1b-1'] = T(['pref', 'gp', 'lvl', 'age', 'agec', 'agem', 'colg', 'colc', 'asg', 'mcol'], c => ({
  learn: `<ul><li>Global preferences versus preferences.</li><li>Business level: customer, account or site.</li><li>Aging methods and their rules.</li><li>Collectors, groups and backups.</li></ul>`,
  usecases: `<ul><li>Vision US sets up Collections: email notices, account level, a 5-bucket aging, and regional collector groups.</li></ul>`,
  concept: `<p><b>Global preferences</b> shape the Collections work area (transaction display, date ranges); <b>preferences</b> can be set per business unit, such as the notification method${c('gp')}. A <b>collector</b> is a person or group assigned to customers to send correspondence, review history and collect${c('colg')}.</p>`,
  process: `<ol><li>Global preferences: default transaction type, show closed and current transactions, date range days before and after today, maximum reschedule days, days before an activity is generated after a dispute or adjustment, default aging method, dashboard delimiter, minimum search characters, return email for dunning${c('pref')}.</li>
    <li>Preferences (Common Set or business unit): business level, open credits aged or summarized, conversion rate type, notification method, default contact for unknown dunning recipients; correspondence notices for adjustments, disputes, payments and promises${c('pref')}.</li>
    <li>Aging method: copy a predefined one (Duplicate gives "Copy …") or create one on Manage Aging Methods with bucket lines${c('agem')}${c('agec')}.</li>
    <li>Collector: the person must exist as an employee in HR and as a resource in CRM; create the collector (type Employee) on the Collectors setup page with a collector set${c('colg')}${c('colc')}.</li>
    <li>Collector group: on Manage Resources, pick a primary collector and add members${c('colc')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Rule</th></tr>
    <tr><td>Business level: customer</td><td>All the customer's activity; a customer-level letter includes customer and account transactions${c('lvl')}</td></tr>
    <tr><td>Business level: account / site</td><td>One account with all its bill-to sites / one bill-to location${c('lvl')}</td></tr>
    <tr><td>Aging buckets</td><td>2 to 7 lines; From less than To; cover -9999 to 9999 with no gaps${c('agec')}</td></tr>
    <tr><td>Predefined aging methods</td><td>Can't be modified; duplicate and edit the copy${c('agem')}</td></tr>
    <tr><td>Grace days before a promise is broken; maximum days to make a promise</td><td>Global preferences${c('pref')}</td></tr>
    <tr><td>Enable bankruptcy</td><td>Record bankruptcy so dunning and collection actions stop${c('pref')}</td></tr></table>`,
  flow: [['Global preferences', 'Work area'], ['Preferences', 'Per BU'], ['Aging method', 'Buckets'], ['Collectors', 'HR + CRM'], ['Groups', 'Manage Resources']],
  example: `<p>Vision US (illustrative) copies 5 Bucket Aging, sets the business level to Account, sends notices by email, and creates one collector group per region with a primary collector.</p>`,
  gotchas: `<ul><li>A collector can belong to only one active collector group for a date range${c('colg')}.</li>
    <li>Group members see the same delinquent customers and strategy tasks; activities assigned to the primary collector aren't counted for the group${c('colg')}.</li>
    <li>A backup collector can access all the primary collector's customers while the backup is active${c('mcol')}.</li>
    <li>Managers can reassign all or selected customers from one collector to another on Manage Resources${c('mcol')}.</li></ul>`,
  reports: `<p>Aging methods group overdue debt by time for the aging view and are used when creating dunning plans${c('age')}; the Collections aging reports use the buckets you define (see ${L('co--co-1c-2', 'reports')}).</p>`,
  security: `<p>Collectors need employee and resource records first${c('colg')}.</p>`,
  takeaways: `<ul><li>Global = work area; preferences = per BU.</li><li>Aging buckets: 2–7 lines, no gaps.</li><li>Collector = employee + resource.</li></ul>`,
}));

FFA.topics['co-1b-2'] = T(['sf', 'sfc', 'sfe', 'dp', 'pdp', 'sfs', 'seg', 'ps', 'cs', 'csc', 'task', 'ctask', 'mset', 'sasg', 'eng'], c => ({
  learn: `<ul><li>What scoring formulas score.</li><li>Building a formula from weighted data points.</li><li>Strategies, tasks and how scores pick a strategy.</li></ul>`,
  usecases: `<ul><li>Vision US wants big, long-overdue accounts to get firmer treatment than small ones.</li></ul>`,
  concept: `<p>Scoring does two things: sets transaction status (current, delinquent, predelinquent) and rates each customer, account or site for collectability${c('sf')}. A <b>strategy</b> is an ordered series of manual, automatic or external tasks; the score decides which strategy applies${c('cs')}${c('eng')}.</p>`,
  process: `<ol><li>Create the formula (Manage Scoring Formulas): name, type, from and to score, enabled${c('sfc')}.</li>
    <li>Add data points with weights that sum to 1, and map each data point's value ranges to scores${c('sfc')}${c('sf')}.</li>
    <li>Choose the segment and test with a sample score on the review page${c('sfc')}.</li>
    <li>Apply it with <b>Collections Scoring as Job</b>; the score shows in the Customer Hierarchy pane${c('sfc')}.</li>
    <li>Set up strategies in order: create tasks, create strategies, assign the collections method, assign tasks to strategies${c('cs')}.</li>
    <li>Run Collections Scoring, Update Collections Summary Data, then Strategy Management to give each delinquent object a strategy${c('ps')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
    <tr><td>Weights</td><td>Must sum to 1${c('sf')}</td></tr>
    <tr><td>Data point ranges</td><td>Single numeric value; cover -999,999,999 to 999,999,999; contiguous, no overlap${c('dp')}</td></tr>
    <tr><td>Formula status</td><td>Only for Transaction formulas: Current, Delinquent or Predelinquent${c('sfs')}</td></tr>
    <tr><td>Segment</td><td>A database view of the objects scored, created by your DBA${c('seg')}</td></tr>
    <tr><td>Task types</td><td>Manual (collector), Automatic (email, fax, print), External (third parties)${c('task')}</td></tr>
    <tr><td>Collections method set</td><td>Defaults: collections method, default collector, default strategy, strategy grace period days, common set or business unit${c('mset')}</td></tr>
    <tr><td>Strategy template group</td><td>Group name, strategy level, strategies with Lowest Applicable Score, tasks in order${c('csc')}</td></tr></table>`,
  flow: [['Data points', 'Weighted'], ['Formula', 'Score 1–100'], ['Scoring job', 'Scores'], ['Strategy Management', 'Pick by score'], ['Tasks', 'Manual / auto / external']],
  example: `<p>Oracle's example formula weights delinquency count 0.25 and delinquent amount 0.75. With strategies scored 50 (soft) and 30 (hard), a score of 35 has no exact match, so the program looks down 34, 33… and assigns the hard strategy${c('sfc')}${c('ps')}.</p>`,
  gotchas: `<ul><li>Without an exact score match, the more aggressive strategy is assigned${c('ps')}.</li>
    <li>Predefined formulas give higher scores to more collectable customers; you can build the reverse${c('dp')}.</li>
    <li>Custom data points need SQL or PL/SQL skills, which is technical work outside this app${c('dp')}.</li>
    <li>Use strategies or dunning plans, not both${c('cs')}.</li>
    <li>Optional tasks close automatically at the end of their wait time; only manual tasks can be escalated${c('ctask')}.</li>
    <li>Cancelling an open automatic dunning task doesn't stop letters already scheduled${c('ctask')}.</li>
    <li>Change a customer's strategy manually on Profile › Strategy${c('sasg')}.</li></ul>`,
  reports: `<p>Task statuses after Strategy Management: To Be Created, Open, Skip, Time-out, In Error, Closed, Canceled, Complete${c('ctask')}.</p>`,
  security: `<p>Escalated tasks notify the manager${c('cs')}.</p>`,
  takeaways: `<ul><li>Score → strategy → tasks.</li><li>Weights sum to 1.</li><li>No exact score: the harder strategy.</li></ul>`,
}));

FFA.topics['co-1b-3'] = T(['sas', 'dsa', 'pre', 'ind'], c => ({
  learn: `<ul><li>Assigning formulas and strategy groups by segment.</li><li>Amount thresholds.</li><li>Predelinquent strategies and transaction-level strategies.</li></ul>`,
  usecases: `<ul><li>Vision US wants a different strategy for small overdue balances in one business unit.</li></ul>`,
  concept: `<p>The Scoring and Strategy Assignments by Segment feature lets you assign different scoring formulas and delinquent strategy groups by segments such as business unit, profile class and amount due, plus predelinquent strategy groups${c('sas')}.</p>`,
  process: `<ol><li>In Manage Collections Scoring and Strategy Assignments, define segments by business level, business unit and profile class${c('dsa')}.</li>
    <li>Optionally set an Amount Overdue Lower Threshold with a Below Threshold Strategy Group, and an Amount Overdue Upper Threshold with an Above Threshold Strategy Group${c('dsa')}.</li>
    <li>Run Collections Delinquency Management to set delinquency and predelinquency statuses${c('pre')}.</li>
    <li>Run Collections Scoring and Strategy Assignments to assign formulas, score and assign strategies by segment${c('pre')}.</li>
    <li>Run Update Collections Summary Data to refresh the landing page${c('pre')}.</li></ol>`,
  config: `<table><tr><th>Threshold</th><th>Strategy group used</th></tr>
    <tr><td>Amount overdue below the lower threshold</td><td>Below Threshold Strategy Group${c('dsa')}</td></tr>
    <tr><td>Amount overdue above the upper threshold</td><td>Above Threshold Strategy Group${c('dsa')}</td></tr>
    <tr><td>Between, or no thresholds</td><td>The segment's delinquent strategy group${c('dsa')}</td></tr></table>`,
  flow: [['Segments', 'BU, profile class'], ['Thresholds', 'Lower / upper'], ['Delinquency Management', 'Status'], ['Scoring and Strategy Assignments', 'Assign'], ['Summary data', 'Refresh']],
  example: `<p>Vision US (illustrative) sets a lower threshold of 500 USD: customers owing less get a light-touch strategy group; everyone else gets the standard delinquent group.</p>`,
  gotchas: `<ul><li>One customer can be delinquent and predelinquent at the same time, so both strategies can run; the Strategies tab shows both${c('pre')}.</li>
    <li>Transaction-level strategies need the Collections Strategies for Individual Transactions opt-in, after its two prerequisite features${c('ind')}.</li>
    <li>The Latest Credit Score on the Collections Customer Profile comes from the most recent approved credit case folder${c('sas')}.</li></ul>`,
  reports: `<p>Strategies tab on the Customer page${c('sas')}.</p>`,
  security: `<p>Opt-in features are enabled from Offerings › Financials › Opt In Features${c('ind')}.</p>`,
  takeaways: `<ul><li>Segments pick formula and strategy group.</li><li>Thresholds override by amount.</li></ul>`,
}));
})();
