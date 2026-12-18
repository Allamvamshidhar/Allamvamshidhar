// Section 2B (Locations): fa-2b-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  loc: I('Asset Locations'),
  cr: I('Create an Asset Location'),
  der: I('Derive the Assets Location from the Payables Invoice Ship-to Location'),
  map: I('Create a Location Mapping'),
  lff: I('Location Flexfield'),
};

FFA.topics['fa-2b-1'] = T(['loc', 'cr', 'der', 'map', 'lff'], c => ({
  learn: `<ul><li>Creating asset locations from the Location flexfield.</li><li>Mapping HR ship-to locations to asset locations.</li><li>Letting Payables invoices default the asset location.</li></ul>`,
  usecases: `<ul><li>Vision India creates locations for each office building.</li><li>Vision US wants laptops bought for its Austin site to arrive in Assets already located there.</li></ul>`,
  concept: `<p>Asset locations track where assets physically are, and let you report and transfer by location. One asset can be spread over several locations by its units, for example 50 computers on different floors${c('loc')}.</p>
    <p>A location is a combination of the Location flexfield segments (see 2A.1)${c('lff')}. A <b>location mapping</b> links an HR location (the invoice ship-to) or a customer site to an asset location. The Prepare Assets Transaction Data process then derives the asset location on lines from Payables${c('der')}${c('map')}.</p>`,
  process: `<ol><li>Setup and Maintenance > Financials > Fixed Assets > Manage Asset Locations > Add. Pick the segment values, optional dates, tick Enabled, then Save${c('cr')}.</li>
    <li>Map locations with either route${c('map')}:<ul><li>The Location Mapping sheet of Update Fixed Assets Configuration in Spreadsheet, then Upload Fixed Assets Configuration.</li><li>Export Manage Asset Locations to CSV, edit ORA_FA_ASSET_LOCATION_TO_HR_LOCATION_MAPPING.csv, and import it.</li></ul></li>
    <li>Check the mapping with View Mapped Location on Manage Asset Locations${c('der')}.</li>
    <li>Enter Payables asset invoices with a ship-to location and run Create Mass Additions. The asset location is derived automatically${c('der')}.</li></ol>`,
  accounting: `<p>Locations don't drive accounting${c('loc')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Location segments</td><td>Country, state, city, building and so on${c('cr')}</td></tr>
    <tr><td>Effective start / end date, Enabled</td><td>When the location can be used${c('cr')}</td></tr>
    <tr><td>Location mapping row</td><td>One asset location to one HR location code or one customer site; use two rows to map both${c('map')}</td></tr></table>`,
  flow: [['Create location', 'Manage Asset Locations'], ['Map', 'HR location or customer site'], ['AP invoice', 'Ship-to location'], ['Create Mass Additions', 'Location derived']],
  example: `<p>Vision US maps HR location "Austin Office" to the asset location US-TX-AUSTIN-HQ. A laptop invoice shipped to Austin becomes a mass addition with that asset location already filled in${c('der')}${c('map')}.</p>`,
  gotchas: `<ul><li>Both the HR location and the asset location must exist before mapping${c('der')}.</li>
    <li>Use standard names or abbreviations, because location names are used for grouping and reports${c('loc')}.</li></ul>`,
  reports: `<p>Property Tax Report lists assets by location (see 1N.1). Check mappings with View Mapped Location${c('der')}.</p>`,
  security: `<p>Setup task for implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Locations come from the Location flexfield.</li><li>Map HR ship-to locations to default asset locations.</li><li>One row per mapping type.</li></ul>`,
}));
})();
