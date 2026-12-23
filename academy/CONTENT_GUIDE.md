# Content guide

How to write content for Fusion Financials Academy so every module looks and behaves the same. Read this before adding a topic or a module.

## 1. How the site is built

Plain static files, no build step and no dependencies: `site/index.html` (layout and CSS), `site/app.js` (router, pages, quiz, search, progress) and content files under `site/content/`. Open it with any static file server, or publish the `site/` folder as is.

Every content file pushes into one registry, `window.FFA`:

| File | Registers | Shape |
|---|---|---|
| `content/manifest.js` | the list of content files to load, in order | `window.FFA_MANIFEST = [...]` |
| `content/glossary.js` | glossary terms (shared by all modules) | `FFA.glossary.push({ term, def, source })` |
| `content/<module>/module.js` | the module and its full topic map | `FFA.modules.push({...})` |
| `content/<module>/<section>-<name>.js` | topics of one section | `FFA.topics['<topic id>'] = {...}` |
| `content/<module>/quiz-<section id>.js` | that section's quiz | `FFA.quizzes['<module>/<section id>'] = [Question]` |
| `content/<module>/qa.js` | module Q&A bank (also used for flashcards), written separately from the section quizzes; don't repeat a quiz question | `FFA.qa['<module>'] = [Question]` |
| `content/<module>/errors.js` | Errors and solutions library | `FFA.errors['<module>'] = [ErrorEntry]` |

**Adding a module** = create `content/<module>/`, write the files above, and add them to `manifest.js`. No change to `app.js` or `index.html`.

**After any content change**, run `node academy/tools/bundle.cjs`. The site loads two generated files, not the manifest: `content/bundle.js` (everything except the Q&A banks, with `doclinks.js` cut down to the cited titles) and `content/qa-bundle.js` (the Q&A banks, loaded when a Q&A, flashcard, search or revise page opens). The same command also writes `sw.js` (the service worker that caches the installable app for offline use) and `dist/FusionAcademy.html` (the whole site in one file, for opening offline from disk). `check-content.cjs` fails if any of them is stale.

## 2. Schemas

