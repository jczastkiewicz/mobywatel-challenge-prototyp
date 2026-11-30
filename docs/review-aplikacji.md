# Przegląd aplikacji mObywatel (prototyp Figma) – UI, UX, iOS, funkcjonalność, spójność

**Data przeglądu:** 15.11.2026 · **Plik:** `BTUst7z9ztEXJW0dQlOt9n`, strona „Prototyp” (108 ekranów + nakładki) · **Start:** Logowanie `17:185`
**Persona:** Marta Kowalska, „dziś” 18.10.2026 · **Metoda:** zrzuty z Figmy (bez stanu zmiennych) i odczyt struktury (`use_figma`: teksty, reakcje, `boundVariables.visible`, rozmiary, fonty, kolory, kontrast liczony automatycznie). Przeglądarki nie używano, pliku nie zmieniano.

## Podsumowanie

Prototyp jest dojrzały: przepływy urzędowe (utrata dowodu, PESEL, płatność, pismo z US, wniosek o dowód, wizyta po paszport) mają spójny schemat **formularz → ostrzeżenie → Face ID z „Anuluj” → ekran wyniku z „Co dalej”**, a „Wstecz” po wyniku nie wraca do Face ID. Asystent dobrze trzyma się zasady „sprawdza i przygotowuje, człowiek potwierdza”, ma ekran „Co widzi asystent” i podaje źródła. Wizualnie aplikacja jest czysta, z wyraźną hierarchią i jednym językiem kart.

Najsłabsze miejsca: (1) **zbiorcze zastrzeganie w asystencie** omija ostrzeżenie o nieodwracalności, które ma ścieżka ręczna; (2) **sprzeczności danych** (przedmiot wezwania z US, PESEL w Profilu, liczba dokumentów); (3) **zakładka Usługi nie jest katalogiem usług** – każda kategoria prowadzi do jednego ekranu; (4) **dostępność** – większość przycisków ma 36–42 px wysokości, 30% tekstów ma 11 px, brak Dynamic Type; (5) **zbyt wiele list spraw** (Do zrobienia, Wszystkie sprawy, Powiadomienia, Historia spraw, Moje sprawy) z różną zawartością.

| Część | Ocena |
|---|---|
| 1. UI | 4 / 5 |
| 2. UX | 3,5 / 5 |
| 3. Zgodność z iOS (HIG) | 3 / 5 |
| 4. Funkcjonalność i przydatność | 3,5 / 5 |
| 5. Spójność aplikacji | 3 / 5 |

### 10 najważniejszych poprawek

