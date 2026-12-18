// Section 2A (Rapid implementation and flexfields): fa-2a-1, fa-2a-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  rapid: I('Overview of Assets Rapid Implementation'),
  impl: I('Implement Assets'),
  cat: I('Asset Category Key Flexfield'),
  key: I('Asset Key Flexfield'),
  loc: I('Location Flexfield'),
  dff: I('Assets Descriptive Flexfields'),
  asg: I('Configurable Attributes for Asset Assignment Information'),
  asgs: I('Set Up Descriptive Flexfields for Asset Assignments'),
  catd: I('Asset Category Descriptive Flexfield'),
};

FFA.topics['fa-2a-1'] = T(['rapid', 'impl', 'cat', 'key', 'loc'], c => ({
  learn: `<ul><li>Setting up Assets quickly with the rapid implementation workbook.</li><li>The three key flexfields Assets needs: category, asset key and location.</li><li>Why they must be designed before the first asset.</li></ul>`,
  usecases: `<ul><li>Vision Group sets up Assets for its three companies in one workbook.</li><li>Vision India designs a category such as BUILDING.OFFICE and a location of country, state, city and site.</li></ul>`,
  concept: `<p>The <b>rapid implementation</b> workbook creates these objects${c('rapid')}:</p>
    <ul><li>Key flexfield structures</li><li>Categories</li><li>Locations</li><li>System controls</li><li>Depreciation calendars</li><li>Prorate conventions</li><li>Asset books</li></ul>
    <p>Anything it can't do uses the standard Define Fixed Assets Configuration tasks${c('rapid')}.</p>
    <ul><li><b>[[Asset category|Asset Category]] key flexfield:</b> groups assets by financial information. It has up to seven segments and needs at least one subcategory segment. Each combination needs depreciation rules, so fewer segments means less upkeep${c('cat')}.</li>
    <li><b>Asset Key flexfield:</b> groups assets by non-financial information so you can find them without an asset number. At least one segment, without validation, is required even if unused, because system controls need it${c('key')}.</li>
    <li><b>Location flexfield:</b> physical location. It needs a state segment plus up to six others, for example country, city, building and room${c('loc')}.</li></ul>`,
  process: `<ol><li>Run Create Fixed Assets Configuration in Spreadsheet for the first setup only${c('rapid')}.</li>
    <li>Fill in the flexfield structures, categories, locations, system controls, calendar, prorate convention and books${c('impl')}.</li>
    <li>Run Upload Fixed Assets Configuration in Spreadsheet, which calls the Upload Fixed Assets Configuration process. Check that it completes${c('rapid')}${c('impl')}.</li>
    <li>For later changes, use Update Fixed Assets Configuration in Spreadsheet${c('rapid')}.</li></ol>`,
  accounting: `<p>None directly. Category combinations carry the default accounts and depreciation rules used later (see 2G.1)${c('cat')}.</p>`,
  config: `<table><tr><th>Flexfield</th><th>Rules</th></tr>
    <tr><td>Asset Category</td><td>Up to 7 segments; at least one subcategory${c('cat')}</td></tr>
    <tr><td>Asset Key</td><td>At least one segment without validation, required by system controls${c('key')}</td></tr>
    <tr><td>Location</td><td>State segment plus up to 6 more${c('loc')}</td></tr></table>`,
  flow: [['Design flexfields', 'Category, key, location'], ['Create workbook', 'Initial setup'], ['Upload', 'Upload Fixed Assets Configuration'], ['Update workbook', 'Later changes']],
  example: `<p>Vision India uses a two-segment category (major.minor, such as BUILDING.OFFICE), a one-segment asset key for project codes, and a location of country, state, city and building. All of these are loaded with the rapid implementation workbook${c('cat')}${c('key')}${c('loc')}${c('rapid')}.</p>`,
  gotchas: `<ul><li>A flexfield can't be changed once assets use it${c('cat')}${c('key')}${c('loc')}.</li>
    <li>The Create workbook only makes a monthly calendar. Use the Update workbook for other calendars${c('rapid')}.</li>
    <li>Forms and reports show a limited number of characters, so keep segments few and short${c('cat')}${c('loc')}.</li></ul>`,
  reports: `<p>Check the Upload Fixed Assets Configuration process in Scheduled Processes${c('rapid')}.</p>`,
  security: `<p>The setup tasks are done by the Application Implementation Manager${c('impl')}.</p>`,
  takeaways: `<ul><li>Category = financial grouping; asset key = non-financial; location = where.</li><li>Asset Key needs one segment even if unused.</li><li>Plan flexfields first: they freeze once used.</li></ul>`,
}));