### Module (`module.js`)
```js
FFA.modules.push({
  id: 'ap', title: 'Payables', order: 3, release: '26D',
  summary: 'One sentence shown on the dashboard.',
  sections: [
    { id: '1B', title: 'Invoices', path: 'process', topics: [
      ['ap-1b-1', 'Invoice types', 'basic'],          // [id, title, level]
    ] },
  ],
});
```
- `path` is one of `process` (1. How to use), `config` (2. Configuration), `whatsnew` (3. What's New). Q&A (4) is generated from `qa.js` and `errors.js`.
- `level` is `basic`, `intermediate` or `advanced`.
- List **every** planned topic. A topic shows greyed out as "planned" until its content exists.
- Topic ids: `<module>-<section>-<n>`, lowercase. Section ids: `1A`…, `2A`…, `3`. Never reuse or rename an id once published: progress is stored by id.

### Topic
All blocks are optional HTML strings; include only those that apply. They render in this order:

| Key | Block | Notes |
|---|---|---|
| `release` | "Docs: 26D" chip | the Oracle release the topic was checked against |
| `learn` | What you'll learn | always include |
| `concept` | Concept | start with the plain accounting/business idea in 1–2 lines, then how Fusion does it |
| `process` | Process (How to use) | navigation path, numbered steps, field-by-field "screenshots as text", expected result |
| `accounting` | Accounting impact | Dr/Cr table with `class="num"` on amount cells |
| `config` | Configuration | setup task name as in Setup and Maintenance, prerequisites, and a table: **Field · What it does · Default · Allowed values · Downstream impact · Changeable after use?** |
| `flow` | Process flow | array of `[title, detail]` steps, rendered as boxes and arrows; or an HTML string |
| `example` | Real-life example | sample group and realistic numbers (section 4) |
| `usecases` | Use cases | when to use, when not, which option for which situation; a table works best |
| `gotchas` | Gotchas | easy-to-miss rules, highlighted |
| `errors` | Common errors and fixes | optional extra text; entries from `errors.js` whose `topics` include this id are listed automatically |
| `reports` | Reports and spreadsheets | reports, ADFdi/FBDI templates, scheduled processes |
| `security` | Security | job roles and privileges |
| `whatsnew` | What's New | release tag (26A–26D, 27A Upcoming) and opt-in status |
| `takeaways` | Key takeaways | always include |
| `sources` | Sources | array of `{ label, url }` |

Topic files define their sources once in an object `S` and cite with `c('key')`. Citation numbers come from the key order, which is also the Sources list order, so they can't drift. See `content/gl/1b-journals.js`.

### Question (quizzes and Q&A bank)
```js
{ id: 'q-1b-001', type: 'mcq' | 'scenario', level: 'basic', topic: 'gl-1b-1',
  scenario: 'Only for type scenario: the situation.',
  q: 'The question.', options: ['A', 'B', 'C', 'D'], answer: 1,   // index into options
  explain: 'Why, in one or two sentences.', source: { label, url },
  tags: ['support', 'interview', 'easy-to-miss'] }               // Q&A bank only
```
Ids must be unique across the whole course: quizzes `q-<section>-NNN`, Q&A `qa-<module>-NNN`. Wrong answers are stored by id for "Revise weak areas".

Targets per module: about 8–12 questions per section quiz, 150+ in the Q&A bank, weighted to easy-to-miss rules and real support scenarios ("why can't I post…").

### Error entry
```js
{ id: 'post-period-not-open', title: 'Symptom in plain words', message: 'Exact error text, if there is one',
  cause: 'Why it happens', fix: ['Step 1', 'Step 2'], prevention: 'How to avoid it',
  topics: ['gl-1b-9'], sources: [{ label, url }], tag: 'field' | 'community' }
```
Omit `tag` when an Oracle doc confirms the fix. `field` shows "⚠ Unverified — field knowledge"; `community` shows "⚠ Community-sourced". Target: 40+ per module.

### Glossary term
`{ term, def, source }`. Link from any block with `[[Term]]` or `[[Term|text shown]]` (case and punctuation are ignored). Add the term the first time any topic uses it; a link to a missing term shows "Glossary entry coming soon".

## 3. Accuracy rules (non-negotiable)

1. Every fact, rule and option explanation carries a citation to Oracle Help Center: book, release, section URL. Use the newest release that loads and record it in `release`.
2. Read the PDF text in `sources/txt/` (run `sources/fetch.sh`), not memory. Find the HTML deep link in `sources/<book>.links.tsv`.
3. If something can't be confirmed in Oracle docs, include it only if it's a widely known practitioner point, and mark it `⚠ Unverified — field knowledge` (in HTML: `<div class="note unv"><b>⚠ Unverified — field knowledge</b>…</div>`). Never invent field names, navigation paths, profile options or process names.
4. Paraphrase in your own words, short and direct. Link to Oracle for full text; don't paste long passages.
5. Log every unverified item and every ambiguous doc passage in `VERIFICATION.md`.
6. Customer Connect blocks automated access, so errors are built from Oracle docs (FAQs, error code lists, "why didn't…" sections). A post the user saves into the repo may be used and tagged `community`. Never copy posts word for word or include user names, company names or data from posts.

## 4. Teaching style

- Assume basic accounting knowledge and no Oracle experience. Before any Oracle concept, explain the accounting or business idea in one or two lines.
- Build up Basic → Intermediate → Advanced. Never use a term before it's explained; link every Oracle term to the glossary on first use in each topic.
- Friendly, plain language, short paragraphs, analogies where helpful (`<div class="note tip"><b>Analogy</b>…</div>`).
- Every topic opens with **What you'll learn** and ends with **Key takeaways**.
- Every complex concept gets a **real-life example** with the sample group and realistic numbers.
- Every feature gets **use cases**: when a business would use it, when not, and which option fits which situation.
- Note boxes: `note tip` (analogy or tip), `note warn` (caution), `note unv` (unverified).

### Sample group (use in every module so examples connect)

| Company | Country | Balancing segment (Company) | Ledger currency | Calendar |
|---|---|---|---|---|
| **Vision India Pvt Ltd** (parent) | India | 101 | INR | April–March, monthly |
| **Vision US Inc** (subsidiary) | United States | 201 | USD | January–December, monthly |
| **Vision Gulf FZE** (subsidiary) | UAE | 301 | AED | January–December, monthly |

Chart of accounts used in examples: **Company – Cost centre – Account – Intercompany – Future**, for example `101-1100-62100-000-0000`.

| Account | Meaning | | Cost centre | Meaning |
|---|---|---|---|---|
| 11100 | Bank | | 0000 | Balance sheet / none |
| 12100 | Trade receivables | | 1100 | Administration |
| 21100 | Trade payables | | 1200 | Sales |
| 24100 | Accrued liabilities | | 1300 | Finance |
| 31100 | Retained earnings | | | |
| 41100 | Sales revenue | | | |
| 62100 | Rent expense | | | |
| 62200 | Utilities expense | | | |

Add new accounts to this table when a module needs them, and keep amounts realistic for each country (₹ with Indian digit grouping, $ and AED with Western grouping).

## 5. Checks before you commit

- Open the site and click through every new page (or run a headless check); the browser console must show no errors.
- Every `[[Term]]` resolves (no "coming soon" tooltips).
- Every topic id in `errors.js` and in quizzes exists in `module.js`.
- Spot-check facts against their cited source and log the result in `VERIFICATION.md`.

## Oracle guides (offline reader)
- `site/content/guides.js` lists the cited guides (Oracle's PDF link) and the PDF page of every cited title. Rebuild it after adding citations: `bash sources/fetch.sh && node tools/pagemap.cjs`, then `node tools/bundle.cjs`. It holds page numbers only, no Oracle text.
- Learners download the PDFs from Oracle and add them on the "Oracle guides" page; they're stored in the browser (IndexedDB) on that device and never uploaded. The site never hosts the PDFs.
- The reader is pdf.js (`site/vendor/pdfjs`, Apache 2.0). It checks the heading is on the mapped page and searches the guide if a newer PDF moved it.
- Line highlight: the card bolds the sentence a [n] marker ends (or an answer's explanation); the reader highlights the PDF lines in that section that match it by shared key words. Thresholds (3+ key words, score ≥ 0.45, ≥ 55% of words matched) came from two 40-citation samples: 38 highlights, none on a wrong line; weaker matches highlight only the heading.

## Daily insights
- Files: `site/content/insights/batch-NN.js`, listed last in the manifest. Each insight: `id`, `title`, `modules`, `level`, `topics` (shown as "Details people miss" on those topics), and the parts `problem`, `flow` ([title, detail] steps), `config`, `resolution`, `why`, built with `FFA.topic` so citations work like topics. Optional `tag: 'field'` for unverified points.
- Day n (from 24 Dec 2026, local date) shows insight n; **only append** new insights so earlier days keep theirs.
- `bundle.cjs` writes `site/insights.json` (plain text) for the daily Claude push; the app writes the title list to the `ffa-notify` cache for the Android notification in `sw.js`. `tests/sw.test.cjs` checks the worker's daily pick.

## Flow lab
- Files: `site/content/flows/<module>.js`. A flow has `id`, `module`, `title`, `intro`, `topics`, `start` and `steps`; each step has `title`, `did`, `entries` ([account, debit, credit]), `note`, and either `choices` ([label, step]) or `end: true`. Built with `FFA.topic` so citations work.
- check-content fails on a missing or unreachable step, a step whose debits and credits differ, or a missing source. The route `#flow--<id>--<step.step…>` keeps the chosen path in the address, so Back and links work.
- A step whose event Oracle documents but whose journal it doesn't print gets `tag: 'derived'`; the page shows "⚠ Unverified — field knowledge" on it. A step may have `end: true` and still offer optional `choices`; a step with no entry uses `entries: []`.

## Accounting impact added later
- `site/content/accounting/*.js` adds "Accounting impact" to topics written before full coverage. `FFA.acc(id, SRC, fn)` appends any new source to the topic's own list and numbers citations after the existing ones; it throws if the topic already has an accounting block. `FFA.je(rows)` renders the Event | Entry table.
- Topics with no posting of their own (setup, security, reports, roles, release notes, Collections, Budgetary Control funds checks) are deliberately left without one.

## Ask
- `site/content/ask.js` splits topics, insights, errors, Q&A, glossary and flow steps into passages and ranks them with BM25 (`FFA.askIndex`, `FFA.askRank`). The `#ask` page lists the top 8 with their sources and works offline.
- In the Claude copy only (`claude.use('sample')`), a button asks Claude to write the answer from those 8 passages, plus their neighbouring sentences, citing them as [P1]…[P8]. The prompt forbids adding field names, paths, profile options or process names.
- `tests/ask.test.cjs` checks known questions rank the right page in the top 3; add a case when a new page should answer a common question.
