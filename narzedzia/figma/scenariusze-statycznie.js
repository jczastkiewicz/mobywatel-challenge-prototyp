// Statyczna kontrola scenariuszy (Figma Plugin API, przez use_figma).
// Wklej zawartość docs/scenariusze.json w miejsce SCEN = {...}. Skrypt dla każdego kroku szuka
// klikalnego elementu na ekranie i sprawdza, czy jego akcja prowadzi tam, gdzie mówi scenariusz.
// Kroki „sprawdz”, „brak”, „uwaga” pomija (to tylko test na żywo).
// Krok z „przesuniecie” (pt, np. 8): klik o tyle punktów pod środkiem napisu „klik” – skrypt szuka najwyżej
// leżącego klikalnego elementu w tym punkcie (z uwzględnieniem przycinania przez ramki), tak jak w odtwarzaczu.
const SCEN = /*WKLEJ_JSON*/ {"scenariusze": []};

const has = (x, k) => (k in x);
const id = s => s.replace('-', ':');
const nodeOf = async s => await figma.getNodeByIdAsync(id(s));
const label = n => (n.type === 'TEXT' ? [n.characters] : has(n, 'findAll') ? n.findAll(q => q.type === 'TEXT').map(q => q.characters) : []);
const visibleIn = (n, root) => { let p = n; while (p && p !== root) { if (!p.visible) return false; p = p.parent; } return true; };
const ancestorHas = (n, root, w) => { let p = n.parent; while (p && p !== root) { if (p.name.includes(w)) return true; p = p.parent; } return n.name.includes(w); };