1. **P1 · Asystent – zgubiony portfel (05a `179:4473`, 05b `179:4607`, 05c `179:4754`)** – unieważnienie dowodu jest nieodwracalne, a w asystencie jest domyślnie zaznaczone, bez ramki „Tego nie da się cofnąć” (którą ma 12z). Face ID mówi „Zastrzegasz 3 dokumenty” (PESEL nie jest dokumentem, dowód jest *unieważniany*), a wynik mówi „nie da się ich już użyć” (zastrzeżenie PESEL można cofnąć). → Pola niezaznaczone domyślnie albo osobny krok dla dowodu; ramka ostrzegawcza jak w 12z; Face ID: „Unieważniasz dowód i zastrzegasz PESEL”; wynik: „Dowodu nie da się już użyć. Zastrzeżenie PESEL możesz cofnąć w każdej chwili”.
2. **P1 · Sprzeczny przedmiot wezwania z US** – Skrzynka (`53:672`), 06a (`372:5545`), 06b (`372:5002`): „odliczenie darowizny”; Podatki (`55:2051`): „ulga termomodernizacyjna”. → Ujednolicić do darowizny w 17 Podatki.
3. **P1 · Usługi (`54:1364`) to skróty, nie katalog** – „Pojazdy i kierowcy” otwiera tylko Mój pojazd, „Rodzina i dzieci” tylko KDR, „Bezpieczeństwo” tylko PESEL, „Dokumenty” dubluje zakładkę. → Każda kategoria otwiera listę usług (np. Rodzina: KDR, 800+, becikowe, zameldowanie dziecka, Rodzina 800+ w ZUS; Pojazdy: Mój pojazd, punkty karne, mandaty, rejestracja, zgłoszenie zbycia). Wyszukiwarka u góry jest dobra – niech prowadzi do tej listy.
4. **P1 · Fakty do weryfikacji (`weryfikator-faktow`)** – 12v (`475:4627`) i 12t (`475:4718`): „Masz 30 dni na wizytę… Bez wizyty wniosek nie zostanie rozpatrzony”, „gotowy w ciągu 30 dni od wizyty”, „Wniosek podpiszesz podpisem elektronicznym (np. profilem zaufanym)” przy przycisku „potwierdź Face ID”; 19 mPrawo jazdy (`63:1761`) i 13b (`92:3331`): punkty „wygasają 12.05.2027” (rok od wykroczenia). → Sprawdzić na gov.pl / isap; usunąć sprzeczność Face ID vs profil zaufany (np. „Podpiszesz podpisem osobistym z mObywatela – potwierdzasz Face ID”).
5. **P1 · Obszary dotyku < 44 pt** – przyciski prymarne i drugorzędne 41–42 px (np. 12z, 06b, 12v, 08b), chipy asystenta 33–36 px, „Zapłać BLIK” 38 px (`55:2051`), „Zastrzeż PESEL teraz” 38 px (`55:1593`), ołówek na logowaniu 34 px bez hotspotu (`17:185`), awatar 40 px i orzeł 38 px bez hotspotu (wszystkie ekrany), „–” i uchwyt rozmiaru w edycji 24–26 px (`66:1898`), przełączniki 42×24 (`53:981`). → Jeden komponent przycisku 48 px (prymarny) / 44 px (drugorzędny, chip); hotspoty 44 dla awatara, orła, ołówka i uchwytów edycji.
6. **P2 · Prywatność przed logowaniem i ukrywanie danych** – Logowanie (`17:185`) pokazuje każdemu, kto weźmie telefon, imię, zdjęcie i „2 nowe pisma · najbliższy termin jutro”; Profil (`53:981`) pokazuje pełny PESEL mimo włączonego „Ukrywaj dane przy okazywaniu”; KDR (`42:98`) – pełne PESEL całej rodziny; Wszystkie sprawy (`55:1742`) – pełny numer dowodu „ABC 123456”. → Przed logowaniem tylko „Dzień dobry” bez licznika spraw (opt‑in); maskowanie PESEL i numerów dokumentów jak na mDowodzie wszędzie poza ekranem dokumentu z odsłoniętym suwakiem.
7. **P2 · Niespójne dane persony** – PESEL w Profilu `91074127765` (dzień 41 – niepoprawny) vs KDR `91071427765`; Dokumenty „4 dokumenty” przy 5 pozycjach; „Moje pojazdy” (Dokumenty) vs „Mój pojazd”; „Przegląd samochodu” (Pulpit) vs „Badanie techniczne” (13, 15); kontakt ICE pod czterema nazwami. → Poprawić PESEL, licznik, ujednolicić słownik (patrz część 5).
8. **P2 · Pięć list „spraw”** – Do zrobienia (Pulpit), Wszystkie sprawy (`55:1742`, ramka „15 Terminy”), Powiadomienia (`53:816`), Historia spraw (`372:4869`), Moje sprawy w asystencie (`332:4499`). Zestawy się różnią: „Wszystkie sprawy” (8 spraw z terminem) pomija odpowiedź na pismo do 26.10 i receptę ważną do 22.10, które są w Powiadomieniach. → Jeden ekran „Sprawy” z zakładkami *Do zrobienia / W toku / Zakończone* (zmienne, bez kroku w historii); Powiadomienia jako strumień zdarzeń z linkami do spraw; widżet i asystent pokazują wycinek tej samej listy.
9. **P2 · Kontekst nawigacji** – edytor ekranu przed logowaniem po Face ID z logowania (`117:3839`) ma pełny nagłówek aplikacji i pasek zakładek z aktywnym „Więcej”, choć użytkownik „nie wszedł” do aplikacji; „Wstecz” w 12t (`475:4718`) zawsze → 12w, a w 12n (`476:4860`) zawsze → 12s, także po wejściu z Historii spraw; Mandaty, BLIK, PESEL, Wszystkie sprawy podświetlają „Usługi” po wejściu z Pulpitu; Skrzynka, Powiadomienia, Profil i asystent nie podświetlają nic. → Edytor jako arkusz modalny bez paska zakładek; „Wstecz” = BACK, a jawny cel tylko na ekranach wyniku po Face ID; aktywna zakładka = zakładka, z której przyszło się do ekranu (albo żadna konsekwentnie dla ekranów z nagłówka).
10. **P2 · Face ID niespójne** – okna Face ID w aplikacji (14a `179:3963`, 05b, 05m, 12y, 12r, 06c, 14d, 12u) nie mają „Użyj kodu PIN”, mają go tylko nakładki przed logowaniem i 14x; nakładki przed logowaniem (`537:5126` itd.) mają zieloną ikonę i tytuł „Face ID”, w aplikacji niebieską i „Potwierdź Face ID”; potwierdzenie logowania do e-Urzędu (03a `103:3802`) nie wymaga Face ID. → Jeden komponent okna: ikona, „Potwierdź Face ID”, opis czynności, „Użyj kodu PIN”, „Anuluj”; Face ID także przy 03a.

---

## 1. UI – ocena 4 / 5

**Uzasadnienie:** czysta, czytelna hierarchia kart na jasnym tle, jeden krój (Inter) w czterech wagach, konsekwentne kolory stanów (zielony – ważny/opłacony, czerwony – pilny/unieważniony, pomarańczowy – ostrzeżenie). Obniżają: rozrzut wysokości przycisków, dużo 11 px, kilka par kolorów poniżej WCAG AA.

### Mocne strony
- Wyraźna hierarchia: tytuł 19–20 px Semi Bold, karty z sekcjami wersalikami („KTO SPRAWDZAŁ TWÓJ PESEL”, „CO DALEJ”), liczba/kwota jako największy element (Mandaty `92:3331`, Podatki `55:2051`, BLIK `103:3402`).
- Karty dokumentów z zabezpieczeniami (hologram, zegar z sekundami, data) – mDowód `54:1785`, Paszport `292:4382`, mPrawo jazdy `63:1761`, KDR `42:98`.
- Stany są zaprojektowane: brak internetu (`324:3952`, wyszarzone „Do zrobienia”), płatność odrzucona (`324:4093`), nieczytelny QR (`324:4177`), Face ID nie rozpoznało (`324:4254`), dokument unieważniony, kod niedostępny, przyciski wyszarzone w trybie edycji (`66:1898`).
- Ramki ostrzegawcze „Tego nie da się cofnąć” / „Po wysłaniu nie wycofasz pisma” mają spójny wygląd (12z `369:4501`, 06b `372:5002`).

