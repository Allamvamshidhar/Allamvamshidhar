// Screen helpers. FFA.shot: an embedded, redacted screenshot (see tools/imgjs.cjs). FFA.screen: a drawn page built only from field
// names quoted in the cited 26D page; the layout is illustrative, not Oracle's.
(function () {
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
FFA.shot = (name, alt, caption, note = 'Screenshot from a training instance; names are sample data, account numbers hidden.') => {
  if (!(FFA.img || {})[name]) throw new Error('no image ' + name);
  return `<figure style="margin:14px 0"><img src="${FFA.img[name]}" alt="${esc(alt)}" loading="lazy" style="max-width:100%;border:1px solid #c9ced6;border-radius:6px;background:#fff"><figcaption style="font-size:.9em;opacity:.8">${caption} ${note}</figcaption></figure>`;
};
// sections: [[heading, [[field, value or choices, note?], ...]], ...]
FFA.screen = (title, sections, caption) => `<figure style="margin:14px 0" role="group" aria-label="${esc(title)} page, drawn">
  <div style="border:1px solid #c9ced6;border-radius:6px;overflow:hidden;background:#fff;color:#1d2733">
  <div style="background:#24323f;color:#fff;font-weight:700;padding:10px 14px">${esc(title)}</div>
  ${sections.map(([h, fields]) => `<div style="padding:8px 14px 12px">${h ? `<div style="font-weight:600;border-bottom:1px solid #e3e6ea;margin:4px 0 8px;padding-bottom:4px">${esc(h)}</div>` : ''}
    <div style="display:grid;grid-template-columns:minmax(140px,max-content) 1fr;gap:6px 12px;align-items:start">${fields.map(([f, v, n]) =>
      `<div style="text-align:right;font-weight:600;font-size:.92em">${esc(f)}</div><div><span style="display:inline-block;min-width:180px;border:1px solid #b9c0c9;border-radius:3px;padding:2px 6px;font-size:.9em;background:#f7f8fa">${esc(v)}</span>${n ? `<div style="font-size:.85em;opacity:.75;margin-top:2px">${n}</div>` : ''}</div>`).join('')}</div></div>`).join('')}
  </div><figcaption style="font-size:.9em;opacity:.8">Drawn from the field names in the cited 26D page. ${caption || ''}</figcaption></figure>`;
})();