async function znajdz(ekranId, klik, w) {
  const e = await nodeOf(ekranId); if (!e) return { blad: 'brak ekranu ' + ekranId };
  const all = e.findAll(n => has(n, 'reactions') && n.reactions.length); // także ukryte zmienną (stan)
  let c = all.filter(n => n.name === klik || label(n).some(t => t === klik));
  if (!c.length) c = all.filter(n => n.name.includes(klik) || label(n).some(t => t.includes(klik)));
  if (w) c = c.filter(n => ancestorHas(n, e, w));
  const bezHotspotow = c.filter(n => !/^Hotspot – 44$/.test(n.name));
  if (bezHotspotow.length) c = bezHotspotow;
  const widoczne = c.filter(n => visibleIn(n, e));
  if (widoczne.length) c = widoczne;
  if (!c.length) return { blad: 'nie znaleziono „' + klik + '”' + (w ? ' w „' + w + '”' : '') };
  return { node: c[0], ile: c.length };
}
async function trafienie(ekranId, klik, dy) {
  const e = await nodeOf(ekranId); if (!e) return { blad: 'brak ekranu ' + ekranId };
  const t = e.findAll(n => n.type === 'TEXT' && visibleIn(n, e) && n.characters.includes(klik));
  if (!t.length) return { blad: 'nie znaleziono napisu „' + klik + '”' };
  const tb = t[0].absoluteBoundingBox, P = { x: tb.x + tb.width / 2, y: tb.y + tb.height / 2 + dy };
  const wRamce = b => P.x >= b.x && P.x <= b.x + b.width && P.y >= b.y && P.y <= b.y + b.height;
  const nieprzyciety = n => { let p = n.parent; while (p && p !== e.parent) { if (has(p, 'clipsContent') && p.clipsContent && !wRamce(p.absoluteBoundingBox)) return false; p = p.parent; } return true; };
  const traf = e.findAll(n => has(n, 'reactions') && n.reactions.length && visibleIn(n, e) && wRamce(n.absoluteBoundingBox) && nieprzyciety(n));
  if (!traf.length) return { blad: '„' + klik + '” – ' + dy + ' pt pod napisem nic nie jest klikalne' };
  return { node: traf[traf.length - 1], ile: 1 }; // findAll idzie w kolejności rysowania – ostatni leży najwyżej
}
function cel(n) {
  // ważniejsza jest nawigacja niż samo zamknięcie nakładki (np. „Wyloguj” = CLOSE + NAVIGATE)
  const akcje = n.reactions.flatMap(r => r.actions || []).flatMap(a => a.type === 'CONDITIONAL' ? [a, ...a.conditionalBlocks[0].actions] : [a]); // warunek: bierzemy pierwszą gałąź
  const nav = akcje.find(a => a.type === 'NODE' && a.navigation === 'NAVIGATE');
  if (nav) return nav.destinationId.replace(':', '-');
  const ov = akcje.find(a => a.type === 'NODE' && (a.navigation === 'OVERLAY' || a.navigation === 'SWAP'));
  if (ov) return 'overlay:' + ov.destinationId.replace(':', '-');
  if (akcje.some(a => a.type === 'BACK')) return 'BACK';
  if (akcje.some(a => a.type === 'CLOSE')) return 'CLOSE';
  if (akcje.some(a => a.type === 'SET_VARIABLE')) return 'ten-sam';
  return '?';
}
const wynik = [];
for (const s of SCEN.scenariusze) {
  const stos = []; let ekran = s.start; const bledy = []; let naNakladce = false;
  for (const [i, k] of s.kroki.entries()) {
    if (k.czekaj) { // stary format (przejście po czasie); Face ID od 15.11.2026: klik „Face ID – potwierdź”
      const e = await nodeOf(ekran); const r = e && e.reactions.find(r => r.trigger?.type === 'AFTER_TIMEOUT');
      const d = r && r.actions.find(a => a.type === 'NODE')?.destinationId.replace(':', '-');
      if (d !== k.oczekiwany) bledy.push(`${i + 1}: czekaj na ${ekran} → ${d || 'brak'} (oczekiwano ${k.oczekiwany})`);
      ekran = k.oczekiwany; continue;
    }
    if (!k.klik) continue;
    const zEkranu = k.ekran || ekran;
    const f = k.przesuniecie ? await trafienie(zEkranu, k.klik, k.przesuniecie) : await znajdz(zEkranu, k.klik, k.w);
    if (f.blad) { bledy.push(`${i + 1}: ${zEkranu} – ${f.blad}`); if (k.oczekiwany && !['BACK', 'ten-sam', 'CLOSE'].includes(k.oczekiwany) && !k.oczekiwany.startsWith('overlay:')) { stos.push(ekran); ekran = k.oczekiwany; } continue; }
    const c = cel(f.node);
    if (c !== k.oczekiwany) bledy.push(`${i + 1}: ${zEkranu} „${k.klik}” → ${c} (oczekiwano ${k.oczekiwany})${f.ile > 1 ? ' [pasuje ' + f.ile + ' elementów – dodaj „w”]' : ''}`);
    if (k.oczekiwany === 'BACK') {
      // „Wstecz” na ekranie pod nakładką zamyka nakładkę i cofa z tego ekranu
      if (k.ekran && k.ekran !== ekran && stos[stos.length - 1] === k.ekran) stos.pop();
      ekran = stos.pop() || ekran; naNakladce = false;
    }
    else if (k.oczekiwany.startsWith('overlay:')) { stos.push(ekran); ekran = k.oczekiwany.slice(8); naNakladce = true; }
    else if (k.oczekiwany === 'CLOSE') { ekran = stos.pop() || ekran; naNakladce = false; }
    else if (k.oczekiwany !== 'ten-sam') {
      // nawigacja z nakładki zamyka ją: do historii trafia ekran pod nakładką
      // (także gdy krok wykonano na samej nakładce, np. wybór w arkuszu „Kod QR”)
      const z = (((k.ekran && k.ekran === ekran) || naNakladce) && stos.length) ? stos.pop() : ekran;
      naNakladce = false;
      stos.push(z);
      ekran = k.oczekiwany;
    }
  }
  wynik.push(bledy.length ? { id: s.id, bledy } : { id: s.id, ok: true });
}
return { zaliczone: wynik.filter(w => w.ok).length, wszystkie: wynik.length, bledy: wynik.filter(w => !w.ok) };