### Problemy
| Pr. | Ekran | Problem | Propozycja |
|---|---|---|---|
| P1 | wszystkie formularze i wyniki (12z, 12w, 12v, 12t, 06b, 08b, 08c, 14c…) | [Naprawione 25.11.2026: przyciski ≥ 44 pt] Wysokości przycisków: 28, 29, 30, 33, 34, 35, 36, 38, 39, 40, 41, 42, 44, 56 px – prymarny w aplikacji 41 px, „Zaloguj się” 56 px. | Dwa rozmiary: 48–50 px (prymarny, pełna szerokość) i 44 px (drugorzędny, chip). Jeden komponent z wariantami. |
| P2 | cała aplikacja | 1005 z ok. 3470 tekstów ma 11 px (podpisy w wierszach list, metadane); 16 tekstów < 11 px (licznik „2” na ikonie 6,8 px – Pulpit `6:121` i edycja; miniatury w galerii 8 px – `67:2562`). | Podpisy min. 13 px (osoby starsze), 11 px tylko dla etykiet zakładek i znaczników; licznik na ikonie ≥ 11 px. |
| P2 | Pulpit `6:121`, Mandaty `92:3331`, 05l `332:4499`, 05k `332:4283`, KW `346:4382` | Kontrast: „✓ Opłacono” #16803d na #dcf3e4 = 4,29:1 (12 px); zielony #1e8e4e na #e3f4ea = 3,65:1 (11–14 px); „opłacony” #1f8f4f na #e3f5eb = 3,64:1. | Ciemniejszy zielony (#146c34 daje > 5:1 na tym tle). |
| P2 | 08a `332:4620`, Profil `53:981` | „Usuń historię rozmów” / „Wyloguj się” – #d4213d na #fce8eb = 4,38:1 (14 px). | Tekst #b3192f albo tło jaśniejsze (#fdf1f3). |
| P3 | 05g `331:4391`, 11b `324:4408` | Ikony ostrzeżeń #b86e00 na #ffe2b8/#fff4e5 = 3,2–3,7:1; strzałki „›” #9a9ea8 na białym = 2,7:1 (grafika < 3:1). | Ikony ostrzeżeń #8a5200; strzałki #6b6f7b. |
| P3 | 20d Dodaj widżet `67:2562` | Szare „4×2” #6b6f7b na #f1f2f5 = 4,48:1 (11 px), a aktywny „+” tylko przy mPrawie jazdy – nie wiadomo, czemu inne są szare. | Ciemniejszy szary; przy niedostępnych rozmiarach podpis „nie mieści się”. |
| P3 | Powiadomienia `53:816` | „Podatek od nieruchomości 210 / zł” – kwota łamie się na dwie linie. | Kwota do podpisu („IV rata · 210 zł · do 16.11”) albo twarda spacja. |
| P3 | 20-0 podpowiedź edycji `291:4737` | „szary minus” – minus jest czarny. | „czarny minus” albo zmienić kolor ikony. |
| P3 | Ekran przed logowaniem `117:3839` | Sekcja „TYLKO PO ZALOGOWANIU” ucięta pod „Gotowe”, ekran się nie przewija. | Przewijana treść albo usunąć sekcję i zostawić jedno zdanie pod listą. |

---

## 2. UX – ocena 3,5 / 5

**Uzasadnienie:** kluczowe zadania są krótkie (PESEL: 3 dotknięcia; mandat: 3; utrata dowodu: 4) i mają informację zwrotną, ostrzeżenia i „Co dalej”. Obniżają: niebezpieczne skróty w asystencie, kilka celów „Wstecz” niezależnych od drogi wejścia, kontekst edytora przed logowaniem, prywatność ekranu logowania i dublujące się listy.

### Mocne strony
- Wzorzec czynności urzędowej: formularz z podsumowaniem → ostrzeżenie → Face ID z opisem czynności („Zastrzegasz numer PESEL”, „Podpisujesz wniosek o nowy dowód”) i „Anuluj” → wynik z numerem zgłoszenia, godziną, „potwierdzone Face ID” i krokami „Co dalej” (12w `369:4640`, 12t `475:4718`, 06d `372:5143`, 14b `179:4065`).
- „Wstecz” po wyniku prowadzi jawnie do ekranu nadrzędnego (14b → Pulpit, 12w → Dokumenty, 06d → Skrzynka, 05k → przegląd dnia) – bez pętli do Face ID.
- Stany na tym samym ekranie bez kroków w historii (KDR rodziny, recepty, suwak mDowodu, zakres kodu QR, radio w formularzach).
- Bezpieczeństwo QR: ostrzeżenie „Potwierdzaj tylko kod zeskanowany przed chwilą z Twojego komputera…” i „To nie ja – anuluj” (03a `103:3802`).
- PESEL: „Kto sprawdzał Twój PESEL” z wynikiem – realna wartość dla ofiar wyłudzeń.
- Asystent mówi prostym językiem („To nie jest kara. Odpowiedź do 26.10.”), dzieli sprawę na 3 kroki i podaje źródło (06a `372:5545`, 05h `331:4276`).