FFA.topics['fa-2a-2'] = T(['dff', 'catd', 'asg', 'asgs'], c => ({
  learn: `<ul><li>Capturing extra asset data with descriptive flexfields.</li><li>Category-dependent fields, such as licence numbers for cars.</li><li>Assignment-level attributes.</li></ul>`,
  usecases: `<ul><li>Vision US records the licence plate for cars and the square footage for buildings.</li><li>Vision India tags each laptop assignment with a project code instead of creating separate assets.</li></ul>`,
  concept: `<p>Assets has descriptive flexfields on most pages, such as Asset Category, Assets Invoices, Book Controls, Categories, Locations, Retirements and Transactions. They capture data the standard fields don't${c('dff')}.</p>
    <ul><li><b>Asset Category DFF:</b> use the category code as the reference field. Each context value must match the concatenated category exactly, for example BUILDING.OFFICE, including separator, spelling and case. Define structures only for categories that need extra data${c('catd')}.</li>
    <li><b>Assignment attributes</b> (flexfield FA_DISTRIBUTION_HISTORY) store data per distribution. This avoids creating multiple assets just to hold different values${c('asg')}${c('asgs')}.</li></ul>`,
  process: `<ol><li>Opt in to Configurable Attributes to Enrich Fixed Assets Assignments Information (Setup and Maintenance > Financials > Change Feature Opt In > Fixed Assets)${c('asg')}${c('asgs')}.</li>
    <li>Manage Descriptive Flexfields: search FA_DISTRIBUTION_HISTORY, edit it, create the segments and save${c('asgs')}.</li>
    <li>Click Deploy Flexfield${c('asgs')}.</li>
    <li>Enter values on Add Asset, Edit Source Line, Transfer Asset, Adjust Units or Update Assignment Descriptive Details, or in the matching spreadsheets and FBDI templates${c('asg')}.</li></ol>`,
  accounting: `<p>Descriptive flexfields don't change accounting${c('dff')}.</p>`,
  config: `<table><tr><th>Item</th><th>Detail</th></tr>
    <tr><td>Asset Category DFF context</td><td>Exactly the concatenated category value${c('catd')}</td></tr>
    <tr><td>FA_DISTRIBUTION_HISTORY</td><td>Assignment-level flexfield; deploy after adding segments${c('asgs')}</td></tr>
    <tr><td>Mass update</td><td>Update Descriptive Details page, the Post Mass Update Descriptive Details template, or mass transfer type Update Assignment Descriptive Details${c('asg')}</td></tr></table>`,
  flow: [['Opt in', 'Assignment attributes'], ['Define segments', 'FA_DISTRIBUTION_HISTORY'], ['Deploy', 'Deploy Flexfield'], ['Enter values', 'Pages, ADFdi, FBDI']],
  example: `<p>Vision US adds a category DFF context VEHICLE.CAR with a Licence Number segment. Only car assets show the field${c('catd')}${c('dff')}.</p>`,
  gotchas: `<ul><li>Don't enable Default status to Post for Payables invoice lines if required DFF segments must be entered before an asset is added${c('dff')}.</li>
    <li>On a transfer, assignment DFF values are updated only for the new distribution line${c('asg')}.</li>
    <li>DFF structures can't be changed once assets use them${c('catd')}.</li></ul>`,
  reports: `<p>DFF values are available for reporting and analysis${c('dff')}${c('asg')}.</p>`,
  security: `<p>Done in Setup and Maintenance by implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Category DFF context must match the category exactly.</li><li>FA_DISTRIBUTION_HISTORY holds assignment attributes.</li><li>Deploy after every change.</li></ul>`,
}));
})();
