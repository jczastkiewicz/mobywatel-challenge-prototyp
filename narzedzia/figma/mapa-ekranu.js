// Mapa klikalnych elementów ekranu – do testów w przeglądarce (Figma Plugin API, przez use_figma).
// Ustaw EKRANY (node-id z adresu prototypu). Dla każdego elementu zwraca środek w punktach
// ekranu telefonu (0–393 × 0–852, lewy górny róg białego ekranu) oraz w punktach całej ramki z obudową.
//
// Przeliczenie na piksele zrzutu: zmierz na zrzucie lewy górny róg ekranu telefonu (L, G) i jego
// szerokość W; skala s = W / 393; klik = (L + s·x, G + s·y). Po zmianie rozmiaru okna zmierz ponownie.
// Dla dużych elementów (karty, wiersze) jest też napisX/napisY – środek napisu; klikaj w napis, gdy szukasz go wzrokiem.
// Mapa pokazuje stan domyślny zmiennych: po zmianie stanu (usunięty widżet, dodany wiersz) pozycje bierz ze zrzutu.
const EKRANY = ['6-121'];
const POMIN_WSPOLNE = true; // pomija nagłówek i pasek zakładek (są na każdym ekranie w tym samym miejscu)

const has = (x, k) => (k in x);
const WSPOLNE = /^(Zakładka|Kod QR – przycisk|Koło|Logo mObywatel|Zapytaj asystenta|Awatar|Hotspot – 44$)/;
const wynik = {};
for (const e of EKRANY) {
  const top = await figma.getNodeByIdAsync(e.replace('-', ':'));
  if (!top) { wynik[e] = 'brak ekranu'; continue; }
  const scr = top.children.find(c => c.type === 'FRAME') || top;
  const o = scr.absoluteBoundingBox, ot = top.absoluteBoundingBox;
  const widoczny = n => { let p = n; while (p && p !== top) { if (!p.visible) return false; p = p.parent; } return true; };
  const el = scr.findAll(n => has(n, 'reactions') && n.reactions.length && widoczny(n) && !(POMIN_WSPOLNE && WSPOLNE.test(n.name)));
  wynik[e] = {
    ekran: top.name.replace('iPhone – ', ''),
    ramka: { szer: Math.round(ot.width), wys: Math.round(ot.height), ekranX: Math.round(o.x - ot.x), ekranY: Math.round(o.y - ot.y) },
    elementy: el.map(n => {
      const b = n.absoluteBoundingBox;
      const tekst = (n.type === 'TEXT' ? [n.characters] : has(n, 'findAll') ? n.findAll(q => q.type === 'TEXT').map(q => q.characters) : []).join(' ').slice(0, 40);
      const a = n.reactions.flatMap(r => r.actions || []);
      const nav = a.find(x => x.type === 'NODE');
      // środek pierwszego widocznego napisu w elemencie – gdy element jest dużą kartą,
      // jego środek nie leży na napisie (np. „Zgłoś utratę” w karcie z akcjami); klikaj wtedy w napis
      const t = n.type === 'TEXT' ? n : (has(n, 'findAll') ? n.findAll(q => q.type === 'TEXT' && widoczny(q))[0] : null);
      const tb = t && t.absoluteBoundingBox;
      return {
        nazwa: n.name.slice(0, 40), tekst, w: n.parent.name.slice(0, 30),
        x: Math.round(b.x - o.x + b.width / 2), y: Math.round(b.y - o.y + b.height / 2),
        szer: Math.round(b.width), wys: Math.round(b.height),
        ...(tb && (b.width > 120 || b.height > 60) ? { napisX: Math.round(tb.x - o.x + tb.width / 2), napisY: Math.round(tb.y - o.y + tb.height / 2) } : {}),
        cel: nav ? (nav.navigation + ' ' + nav.destinationId.replace(':', '-')) : a.map(x => x.type).join('+')
      };
    })
  };
}
return wynik;