### Problemy
| Pr. | Ekran | Problem | Propozycja |
|---|---|---|---|
| P1 | 05a `179:4473`, 05x `292:4283`, 05b `179:4607`, 05c `179:4754` | Zbiorcze „Zastrzeż zaznaczone (3)”: dowód domyślnie zaznaczony, brak ostrzeżenia o nieodwracalności; Face ID „Zastrzegasz 3 dokumenty”; wynik „nie da się ich już użyć” (nieprawda dla PESEL); „Prawo jazdy – zgłoszono utratę”, choć ręcznej ścieżki dla prawa jazdy brak. | Patrz top 1; ramka „Tego nie da się cofnąć” jak w 12z; osobne etykiety czynności („unieważnij”, „zastrzeż”, „zgłoś utratę”). |
| P1 | 12v `475:4627` | Przycisk „Podpisz i wyślij – potwierdź Face ID”, a tekst: „Wniosek podpiszesz podpisem elektronicznym (np. profilem zaufanym)”. Osoba starsza nie wie, czy czeka ją jeszcze profil zaufany. | Jedno zdanie: czym podpisuje (Face ID w mObywatelu) i że nic więcej nie trzeba. Treść terminu wizyty do weryfikacji. |
| P2 | Logowanie `17:185` | Przed uwierzytelnieniem: „Cześć, Marto”, zdjęcie, „2 nowe pisma · najbliższy termin jutro”. Złodziej telefonu wie, czyj jest i że czekają pisma. | Bez imienia i liczników przed logowaniem (albo opt‑in w edytorze). Zdjęcie tylko na karcie KDR, jeśli włączona. |
| P2 | Ekran przed logowaniem (po Face ID) `117:3839` | Po Face ID z logowania widać pełny nagłówek (asystent, skrzynka, powiadomienia, awatar) i pasek zakładek – użytkownik może wejść do aplikacji, choć chciał tylko edytować ekran; „Gotowe” wraca do logowania. | Arkusz modalny bez paska zakładek i nagłówka, z „Anuluj” / „Gotowe”. |
| P2 | 12t `475:4718`, 12n `476:4860` | „Wstecz” zawsze na 12w / 12s – także po wejściu z Historii spraw (11c) albo z asystenta (05c). | BACK na ekranie statusu; jawny cel tylko bezpośrednio po Face ID (np. osobny przycisk „Wróć do dokumentów” już jest). |
| P2 | 03a Potwierdź logowanie `103:3802` | Logowanie do e-Urzędu potwierdzane jednym przyciskiem, bez Face ID – a to dostęp do wszystkich spraw obywatela. | Face ID po „Potwierdź logowanie” (jak przy PESEL). |
| P2 | Edycja pulpitu `66:1898` | Tylko „Gotowe”, brak „Anuluj” / „Przywróć”; pasek „Cofnij” cofa jedno usunięcie. | „Anuluj” po lewej („Odrzucić zmiany?”), „Gotowe” po prawej. |
| P2 | 14 PESEL `55:1593`, 14b `179:4065` | Przełącznik i przycisk „Zastrzeż PESEL teraz” robią to samo; przełącznik sugeruje, że cofnięcie to jedno przesunięcie (a to osobny formularz 14c). | Usunąć przełącznik, zostawić status (ikona + tekst) i przycisk „Zastrzeż” / „Cofnij zastrzeżenie”. |
| P2 | 05j `332:4391` | „w sobotę masz wolne” – asystent zna kalendarz, którego nie ma w „Co widzi asystent” (`332:4620`). | Usunąć zdanie albo dodać „Kalendarz telefonu” do przełączników (domyślnie wył.). |
| P2 | 06a `372:5545` vs 06b `372:5002` | 06a: krok 1 „Znajdź potwierdzenie przelewu” (robi użytkownik); 06b: „Asystent wybrał dokumenty z Twojego zeznania” i są już dołączone. | Ujednolicić: asystent proponuje załączniki z zeznania, użytkownik zatwierdza każdy (pole wyboru) albo dodaje własny. |
| P2 | 11 Więcej `54:1567` | „Pomoc i kontakt” otwiera wyłącznie asystenta – brak infolinii, formularza, godzin. Osoby starsze chcą rozmawiać z człowiekiem. | Ekran pomocy: asystent + numer infolinii mObywatela + formularz + FAQ. |
| P2 | Ustawienia pulpitu `74:2942`, Opcje widżetu `74:2716` | Kilkanaście ustawień (siatka, rozmiar ikon, motyw, kontrast, animacje, liczniki, co liczyć, alerty, kolejność…) – za dużo dla przeciętnego użytkownika. | Zostawić 4–5 (rozmiar, liczniki, alerty, blokada układu, przywróć domyślny); resztę wziąć z ustawień iOS. |
| P3 | 05g `331:4391`, 05 `53:542`, 22 `117:3839` | Chip „Zgubiłam portfel” w żeńskiej formie – to tekst interfejsu dla wszystkich. | „Zgubiony portfel” / „Zgubiony dowód”. |
| P3 | 20h Menu widżetu `82:3004` | Wybór rozmiaru (1×1…4×1) wisi nad kartą KDR, a menu dotyczy „Do zrobienia”; „Zmień rozmiar 4×4” w menu i „2×2” zaznaczone w chipach. | Rozmiar tylko w menu (podmenu) albo chipy przy aktywnym widżecie. |
| P3 | 12u `475:4799` | „Wstecz” w nagłówku bez reakcji (inne ekrany Face ID mają BACK). | Dodać BACK. |

---

## 3. Zgodność z iOS (Apple HIG) – ocena 3 / 5

**Uzasadnienie:** układ (pasek statusu 54 pt, nagłówek, pasek zakładek 83 pt z home indicator), arkusze z uchwytem i okna dialogowe odpowiadają iOS. Odstępstwa: cele dotyku < 44 pt, brak Dynamic Type, własne przełączniki, okna i Face ID, nawigacja „Wstecz” bez tytułu poprzedniego ekranu.

### Mocne strony
- Pasek zakładek z 5 pozycjami, ikona + etykieta, aktywna w kolorze akcentu (HIG: 3–5 zakładek).
- Bezpieczne obszary: treść nie wchodzi pod Dynamic Island ani home indicator; pasek zakładek nad wskaźnikiem.
- Arkusze „Dodaj widżet” (`67:2562`) i „Ustawienia pulpitu” (`74:2942`) z uchwytem i przyciemnieniem tła – jak `UISheetPresentationController`.
- Destrukcyjne akcje na czerwono, z oknem potwierdzenia (Wyloguj `323:3952`, Usuń historię `398:5521`).
- Nagłówki hotspotów 44×44 dla asystenta, skrzynki, powiadomień i małych linków („Zobacz szczegóły”, „Użyj kodu PIN”, „Wszystkie sprawy · +3”).

