// Adds an "Accounting impact" block to topics written before accounting coverage was complete.
// FFA.acc(id, SRC, fn): fn(c) returns HTML; c(key) cites SRC[key], appending it to the topic's sources and numbering it in order.
// FFA.je(rows): rows of [event, entry] → the Event | Entry table used in existing topics.
(function () {
FFA.acc = (id, SRC, fn) => {
  const T = FFA.topics[id]; if (!T) throw new Error('acc: no topic ' + id); if (T.accounting) throw new Error('acc: ' + id + ' already has accounting');
  const c = k => { const s = SRC[k]; if (!s) throw new Error('acc: unknown source ' + k + ' in ' + id); let i = T.sources.findIndex(x => x.url === s.url); if (i < 0) { T.sources.push(s); i = T.sources.length - 1; }
    return `<a class="cite" href="${s.url}" target="_blank" rel="noopener" title="${s.label}">[${i + 1}]</a>`; };
  T.accounting = fn(c);
};
FFA.je = rows => `<table><tr><th>Event</th><th>Entry</th></tr>${rows.map(([e, j]) => `<tr><td>${e}</td><td>${j}</td></tr>`).join('')}</table>`;
})();
