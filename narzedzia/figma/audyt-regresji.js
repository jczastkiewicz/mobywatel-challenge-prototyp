// Audyt regresji prototypu mObywatel (Figma Plugin API, np. przez Figma MCP use_figma).
// Sprawdza: zepsute połączenia, osiągalność od logowania, ślepe zaułki, treść pod paskiem zakładek,
// kontrolę tytułów T1, połączenia utracone względem bazy (dane wtyczki "regresja").
// Ustaw ZAPISZ_BAZE = true tylko po zamierzonych i sprawdzonych zmianach.
const ZAPISZ_BAZE = false;
const START = '17:185';            // Logowanie
const TOAST_POZA = '102:3324';     // Toast – poza prototypem
const NS = 'regresja';

const pg = figma.currentPage;
const tops = pg.children.filter(n => n.type === 'FRAME');
const has = (x, k) => (k in x);
const nameOf = id => { const n = pg.children.find(c => c.id === id); return n ? n.name.replace('iPhone – ', '') : null; };
const vars = await figma.variables.getLocalVariablesAsync();
const vname = id => vars.find(v => v.id === id)?.name || id;
const act = async a => {
  if (a.type === 'NODE') {
    let d = nameOf(a.destinationId);
    if (!d) { const n = await figma.getNodeByIdAsync(a.destinationId); d = n ? ('~' + n.name) : '!BRAK'; }
    return (a.navigation || '') + '>' + d;
  }
  if (a.type === 'SET_VARIABLE') return 'SET ' + vname(a.variableId) + '=' + JSON.stringify(a.variableValue?.value);
  if (a.type === 'CONDITIONAL') return 'IF(' + a.conditionalBlocks.map(b => b.actions.length).join('/') + ')';
  return a.type;
};
const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(16); };