### Problemy
| Pr. | Ekran | Problem | Propozycja |
|---|---|---|---|
| P1 | wiele (patrz top 5) | Cele dotyku < 44 pt: przyciski 36–42 px, chipy 33–36 px, awatar 40 i orzeł 38 bez hotspotu, ołówek 34 px na logowaniu, „–”/uchwyt 24–26 px w edycji. | Min. 44×44 pt (hotspoty jak przy innych ikonach). |
| P2 | cała aplikacja; Ustawienia pulpitu `74:2942` | Brak Dynamic Type – zamiast tego własne „Duży tekst w widżetach”, „Wysoki kontrast”, „Ogranicz animacje”, „Motyw: System/Jasny/Ciemny” (ekranów ciemnych nie ma). | Respektować systemowe Dynamic Type (do AX5), Increase Contrast, Reduce Motion i tryb ciemny; usunąć duplikaty z ustawień pulpitu albo pokazać, że idą za systemem. Pokazać 1–2 ekrany w powiększonym tekście. |
| P2 | Profil `53:981` (42×24), edytor `117:3839` (44×26), 08a, KW | [Naprawione 25.11.2026: wszystkie 51×31] Przełączniki mniejsze niż systemowy UISwitch (51×31) i w dwóch rozmiarach. | Systemowy rozmiar 51×31. |
| P2 | okna Face ID (14a `179:3963` i inne), nakładki `537:5126`–`537:5198` | Własne okno „Dotknij ikony, aby potwierdzić”; w iOS Face ID to systemowy arkusz uruchamiany automatycznie, z rezerwą „Wprowadź kod”. | W opisie dla jury zaznaczyć, że to symulacja; w treści aplikacji zostawić tylko opis czynności (`localizedReason`) i „Użyj kodu PIN” jako rezerwę. |
| P3 | wszystkie ekrany drugiego poziomu | „‹” + tytuł 19–20 px wyrównany do lewej, bez nazwy poprzedniego ekranu; brak gestu przesunięcia od krawędzi (w prototypie). | Akceptowalne (wzorzec mObywatela), ale rozważyć „‹ Dokumenty” jako etykietę powrotu – starszym łatwiej wiedzieć, dokąd wracają. |
| P3 | nagłówek na każdym ekranie | 4 ikony globalne + logo w pasku nawigacji – HIG zaleca maks. 2–3 akcje w nav bar. | Uzasadnione wzorcem mObywatela; ewentualnie powiadomienia i skrzynkę połączyć w jedną „Skrzynkę” z zakładkami. |
| P3 | 20g `74:2942` | „Gotowe” jako wypełniony przycisk w arkuszu; iOS używa tekstowego „Gotowe” w prawym górnym rogu. | Tekstowy przycisk 17 pt Semi Bold. |
| P3 | wszystkie | Inter zamiast SF Pro – udokumentowane ograniczenie renderowania Figmy. | W specyfikacji wskazać SF Pro / Dynamic Type styles (Body 17, Subheadline 15, Footnote 13, Caption 12). |
| P3 | Toasty (`102:3304` i inne) | Komunikaty typu Android („snackbar”). | W iOS dopuszczalne; ważne komunikaty (np. „Dodano przypomnienie”) niech zostają do zamknięcia i będą ogłaszane VoiceOverem. |

---

## 4. Funkcjonalność i przydatność – ocena 3,5 / 5

**Uzasadnienie:** to, co jest, realnie pomaga (PESEL z historią sprawdzeń, utrata dokumentów z „Co dalej”, OC z UFG, punkty karne, pismo z US wyjaśnione prostym językiem, ostrzeżenie powodziowe powiązane z księgą wieczystą, ICE). Brakuje katalogu usług i części najczęstszych spraw; kilka list spraw się dubluje.

### Mocne strony
- PESEL: status, kto sprawdzał, historia, zastrzeżenie i cofnięcie (do daty / bezterminowo) – kompletne.
- Utrata dowodu / paszportu → wniosek o nowy / wizyta – sprawa prowadzona do końca, z numerami i terminem.
- Asystent dodaje wartość tam, gdzie obywatel nie wie, co robić: pismo z US, dziwny SMS, stłuczka, narodziny dziecka, powódź; zawsze kończy przyciskiem do właściwego ekranu, a czynność potwierdza człowiek.
- „Co widzi asystent” z przełącznikami i informacją, że rozmowy nie trenują modelu – buduje zaufanie.
- Brak porównywarek i ofert (OC tylko z UFG + informacja o automatycznym przedłużeniu) – zgodnie z rolą aplikacji rządowej.
- Ekran przed logowaniem: KDR, 112, jedno miejsce na kafel (ICE domyślnie) – prosto i bezpiecznie.

