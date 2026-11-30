---
description: Szybki audyt prototypu w Figmie (połączenia, osiągalność, ślepe zaułki, T1, różnice względem bazy) i statyczna kontrola scenariuszy – bez zapisu bazy i bez przeglądarki
---

1. Wczytaj skill `figma:figma-use` i utwórz sesję Figmy (`create_session`, `fileKey: BTUst7z9ztEXJW0dQlOt9n`), jeśli jeszcze jej nie ma.
2. Uruchom treść `narzedzia/figma/audyt-regresji.js` przez `use_figma` bez zmian (`ZAPISZ_BAZE = false`).
3. Uruchom `narzedzia/figma/scenariusze-statycznie.js` z wklejoną zawartością `docs/scenariusze.json` (w miejsce `/*WKLEJ_JSON*/ {...}`; najprościej złożyć kod skryptem w Pythonie i przekazać go do `use_figma`).
4. Pokaż wynik krótko:
   - ekrany, zepsute, nieosiągalne, ślepe zaułki, pod paskiem, T1, liczba „poza prototypem”;
   - scenariusze statycznie: X z Y, lista błędów;
   - utracone połączenia pogrupowane po ekranach, przy każdej grupie: zamierzone (wynika z ostatnich zmian) czy podejrzane.
5. Jeśli cokolwiek poza zamierzonymi zmianami jest niezerowe – wypisz to na początku jako błąd.

Ścieżki są względem katalogu głównego repo.

$ARGUMENTS