const R = { zepsute: [], utracone: {}, podPaskiem: [], t1: [], pozaPrototypem: 0 };
const edges = {}, recs = {};
for (const t of tops) {
  edges[t.id] = new Set(); const E = [];
  for (const x of [t, ...t.findAll(x => has(x, 'reactions') && x.reactions.length)])
    for (const r of x.reactions || []) {
      const as = [];
      for (const a of r.actions || []) {
        const s = await act(a); as.push(s);
        if (s.includes('!BRAK')) R.zepsute.push(t.name + ' / ' + x.name);
        if (a.destinationId === TOAST_POZA && x.name !== 'Hotspot – 44') R.pozaPrototypem++;
        if (a.type === 'NODE' && (a.navigation === 'NAVIGATE' || a.navigation === 'OVERLAY') && nameOf(a.destinationId)) edges[t.id].add(a.destinationId); // osiągalność także przez nakładki (np. Face ID przed logowaniem)
      }
      E.push(x.name + ' | ' + r.trigger?.type + (r.trigger?.timeout ? ':' + r.trigger.timeout : '') + ' | ' + as.join(' + '));
    }
  E.sort();
  recs[t.id] = { name: t.name, edges: E, hash: hash(t.findAll(n => n.type === 'TEXT').map(n => n.characters).join('|')) };

  const raw = figma.root.getSharedPluginData(NS, 's:' + t.id);
  if (raw) {
    const base = JSON.parse(raw).edges, cm = {}, bm = {};
    for (const e of E) cm[e] = (cm[e] || 0) + 1;
    for (const e of base) bm[e] = (bm[e] || 0) + 1;
    const L = Object.keys(bm).filter(k => (cm[k] || 0) < bm[k] && !k.includes('Toast – poza prototypem'));
    if (L.length) R.utracone[t.name.replace('iPhone – ', '')] = L;
  }

  if (!t.name.startsWith('iPhone')) continue;
  const scr = t.children.find(c => c.type === 'FRAME'); if (!scr) continue;
  const przewijany = scr.overflowDirection === 'VERTICAL'; // ekran przewijany: treść pod paskiem jest dostępna po przewinięciu
  const o = scr.absoluteBoundingBox;
  const tab = scr.findOne(n => n.name === 'Pasek zakładek');
  const tabY = tab && tab.visible ? tab.absoluteBoundingBox.y - o.y : 852;
  const Tr = scr.findOne(n => n.name === 'Treść');
  if (Tr && has(Tr, 'children') && !przewijany) for (const c of Tr.children) {
    if (!c.visible || c.layoutPositioning === 'ABSOLUTE') continue;
    const b = c.absoluteBoundingBox;
    if (b && b.y - o.y + b.height > tabY + 1 && b.y - o.y < 852) R.podPaskiem.push(t.name + ' / ' + c.name);
  }
  // T1: tytuły i podtytuły
  for (const x of scr.findAll(n => n.type === 'TEXT' && n.visible && (n.name === 'Tytuł' || (typeof n.fontSize === 'number' && n.fontSize >= 17) || (n.parent && (n.parent.name === 'Tytuły' || /^Tytuł/.test(n.parent.name)))))) {
    let p = x.parent, vis = true; while (p && p !== scr) { if (!p.visible) { vis = false; break; } p = p.parent; } if (!vis) continue;
    const b = x.absoluteBoundingBox, pb = x.parent.absoluteBoundingBox;
    const nm = t.name.replace('iPhone – ', '') + ' "' + x.characters.slice(0, 30) + '"';
    if (b.x + b.width > o.x + 385.5 || b.x < o.x + 7.5) R.t1.push(nm + ' poza ekranem');
    else if (b.x + b.width > pb.x + pb.width + 0.5) R.t1.push(nm + ' wystaje z kontenera');
    if (x.parent.layoutMode === 'HORIZONTAL') for (const s of x.parent.children) {
      if (s === x || !s.visible || s.layoutPositioning === 'ABSOLUTE' || /Hotspot/.test(s.name)) continue;
      const sb = s.absoluteBoundingBox;
      if (sb && b.x < sb.x + sb.width - 0.5 && sb.x < b.x + b.width - 0.5 && b.y < sb.y + sb.height - 0.5 && sb.y < b.y + b.height - 0.5) R.t1.push(nm + ' nachodzi na ' + s.name);
    }
    const tytul = x.name === 'Tytuł' && x.fontSize >= 17 && /^Tytuł/.test((x.parent.name === 'Tytuły' ? x.parent.parent : x.parent).name);
    if (tytul) { const lh = x.lineHeight.unit === 'PIXELS' ? x.lineHeight.value : x.fontSize * 1.25; if (x.height > lh * 1.6) R.t1.push(nm + ' zawija się'); }
  }
}
const seen = new Set([START]), q = [START];
while (q.length) { const c = q.shift(); for (const d of edges[c] || []) if (!seen.has(d)) { seen.add(d); q.push(d); } }
const ph = tops.filter(t => t.name.startsWith('iPhone'));
R.ekrany = ph.length;
R.nieosiagalne = ph.filter(t => !seen.has(t.id)).map(t => t.name);
R.slepeZaulki = ph.filter(t => ![...edges[t.id]].some(d => (nameOf(d) || '').match(/^\d|^Pulpit|^Logowanie/)) && !t.findOne(x => has(x, 'reactions') && x.reactions.some(r => r.actions?.some(a => a.type === 'BACK')))).map(t => t.name);

if (ZAPISZ_BAZE) {
  for (const id in recs) figma.root.setSharedPluginData(NS, 's:' + id, JSON.stringify(recs[id]));
  const meta = JSON.parse(figma.root.getSharedPluginData(NS, 'meta') || '{}');
  meta.ids = Object.keys(recs); meta.ekrany = ph.length; meta.krawedzie = Object.values(recs).reduce((s, r) => s + r.edges.length, 0);
  figma.root.setSharedPluginData(NS, 'meta', JSON.stringify(meta));
  R.zapisano = meta.krawedzie;
}
return R;