### Problemy
| Pr. | Ekran | Problem | Propozycja |
|---|---|---|---|
| P1 | Usługi `54:1364` | Kategorie prowadzą do pojedynczych ekranów; brak usług: świadczenia rodzinne (800+, becikowe – ZUS/emp@tia), zameldowanie i wymeldowanie, wniosek o dowód bez utraty (np. wygasający), rejestracja/zbycie pojazdu, zaświadczenia (o niekaralności – KRK), e-Doręczenia, wybory (zaświadczenie o prawie do głosowania), mLegitymacje. | Ekran listy w każdej kategorii; usługi „poza prototypem” z jasnym oznaczeniem. |
| P2 | Pulpit `6:121`, 15 `55:1742`, 07 `53:816`, 11c `372:4869`, 05l `332:4499` | Pięć list spraw o różnej zawartości – obywatel nie wie, gdzie jest „wszystko”. „Wszystkie sprawy” pomija pismo z US i receptę Zofii. | Patrz top 8: jeden ekran „Sprawy” z zakładkami; Powiadomienia jako strumień; nazwa ramki „15 Terminy” → „15 Sprawy”. |
| P2 | Zdrowie `55:1888`, Usługi | Licznik „Zdrowie 1” nie liczy 2 recept do wykupienia (licznik „Recepty 2” na pulpicie). | Jedna reguła liczenia i ta sama liczba w Usługach i na pulpicie. |
| P2 | 20h `82:3004`, 20f `74:2716` | „Przypnij przed zalogowaniem” / „Pokazuj przed zalogowaniem” przy dowolnym widżecie – sprzeczne z decyzją: przed logowaniem tylko KDR + 112 + jeden kafel. | Usunąć z menu widżetów; zostawić tylko przy KDR albo prowadzić do edytora ekranu przed logowaniem. |
| P2 | 19 mPrawo jazdy `63:1761` | Brak „Zgłoś utratę” (jest przy mDowodzie i Paszporcie), a asystent zgłasza utratę prawa jazdy. | Dodać akcję albo wyjaśnienie, gdzie zgłosić (starosta). |
| P3 | Dokumenty `54:1171` | „Moje pojazdy” na liście dokumentów i „Kat. B · 5 pkt karnych” jako opis prawa jazdy – mieszanie dokumentów z danymi z rejestrów. | Pojazdy jako dokument „Dowód rejestracyjny” albo w Usługach; punkty tylko na ekranie prawa jazdy. |
| P3 | 18b `64:1924`, Kody QR `60:1708` | Trzy wejścia w zakładce QR są dobre, ale „Zeskanuj kod QR do podpisu kwalifikowanego” to długa etykieta. | „Podpisz dokument” z podpisem „kod QR z komputera”. |
| P3 | 01s SZKIC Pulpit uproszczony `203:4348` | Szkic bez nagłówka i paska zakładek, niepodpięty – nie wiadomo, czy to funkcja. | Usunąć z pokazu albo opisać jako tryb „Prosty widok” dla seniorów (to byłaby wartościowa funkcja). |

---

## 5. Spójność aplikacji – ocena 3 / 5

**Uzasadnienie:** komponenty kart, nagłówek, pasek zakładek i wzorzec ekranów wyniku są spójne. Rozjeżdżają się: dane persony w kilku miejscach, słownictwo tych samych rzeczy, warianty przycisków drugorzędnych i okna Face ID.

### Mocne strony
- Ekrany wyniku po Face ID: zielony znacznik, tytuł, data i „potwierdzone Face ID”, tabela szczegółów, „Co dalej” – identycznie w 12w, 12s, 12t, 12n, 06d, 14e.
- Formularze czynności: podsumowanie → wybór (radio) → ramka ostrzeżenia → „… – potwierdź Face ID” → „Anuluj” (12z, 12q, 12v, 14c, 06b).
- Dane rodziny spójne: daty urodzenia i PESEL dzieci zgodne z wiekiem (Antoni 12, Zofia 6, Jan 3), adres, tablica WX 4521K, OC do 29.10.2026, mandat 200 zł do 19.10, podatek do 16.11.2026 (15.11 wypada w niedzielę).

### Problemy
| Pr. | Ekran | Problem | Propozycja |
|---|---|---|---|
| P1 | 17 Podatki `55:2051` vs 06 `53:672`, 06a, 06b | Wezwanie z US: „ulga termomodernizacyjna” vs „odliczenie darowizny”. | „odliczenie darowizny” wszędzie. |
| P2 | Profil `53:981` vs KDR `42:98`, mDowód | PESEL Marty: `91074127765` vs `91071427765`. | `91071427765`, zamaskowany. |
| P2 | Dokumenty `54:1171` | „4 dokumenty”, a na liście 5 (z Paszportem w „Pozostałe”). | „5 dokumentów” albo nie liczyć. |
| P2 | Logowanie, 22, 08, 08b, Dialog ICE `535:4856` | ICE: „ICE / dane alarmowe”, „Kontakt w nagłych wypadkach (ICE)”, „Informacje alarmowe (ICE)”, „ICE · informacje alarmowe”, „Kontakt i dane alarmowe”. | Jedna nazwa: „Informacje alarmowe (ICE)”, na kaflu „ICE · informacje alarmowe”. |
| P2 | Pulpit vs 13 `55:1438`, 15 | „Przegląd samochodu” vs „Badanie techniczne”; „OC samochodu” / „OC Toyoty” / „Koniec OC Toyoty”. | „Badanie techniczne” (termin urzędowy) z podpisem „przegląd”; „OC Toyoty” wszędzie. |
| P2 | Dokumenty vs 13 / galeria | „Moje pojazdy” vs „Mój pojazd”. | „Mój pojazd” (jest jeden) albo „Pojazdy”. |
| P2 | BLIK `103:3402`, Mandaty, 03a, Podatki vs 12z, 06b, 08b | „Anuluj” / „Inna metoda” / „To nie ja – anuluj” szare na szarym tle, a „Anuluj” w formularzach jasnoniebieskie; „Szczegóły polisy” jako szara pigułka. | Jeden styl drugorzędny (jasnoniebieski) i jeden „cichy” (tekst); szary tylko dla wyłączonych. |
| P2 | okna Face ID (aplikacja vs nakładki przed logowaniem) | Kolor ikony (niebieska vs zielona), tytuł („Potwierdź Face ID” vs „Face ID”), obecność „Użyj kodu PIN”. | Jeden komponent (top 10). |
| P2 | Pulpit, Mandaty, PESEL, BLIK, Wszystkie sprawy | Aktywna zakładka „Usługi” po wejściu z Pulpitu; Skrzynka, Powiadomienia, Profil, asystent – brak aktywnej. | Jedna reguła (top 9). |
| P2 | Profil `53:981`, KDR `42:98`, 15 `55:1742` | Maskowanie danych tylko na mDowodzie i Paszporcie; Profil, KDR i Wszystkie sprawy pokazują pełne numery. | Maskowanie wszędzie, odsłanianie tylko świadome. |
| P3 | Profil `53:981` | Ikona kłódki dla „Szybki dostęp bez logowania” i „Co widzi asystent”. | Dla asystenta ikona asystenta (iskra) albo oko. |
| P3 | Więcej `54:1567` | „Pomoc i kontakt” z ikoną asystenta; „Edytuj ekran przed logowaniem” jako podpis pozycji „Szybki dostęp bez logowania”, a tytuł edytora to „Ekran przed logowaniem”. | Pozycja „Ekran przed logowaniem”, podpis „KDR, 112, ICE”. |
| P3 | 12w `369:4640`, 12s `381:5172` | „Sprawdź zastrzeżenie PESEL” (tekst) vs nazwa warstwy/scenariusz „Zastrzeż też numer PESEL”. | Bez wpływu na użytkownika; ujednolicić warstwy dla testów. |
| P3 | ekrany asystenta | Brak ikony asystenta w nagłówku (świadome) – ale przez to nagłówek „skacze” (3 zamiast 4 ikon). | Zostawić ikonę w stanie aktywnym zamiast ją usuwać. |

