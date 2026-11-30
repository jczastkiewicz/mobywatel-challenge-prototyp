# mobywatel-challenge

Dokumentacja i narzędzia do klikalnego prototypu aplikacji mObywatel z asystentem (Figma).
Persona: Marta Kowalska, „dziś” w prototypie to 18.10.2026.

Projekt jest prowadzony z [Claude Code](https://claude.com/claude-code). `CLAUDE.md` zawiera zasady projektu dla asystenta, a `.claude/agents/` – trzech agentów kontroli jakości (testy regresji, weryfikacja faktów w oficjalnych źródłach, recenzja UX), którzy tylko sprawdzają i raportują. Ekrany buduje, a decyzje projektowe podejmuje zespół.

- Prototyp (Figma): https://www.figma.com/proto/BTUst7z9ztEXJW0dQlOt9n/mObywatel-Challenge-%E2%80%93-prototyp?node-id=17-185&starting-point-node-id=17%3A185
- Plik Figmy: `BTUst7z9ztEXJW0dQlOt9n`

## Struktura

| Ścieżka | Co zawiera |
|---|---|
| `docs/README.md` | spis dokumentacji |
| `docs/ux-ui/zasady-ux-ui.md` | zasady UX/UI prototypu |
| `docs/biznes/zasady-biznesowe.md` | zasady biznesowe, fakty ze źródłami, dane persony |
| `docs/review-aplikacji.md` | przegląd całej aplikacji |
| `docs/koncepcja-notatki.md` | koncepcja, decyzje projektowe, zasada asystenta (sprawdza, przygotowuje, człowiek potwierdza Face ID), PLLuM |
| `docs/baza-regresji-prototypu.md` | baza regresji: zmienne, scenariusze (R, N, A, E, T1), znane ograniczenia, odciski ekranów |
| `docs/scenariusze.json` | scenariusze regresji jako dane (kroki: klik → oczekiwany ekran); lista scenariuszy obowiązkowych |
| `narzedzia/figma/audyt-regresji.js` | skrypt audytu dla Figma Plugin API (połączenia, osiągalność, ślepe zaułki, kontrola tytułów T1, porównanie z bazą) |
| `narzedzia/figma/scenariusze-statycznie.js` | sprawdza w Figmie, czy każdy krok scenariusza prowadzi tam, gdzie powinien (bez przeglądarki) |
| `narzedzia/figma/mapa-ekranu.js` | dokładne pozycje klikalnych elementów ekranu – do klikania w przeglądarce |
| `.claude/settings.json` | dozwolone narzędzia (Figma, przeglądarka, wyszukiwanie), żeby nie zatwierdzać każdego wywołania |
| `CLAUDE.md` | kontekst projektu dla Claude |
| `.claude/agents/tester-regresji.md` | agent: audyt + przeklikanie scenariuszy w przeglądarce, raport różnic |
| `.claude/agents/recenzent-ux.md` | agent: niezależna recenzja nowych ekranów (persona, Nielsen, dostępność) |
| `.claude/agents/weryfikator-faktow.md` | agent: sprawdza terminy, kwoty i procedury w oficjalnych źródłach |
| `.claude/commands/audyt.md` | polecenie `/audyt` – szybki audyt bez zapisu bazy |
| `.claude/commands/zapisz-baze.md` | polecenie `/zapisz-baze` – zapis bazy regresji i aktualizacja dokumentów |

## Rytm pracy po partii zmian

1. `/audyt` – szybka kontrola.
2. Agent `tester-regresji` – test na żywo; równolegle (bez przeglądarki) `weryfikator-faktow` dla nowych treści.
3. Agent `recenzent-ux` – dla nowych ekranów.
4. Poprawki, potem `/zapisz-baze`.

Agenci zaczynają bez kontekstu rozmowy – w zleceniu podaj listę zmienionych ekranów (nazwy lub node-id), tryb testu (szybki/pełny) i system przeglądarki. Tylko jeden agent naraz może używać przeglądarki.

## Jak testować

1. Uruchom `narzedzia/figma/audyt-regresji.js` w pliku Figmy (np. przez Figma MCP `use_figma`). Wynik powinien mieć 0 zepsutych połączeń, 0 ekranów nieosiągalnych, 0 ślepych zaułków i 0 błędów tytułów; utracone połączenia względem bazy trzeba wyjaśnić.
2. Przejdź scenariusze z `docs/baza-regresji-prototypu.md` w prototypie (po każdym kliknięciu ok. 2 s przerwy).
3. Po zamierzonych zmianach zapisz nową bazę (`ZAPISZ_BAZE = true` w skrypcie) i zaktualizuj dokumenty.

## Uwaga

Prototyp używa fikcyjnych danych. To nie jest usługa administracji publicznej ani oficjalna aplikacja mObywatel.
