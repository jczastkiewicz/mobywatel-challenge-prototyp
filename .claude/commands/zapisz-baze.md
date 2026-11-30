---
description: Zapisuje nową bazę regresji w Figmie i aktualizuje docs/ (tylko po zaliczonym audycie i teście)
---

Zapisujesz nową bazę regresji. Zrób to tylko wtedy, gdy audyt jest czysty, a test (np. agent `tester-regresji`) zaliczony. Jeśli nie masz takiego wyniku w tej rozmowie – zatrzymaj się i zapytaj.

1. Sesja Figmy jak w `/audyt`. Uruchom `narzedzia/figma/audyt-regresji.js` z `ZAPISZ_BAZE = true` (zmień tylko tę stałą w przekazywanym kodzie, nie w pliku).
2. W `docs/baza-regresji-prototypu.md`:
   - zaktualizuj „Wskaźniki ogólne” (ekrany, interakcje, nakładki) i tabelę zmiennych, jeśli doszły nowe;
   - dopisz nowe scenariusze z wynikiem testu;
   - uzupełnij „Znane ograniczenia”;
   - w „Odcisk ekranów” zaktualizuj liczbę interakcji i skrót tekstów zmienionych ekranów, dopisz nowe.
   Nowe scenariusze dopisz też do `docs/scenariusze.json` i sprawdź je skryptem `narzedzia/figma/scenariusze-statycznie.js` (muszą przejść statycznie).
3. Commit z opisem partii (co dodano, wynik audytu i testu) i push na `main`.

$ARGUMENTS