---

## Tabela wszystkich problemów

| ID | Część | Pr. | Ekran (node-id) | Problem | Propozycja |
|---|---|---|---|---|---|
| 1 | UX | P1 | 05a `179:4473`, 05x `292:4283`, 05b `179:4607`, 05c `179:4754` | Zbiorcze unieważnienie dowodu domyślnie zaznaczone, bez ostrzeżenia; mylące „Zastrzegasz 3 dokumenty” i „nie da się ich już użyć” | Odznaczone domyślnie, ramka „Tego nie da się cofnąć”, precyzyjne etykiety |
| 2 | Spójność | P1 | 17 Podatki `55:2051` | „ulga termomodernizacyjna” vs „odliczenie darowizny” w Skrzynce i odpowiedzi | Ujednolicić do darowizny |
| 3 | Funkcjonalność | P1 | 10 Usługi `54:1364` | Kategorie = skróty do jednego ekranu; brak kluczowych usług | Listy usług w kategoriach |
| 4 | UX | P1 | 12v `475:4627`, 12t `475:4718` | Face ID vs „profil zaufany”; terminy 30 dni do weryfikacji | Jedno zdanie o podpisie; weryfikacja na gov.pl |
| 5 | UX | P1 | 19 `63:1761`, 13b `92:3331` | Wygasanie punktów karnych po roku – do weryfikacji | `weryfikator-faktow` (isap) |
| 6 | UI / iOS | P1 | wiele; 17 `55:2051`, 14 `55:1593`, Logowanie `17:185`, 20 `66:1898`, 08 `53:981` | Cele dotyku < 44 pt | Przyciski 44–50 px, hotspoty 44 |
| 7 | UI | P1 | cała aplikacja | 14 różnych wysokości przycisków | Dwa rozmiary w jednym komponencie |
| 8 | UX | P2 | Logowanie `17:185` | Imię, zdjęcie, liczba pism i termin widoczne przed logowaniem | Bez danych przed logowaniem (opt‑in) |
| 9 | Spójność | P2 | 08 Profil `53:981`, 02 KDR `42:98`, 15 `55:1742` | Pełne PESEL i numer dowodu mimo „Ukrywaj dane” | Maskowanie wszędzie |
| 10 | Spójność | P2 | 08 Profil `53:981` | PESEL 91074127765 (niepoprawny) vs 91071427765 | Poprawić |
| 11 | Spójność | P2 | 09 Dokumenty `54:1171` | „4 dokumenty” przy 5 pozycjach | „5 dokumentów” |
| 12 | Spójność | P2 | Logowanie, 22 `117:3839`, 08 `53:981`, 08b `537:4927`, Dialog ICE `535:4856` | ICE pod 4–5 nazwami | „Informacje alarmowe (ICE)” |
| 13 | Spójność | P2 | Pulpit `6:121`, 13 `55:1438`, 15 `55:1742` | Przegląd vs badanie techniczne; warianty nazwy OC | Jeden termin |
| 14 | Spójność | P2 | 09 `54:1171`, 13 `55:1438` | „Moje pojazdy” vs „Mój pojazd” | „Mój pojazd” |
| 15 | Funkcjonalność | P2 | Pulpit, 15, 07, 11c, 05l | Pięć list spraw, różne zestawy; „Wszystkie sprawy” pomija pismo i receptę | Jeden ekran „Sprawy” z zakładkami |
| 16 | UX | P2 | 22 `117:3839` | Edytor po Face ID z pełnym nagłówkiem i paskiem zakładek | Arkusz modalny |
| 17 | UX | P2 | 12t `475:4718`, 12n `476:4860` | „Wstecz” ignoruje drogę wejścia | BACK |
| 18 | Spójność | P2 | 13b, 21, 14, 15; 06, 07, 08, 05* | Aktywna zakładka niezgodna z drogą wejścia / brak | Jedna reguła |
| 19 | UX / Spójność | P2 | okna Face ID w aplikacji; nakładki `537:5126`–`537:5198` | Brak „Użyj kodu PIN”, różna ikona i tytuł | Jeden komponent |
| 20 | UX | P2 | 03a `103:3802` | Logowanie do e-Urzędu bez Face ID | Dodać Face ID |
| 21 | UX | P2 | 20 `66:1898` | Brak „Anuluj” w edycji pulpitu | „Anuluj” + „Gotowe” |
| 22 | UX | P2 | 14 `55:1593`, 14b `179:4065` | Przełącznik dubluje przycisk, sugeruje proste cofnięcie | Status + przycisk |
| 23 | UX | P2 | 05j `332:4391` | „w sobotę masz wolne” – dostęp do kalendarza nieujawniony | Usunąć albo przełącznik w 08a |
| 24 | UX | P2 | 06a `372:5545`, 06b `372:5002` | Kto znajduje potwierdzenie przelewu – sprzeczność | Asystent proponuje, człowiek zatwierdza |
| 25 | UX | P2 | 11 Więcej `54:1567` | Pomoc = tylko asystent | Infolinia, formularz, FAQ |
| 26 | UX | P2 | 20g `74:2942`, 20f `74:2716` | Za dużo ustawień | 4–5 ustawień, reszta z iOS |
| 27 | UI | P2 | cała aplikacja | 30% tekstów 11 px; licznik 6,8 px; miniatury 8 px | Podpisy ≥ 13 px, licznik ≥ 11 px |
| 28 | UI | P2 | Pulpit, 13b, 05l, 05k, 24 | Zielone teksty 3,6–4,3:1 | Ciemniejszy zielony |
| 29 | UI | P2 | 08a `332:4620`, 08 `53:981` | Czerwony na różowym 4,38:1 | Ciemniejszy czerwony |
| 30 | iOS | P2 | cała aplikacja, 20g `74:2942` | Brak Dynamic Type, własne ustawienia tekstu/kontrastu/motywu | Ustawienia systemowe |
| 31 | iOS | P2 | 08 `53:981`, 22 `117:3839` | Przełączniki 42×24 i 44×26 | 51×31 |
| 32 | iOS | P2 | okna Face ID | Symulacja „Dotknij ikony” | Opisać jako symulację; rezerwa PIN |
| 33 | Funkcjonalność | P2 | 16 `55:1888`, 10 `54:1364` | Licznik Zdrowie 1 vs Recepty 2 | Jedna reguła liczenia |
| 34 | Funkcjonalność | P2 | 20h `82:3004`, 20f `74:2716` | „Przypnij przed zalogowaniem” dla każdego widżetu – sprzeczne z decyzją | Usunąć / tylko KDR |
| 35 | Funkcjonalność | P2 | 19 `63:1761` | Brak „Zgłoś utratę” prawa jazdy | Dodać albo wyjaśnić |
| 36 | Spójność | P2 | 21 `103:3402`, 13b, 03a, 17, 13 | Szare przyciski drugorzędne vs jasnoniebieskie | Jeden styl |
| 37 | UX | P3 | 05g, 05, 22 | „Zgubiłam portfel” w formie żeńskiej | „Zgubiony portfel” |
| 38 | UX | P3 | 20h `82:3004` | Chipy rozmiaru nad innym widżetem | Rozmiar w podmenu |
| 39 | UX | P3 | 12u `475:4799` | „Wstecz” bez reakcji | BACK |
| 40 | UI | P3 | 05g `331:4391`, 11b `324:4408`, 08 | Ikony ostrzeżeń i strzałki < 3:1 | Ciemniejsze kolory |
| 41 | UI | P3 | 20d `67:2562` | Szare rozmiary 4,48:1, niejasny stan „+” | Ciemniejszy szary, podpis „nie mieści się” |
| 42 | UI | P3 | 07 `53:816` | Kwota „210 / zł” łamie się | Kwota w podpisie |
| 43 | UI | P3 | 20-0 `291:4737` | „szary minus”, a minus czarny | Poprawić tekst |
| 44 | UI | P3 | 22 `117:3839` | Sekcja „Tylko po zalogowaniu” ucięta | Przewijanie / usunąć |
| 45 | iOS | P3 | ekrany 2. poziomu | „‹” bez nazwy poprzedniego ekranu | „‹ Dokumenty” |
| 46 | iOS | P3 | nagłówek | 4 ikony globalne w pasku nawigacji | Rozważyć połączenie skrzynki i powiadomień |
| 47 | iOS | P3 | 20g `74:2942` | Wypełniony „Gotowe” w arkuszu | Tekstowy przycisk |
| 48 | iOS | P3 | cała aplikacja | Inter zamiast SF Pro | Wskazać style systemowe w specyfikacji |
| 49 | iOS | P3 | toasty | Komunikaty znikające | Dostępność VoiceOver, ważne – do zamknięcia |
| 50 | Funkcjonalność | P3 | 09 `54:1171` | Pojazdy i punkty karne na liście dokumentów | Rozdzielić dokumenty i dane z rejestrów |
| 51 | Funkcjonalność | P3 | 60:1708, 18b `64:1924` | Długa etykieta podpisu kwalifikowanego | „Podpisz dokument” |
| 52 | Funkcjonalność | P3 | 01s `203:4348` | Szkic uproszczonego pulpitu bez roli | Usunąć albo rozwinąć „Prosty widok” |
| 53 | Spójność | P3 | 08 `53:981` | Ta sama ikona kłódki dla dwóch pozycji | Inna ikona asystenta |
| 54 | Spójność | P3 | 11 `54:1567` | „Szybki dostęp bez logowania” vs „Ekran przed logowaniem” | Jedna nazwa |
| 55 | Spójność | P3 | 12w `369:4640`, 12s `381:5172` | Tekst przycisku ≠ nazwa warstwy | Ujednolicić warstwy |
| 56 | Spójność | P3 | ekrany asystenta | Nagłówek bez ikony asystenta „skacze” | Ikona w stanie aktywnym |
