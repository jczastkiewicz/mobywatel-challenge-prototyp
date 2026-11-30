# mObywatel Challenge: baza regresji prototypu

**Stan na:** 28.11.2026 · 108 ekranów, 2772 interakcje, 96 scenariuszy
**Prototyp:** [mObywatel Challenge – prototyp (Figma)](https://www.figma.com/proto/BTUst7z9ztEXJW0dQlOt9n/mObywatel-Challenge-%E2%80%93-prototyp?node-id=17-185&starting-point-node-id=17%3A185)
**Cel:** zapis tego, jak prototyp działa dziś, żeby po kolejnych zmianach dało się sprawdzić, czy nic się nie zepsuło.

## 1. Jak z tego korzystać

Baza ma dwie części:

1. **Scenariusze (sekcja 3):** 96 ścieżek (R, N, A, S, E), każda z oczekiwanym ekranem po każdym kroku; dane dla testów w `docs/scenariusze.json`. Po zmianach trzeba je przejść ponownie (statycznie skryptem, na żywo w przeglądarce).
2. **Odcisk każdego ekranu (sekcja 5):** liczba interakcji oraz skróty (hashe) połączeń i tekstów. Pełny zapis połączeń każdego ekranu jest zapisany w samym pliku Figmy (dane wtyczki, przestrzeń `regresja`), więc porównanie „przed i po” da się zrobić automatycznie i dostać listę różnic.

Wystarczy poprosić: „porównaj prototyp z bazą regresji”. Porównanie obejmuje też kontrolę tytułów i podtytułów (T1). Wynik pokaże, które ekrany mają inne połączenia, inne teksty albo zniknęły.

## 2. Wskaźniki ogólne

| Wskaźnik | Wartość |
|---|---|
| Ekrany telefonu | 108 |
| Nakładki (komunikaty, okna 112, ICE, wylogowania i usunięcia historii, przypomnienie, kalendarz, 5 nakładek Face ID) | 25 (w tym arkusz wyboru „Kod QR” i okno „Lista do plecaka”, 27.11.2026; + niepodłączona plansza podglądu wariantów nawigacji) |
| Interakcje (wpisy w bazie) | 2772 (w tym obszary dotyku 44 px i obszary „Tło – zamknij” wokół okien) |
| Zepsute połączenia (cel nie istnieje) | 0 |
| Ekrany nieosiągalne od logowania | 0 |
| Ślepe zaułki | 0 |
| Punkty startowe | 1 (Logowanie, 17:185) |
| Wejście do edycji pulpitu | tylko Konto (awatar) → „Edytuj pulpit” (ołówek w nagłówku pulpitu usunięty 15.11.2026) |
| Nawigacja (16.11.2026) | nagłówek: orzeł, „Zapytaj asystenta”, awatar → Konto; pasek: komponent „Pasek nawigacji” 629:5333 – Pulpit · Dokumenty · Kod QR · Usługi · Sprawy |

### Zmienne (kolekcja „Prototyp”) i wartości początkowe

| Zmienna | Start | Co steruje |
|---|---|---|
| pulpit/mDowod | true | widoczność widżetu mDowód |
| pulpit/KDR | true | widoczność widżetu KDR |
| pulpit/DoZrobienia | true | widoczność widżetu „Do zrobienia” |
| pulpit/SkanujQR | true | widoczność widżetu „Skanuj kod QR” |
| pulpit/Recepty | true | widoczność widżetu Recepty |
| logowanie/bilet | false | bilet na ekranie logowania |
| logowanie/bezBiletu | true | odwrotność biletu (kafel „Zgubiłam portfel”, wiersz „Można dodać”) |
| logowanie/szybki | true | szybki dostęp na ekranie logowania |
| logowanie/szybkiOff | false | odwrotność szybkiego dostępu |
| sprawy/mandatDoZaplaty | true | mandat w Do zrobienia, Powiadomieniach, Terminach, przeglądzie asystenta, licznik „1” na kafelku Pojazdy w Usługach |
| sprawy/mandatZaplacony | false | stan „Opłacono” na ekranie Mandaty |
| pesel/niezastrzezony | true | pozycja PESEL w Do zrobienia, stan na ekranie 14 |
| dowod/wazny | true | „Ważny do…” w Dokumentach, status „Dokument ważny” na mDowodzie |
| dowod/uniewazniony | false | odznaka „Unieważniony 18.10.2026” na widżecie mDowód (14 ekranów pulpitu), wpis w Dokumentach, status na mDowodzie |
| paszport/wazny | true | status paszportu w Dokumentach i na ekranie Paszport |
| paszport/uniewazniony | false | „unieważniony 18.10.2026” w Dokumentach, status „Paszport unieważniony” |
| asystent/dokumenty, pojazdy, mandaty, sprawy, nieruchomosci (+Off) | true | przełączniki w „Co widzi asystent” |
| asystent/zdrowie, lokalizacja (+Off) | false | przełączniki w „Co widzi asystent” |
| kw/powiadomienia (+Off) | true | przełącznik powiadomień w księdze wieczystej |
| profil/faceid, profil/ukrywaj (+Off) | true | przełączniki w Profilu |
| skaner/latarka (+Off) | false | latarka w skanerach kodów (03, 03x, 18b) |
| stan/kdr/glowny, tomasz, antoni, zofia, jan | glowny=true | który kod widać na KDR (zmiana bez dopisywania historii) |
| stan/recepty/lista, amoksiklav, letrox | lista=true | który kod recepty jest rozwinięty |
| logowanie/imie, logowanie/imieOff | false / true | powitanie na Logowaniu: „Dzień dobry” (domyślnie) albo „Cześć, Marto” po włączeniu „Pokazuj imię w powitaniu” w edytorze 22/22c |
| usl/szukaj, usl/szukajOff | false / true | wyszukiwanie w Usługach (przykład „mandat”): pole pokazuje wpisany tekst i ✕, zamiast sekcji lista wyników; ✕ czyści (bez kroku w historii); zakładka „Usługi” w pasku nawigacji też je czyści |
| usl/zWiersza | false | czy „Zgubiony portfel” otwarto z listy Usług (wtedy „Wstecz” wraca do Usług, a po Face ID – do Pulpitu) |
| stan/mdowod/ukryte, odsloniete | ukryte=true | suwak odsłaniania danych na mDowodzie |
| stan/kodqr/tozsamosc, pelnoletnosc, prawojazdy | tozsamosc=true | zakres danych w „Pokaż kod QR” |
| pesel/cofniete, pesel/zastrzezonoDzis | false | wpisy w historii PESEL (cofnięcie zastrzeżenia, zastrzeżenie dziś) |
| stan/paszport/ukryte, odsloniete | ukryte=true | suwak odsłaniania danych paszportu |
| skaner/recznie (+Off) | false | „Kod wpisano ręcznie” zamiast „Kod zeskanowano” |
| pismo/wyslane, pismo/niewyslane | false / true | stan pisma z US po wysłaniu odpowiedzi (06, 06x, 07, 11c); ustawiane w 06c |
| stan/radio/dowod/0–2, paszport/0–2 | 0=true | wybrany powód utraty w 12z i 12q |
| stan/radio/pesel/0–1 | 0=true | cofnięcie PESEL do daty / bezterminowo (14c → teksty 14d, 14e, historia 14) |
| stan/radio/odpis/0–1 | 0=true | odpis zwykły / zupełny w 24b |
| zp/dowod, zp/prawo, zp/pesel (+ …Off) | true / false | zaznaczenia w „Zgubiłam portfel” (05a, 05x); sterują tekstami Face ID (05b), wynikiem (05c) i tym, co faktycznie zostaje unieważnione/zastrzeżone; nie zerują się przy wejściu |
| ice/blokada (+Off) | true / false | ICE widoczne na ekranie blokady telefonu: przełącznik w 08b, karta na podglądzie 08f (po wyłączeniu – komunikat „ICE nie jest widoczne…”) |
| stan/radio/szkolenie/0–2 | 0=true | wybrany termin szkolenia obronnego w 05j; podpis w 05m i karta w 05k zależą od wyboru |
| dowod/wniosek, dowod/wniosekOff | false / true | złożony wniosek o nowy dowód (12w, mDowód, 05c, 11c); ustawiane w 12u |
| stan/radio/urzad/0–2 | 0=true | urząd w 12v (Mokotów / Śródmieście / inny) – teksty w 12t i 11c |
| paszport/wizyta, paszport/wizytaOff | false / true | zarezerwowana wizyta po paszport (12s, 11c); ustawiane w 12o |
| stan/radio/punkt/0–2, stan/radio/termin/0–2 | 0=true | punkt paszportowy i termin w 12o – teksty w 12n i 11c |
| logowanie/kdr (+Off), logowanie/ice (+Off) | true / false | KDR i kontakt ICE na ekranie logowania (edytor 22, 22c) |
| logowanie/portfel (+Off), logowanie/skan (+Off) | false / true | kafle „Zgubiłam portfel” i „Skanuj QR” (do dodania zamiast ICE) |
| logowanie/ice (+Off) | true | kafel ICE obok 112 – domyślny (decyzja autora 15.11.2026) |
| edycja/usunieto/mDowod, KDR, DoZrobienia, SkanujQR, Recepty | false | pasek „Usunięto widżet … · Cofnij” w edycji pulpitu (ostatnio usunięty; Cofnij, kolejne usunięcie i Gotowe go chowają) |
| pulpit/rzadGornyPokaz, pulpit/rzadDolnyPokaz | true / true | rząd mDowód+KDR i rząd Punkty karne+Recepty: OR widoczności ich widżetów (CONDITIONAL przy usunięciu, cofnięciu, dodaniu) – pusty rząd się zwija |
| sprawy/licznik (tekst), sprawy/licznikPokaz | "3" / true | licznik na zakładce Sprawy: liczba spraw wymagających reakcji (mandat, pismo, PESEL), przeliczana akcją CONDITIONAL przy każdej zmianie tych stanów |
| stan/sprawy/doZrobienia, wToku, pisma, zakonczone | true/false/false/false | segmenty ekranu Sprawy (55:1742): Do zrobienia, W toku, Pisma, Historia (zmienna `zakonczone` steruje Historią) |
| dowod/doWniosku, paszport/doWizyty | false | wiersz „złóż wniosek / umów wizytę” w Sprawach – prawda po unieważnieniu, fałsz po złożeniu wniosku / rezerwacji |
| sprawy/wTokuPuste, sprawy/wTokuPustePokaz | true / false | pusty stan „Nie masz spraw w toku” (ustawiane na false przy wniosku, wizycie, wysłaniu pisma; pochodna AND z zakładką) |
| logowanie/kdrPokaz, logowanie/notkaKafel | true | pochodne (akcja warunkowa AND): karta KDR = szybki dostęp i KDR; napis o jednym miejscu = szybki dostęp i zajęte miejsce |
| logowanie/kafel (+Off) | true | miejsce obok 112 zajęte (jeden kafel: ICE domyślnie, albo Skanuj QR, bilet, portfel); „+” aktywne tylko przy wolnym miejscu |
| (nieużywane) logowanie/wszystkoDodane, logowanie/rzad2 | – | zastąpione zmienną logowanie/kafel – zamiast pustej sekcji „Można dodać” napis „Wszystko jest już na ekranie logowania” (akcja warunkowa AND na każdym „+” i „–”) |
| pesel/zastrzezony | false | stan „zastrzeżony” na ekranie 14, wpis „Zastrzeżenie w aplikacji 18.10.2026” w historii, pozycja „Prawo jazdy” w Do zrobienia |

## 3. Scenariusze regresji

Stan na 28.11.2026: **96 scenariuszy** (ostatnio dodane: E59–E63 – kolejność „Do zrobienia”, podpowiedź „Zgubiłam portfel”, arkusz Kod QR, lista do plecaka, mapa schronienia) – R19 i R23 były opisane tylko tutaj, od 26.11 są też w `docs/scenariusze.json`; E58 (status spraw u asystenta po opłaceniu mandatu) dodany 26.11. Statycznie (skrypt `narzedzia/figma/scenariusze-statycznie.js`): 86 z 88 w przeglądzie 25.11 – E42 (nowa nazwa przycisku w 05a) i E52 (krok „Wstecz” pod nakładką bez pola `ekran`) poprawione w danych i sprawdzone ponownie (OK); 26.11 R19 i R23 OK. Krok z polem `przesuniecie` (R23) to klik o tyle pt pod środkiem napisu – skrypt statyczny szuka wtedy najwyżej leżącego klikalnego elementu w tym punkcie, z uwzględnieniem ramek przycinających (tak jak odtwarzacz). Ostatni pełny test na żywo: 17.11.2026, 78 z 78; później scenariusze nowe i zmienione testowane na żywo w trybie szybkim (ostatnio 25.11: 19 z 19). Wynik z 14.11.2026: 17 z 17 plus N1–N7. W nawiasach identyfikatory ekranów widoczne w adresie prototypu (`node-id`).

| # | Scenariusz | Kroki i oczekiwany ekran | Wynik |
|---|---|---|---|
| R1 | Kod KDR przed logowaniem | Logowanie (17-185) → dotknij kodu QR → kod powiększony bez imienia i PESEL (76-2905) → „Zamknij” → Logowanie | ✅ |
| R2 | Logowanie | „Zaloguj się” → Pulpit (6-121) | ✅ |
| R3 | „Wstecz” z usługi | Usługi (54-1364) → Podatki i opłaty (55-2051) → „Wstecz” → Usługi | ✅ |
| R4 | „Wstecz” z historii spraw | Sprawy (55-1742) → Historia → „Sprawdzono Twój PESEL” → PESEL (55-1593) → „Wstecz” → Sprawy | zmieniony 16.11 |
| R5 | Dokumenty | Dokumenty (54-1171) → kolejno mDowód (54-1785), mPrawo jazdy (63-1761), KDR (42-98), Moje pojazdy (55-1438), Paszport (292-4382); po każdym „Wstecz” → Dokumenty | ✅ |
| R6 | Awatar | Awatar → Konto (53-981) → awatar ponownie → poprzedni ekran | ✅ |
| R7 | Orzełek | Orzełek z dowolnego ekranu → Pulpit (6-121) | ✅ |
| R8 | Asystent – pisanie | Asystent (53-542) → pole wiadomości → klawiatura (292-4596) → „wyślij” → odpowiedź (292-4521) | ✅ |
| R9 | Usunięcie widżetu | Ołówek → podpowiedź (291-4737) → „Rozumiem” → Edycja (66-1898) → „–” na mDowodzie → komunikat „Usunięto widżet mDowód” → „Gotowe” → Pulpit bez mDowodu; Usługi → Pulpit: nadal bez mDowodu | ✅ |
| R10 | Przywrócenie widżetu | Ołówek → „Rozumiem” → „+” → galeria (67-2562) → „+” przy mDowodzie → Edycja z mDowodem → „Gotowe” → Pulpit z mDowodem | ✅ |
| R11 | Bilet przed logowaniem | Konto (53-981) → „Ekran przed logowaniem” (117-4227) → „+” przy bilecie → „Gotowe” → Konto → „Wyloguj się” → okno „Wylogować się?” → „Wyloguj” → Logowanie z biletem „IC 5302 · 7:15 / Wagon 5, m. 43” obok 112, zamiast „Zgubiłam portfel”; tekst biletu się mieści | ✅ |
| R12 | Wyłączenie szybkiego dostępu | Logowanie → ołówek → Face ID (117-4421) → po ok. 1,4 s edytor (117-3839) → przełącznik → żółta informacja „Wyłączone…” → „Gotowe” → Logowanie tylko z „Szybki dostęp jest wyłączony”, 112 i „Zaloguj się” | ✅ |
| R13 | Płatność mandatu | Pulpit → „Zapłać” przy mandacie → BLIK (103-3402) → „Zapłać 200,00 zł” → Zapłacono (103-3307) → „Wróć do pulpitu” → Pulpit | ✅ |
| R14 | Logowanie kodem QR | Kod QR w pasku → skaner (43-272) → celownik → Potwierdź logowanie (103-3802) → „Potwierdź logowanie” → Zalogowano (103-3717) | ✅ |
| R15 | KDR – kod członka rodziny | Pulpit → widżet KDR (42-98) → kafel Tomasza → kod Tomasza otwarty na miejscu, główny kod zasłonięty; „Powiększ” otwiera kod Tomasza (163-3811, tytuł „Kod KDR – Tomasz”) | ✅ |
| R16 | Recepta | Pulpit → widżet Recepty (43-440) → „Amoksiklav” → kod rozwija się na miejscu (zmienna, bez nowego ekranu) → powiększenie kodu (70-2680) → „Zamknij” = Wstecz → 43-440 | ✅ |
| R18 | Zastrzeżenie PESEL | Pulpit → „Zastrzeż” → PESEL (55-1593) → „Zastrzeż PESEL teraz” → Face ID (179-3963) → po ok. 1,5 s PESEL zastrzeżony (179-4065), w historii wpis z 18.10.2026 → orzełek / „Wstecz” → Pulpit (6-121) bez pozycji o PESEL | ✅ |

**Nowe scenariusze (runda 4)**

| # | Scenariusz | Kroki i oczekiwany ekran | Wynik |
|---|---|---|---|
| N1 | Galeria stanów błędów | Konto → „O aplikacji” → Stany błędów (324-4408) | ✅ |
| N2 | Brak internetu | Stany błędów → „Brak internetu” → pulpit z komunikatem, „Do zrobienia” wyszarzone (324-3952) → „Spróbuj ponownie” → Pulpit | ✅ |
| N3 | Płatność odrzucona | Stany błędów → „Płatność odrzucona” (324-4093) → „Spróbuj ponownie” → BLIK (103-3402) | ✅ |
| N4 | Nieczytelny kod QR | Stany błędów → „Nieczytelny kod QR” (324-4177) → „Spróbuj ponownie” → skaner (43-272) | ✅ |
| N5 | Face ID nieudane | Stany błędów → „Face ID nie rozpoznało” (324-4254), ekran nie przechodzi sam dalej → „Użyj kodu PIN” → PESEL zastrzeżony (179-4065) | ✅ |
| N6 | Potwierdzenie wylogowania | Konto → „Wyloguj się” → okno → „Anuluj” zostaje w Koncie; ponownie → „Wyloguj” → Logowanie | ✅ |
| N7 | „Pokaż” w Do zrobienia | Pulpit → „Pokaż” przy szczepieniu → Zdrowie (55-1888) | ✅ |
**Asystent (runda 5, 15.11.2026)** – pole „Zapytaj asystenta” w nagłówku prowadzi do przeglądu dnia (05g), a nie do 05 Asystent (ten jest dostępny z Konto → Pomoc i kontakt).

| # | Scenariusz | Kroki i oczekiwany ekran | Wynik |
|---|---|---|---|
| A1 | Przegląd dnia | Nagłówek → asystent → przegląd (331-4391); „Zapłać” → BLIK, „Pokaż” → Mój pojazd / Zdrowie, każdy „Wstecz” wraca do przeglądu | ✅ |
| A2 | Baza wiedzy | Przegląd → „Co robić?” przy ostrzeżeniu → odpowiedź ze źródłem (331-4276); „Sprawdź, dokąd się ewakuować” → schronienie (331-4166) → „Wstecz” → baza wiedzy; dwie pozostałe pozycje → komunikat | ✅ |
| A3 | Schronienie | Baza wiedzy → „Najbliższe schronienie” → karta z mapą (331-4166); „Prowadź” → komunikat | ✅ |
| A4 | Szkolenie obronne | Przegląd → „Szkolenie obronne” (332-4391) → „Zapisz się – potwierdź Face ID” → okno Face ID (358-4418) → po dotknięciu ikony Face ID zapisano (332-4283) → „Wstecz” albo „Wróć do przeglądu” → przegląd (331-4391), bez powrotu do okna Face ID | ✅ |
| A5 | Status spraw | Przegląd → „Moje sprawy” (332-4499) → „Wszystkie sprawy” → 15 (55-1742) → „Wstecz” | ✅ |
| R21 | Księga wieczysta | Usługi → pozycja „Księga wieczysta” (sekcja Mieszkanie) → Księga wieczysta (346-4382); „Co robić?” → baza wiedzy asystenta (331-4276); „Wstecz” ×2 → Usługi; przegląd asystenta → „Zobacz” przy nowości → Księga wieczysta | ✅ |
| R20 | Zastrzeżony PESEL nie wraca | Pulpit → „Zastrzeż” → „Zastrzeż PESEL teraz” → Face ID → „Wstecz” → pulpit bez pozycji PESEL, z pozycją „Prawo jazdy”; potem „Zapłać” mandat → BLIK → „Wróć do pulpitu” → nadal bez PESEL i bez mandatu (zmienne pesel/niezastrzezony, pesel/zastrzezony; osobny ekran 01b usunięty) | ✅ |
| R19 | Opłacony mandat znika | Pulpit → „Zapłać” przy mandacie → BLIK → „Zapłać 200,00 zł” → „Wróć do pulpitu” → w „Do zrobienia” nie ma mandatu; brak go też w Powiadomieniach, Wszystkich sprawach i przeglądzie asystenta; ekran Mandaty pokazuje „Opłacono” (zmienne sprawy/mandatDoZaplaty, sprawy/mandatZaplacony). W danych testów od 26.11.2026: pulpit „✓ Opłacono” → przegląd asystenta bez „Mandat 200 zł” → Sprawy bez „Mandat do zapłaty”, w Historii „Mandat opłacony” → widżet Punkty karne → Mandaty „Opłacono”, bez „Zapłać BLIK” (Powiadomienia to dziś segment Historia w Sprawach) | ✅ |
| A6 | Co widzi asystent | Pigułka „polski model PLLuM” na ekranie asystenta → 08a (332-4620); Profil → „Co widzi asystent” → 08a | ✅ |

**Test dokładny (runda 6, 15.11.2026, wieczór)**

| # | Scenariusz | Kroki i oczekiwany ekran | Wynik |
|---|---|---|---|
| R22 | Stan łączony | Zaloguj → zastrzeż PESEL → orzełek → zapłać mandat → „Wróć do pulpitu” (bez PESEL i mandatu) → Usługi (Pojazdy bez licznika) → Mieszkanie → KW → „Co robić?” → „Sprawdź, dokąd się ewakuować” → „Wstecz” ×2 → KW → awatar (Konto) → „Ekran przed logowaniem” → „+” bilet → „Gotowe” → Konto → „Wyloguj” → Logowanie z biletem | ✅ |
| T1 | Tytuły i podtytuły (automatycznie) | Każdy tytuł ekranu, nagłówek ≥ 17 px i podtytuł: nie wystaje poza ekran (margines 8 px) ani poza swój kontener, nie nachodzi na sąsiadów w wierszu, tytuł ekranu mieści się w jednej linii (wysokość ≤ 1,6 wysokości linii). Wynik 15.11.2026: 510 tekstów, 0 błędów | ✅ |
| R23 | Małe linki z obszarem 44 px | Kliknięcie ok. 8 px pod „Zobacz szczegóły” (Logowanie), „Użyj kodu PIN”, „Wszystkie sprawy ›” (dawniej „Wszystkie sprawy · +3”) trafia w cel. W danych testów od 26.11.2026 (pole `przesuniecie: 8`): Stany błędów → „Face ID nie rozpoznało” → 8 pt pod „Użyj kodu PIN” (179-4065) → Konto → „Wyloguj się” → 8 pt pod „Wyloguj” w oknie (17-185) → 8 pt pod „Zobacz szczegóły” (nakładka 537-5174) → „Anuluj” → „Zaloguj się” → 8 pt pod „Wszystkie sprawy ›” (55-1742) | ✅ |

**Nowe ekrany (runda 7, 15.11.2026, popołudnie)** – 14 ekranów w miejsce komunikatów „poza prototypem”.

| # | Scenariusz | Kroki i oczekiwany ekran | Wynik |
|---|---|---|---|
| E1 | Utrata dowodu | mDowód (54-1785) → „Zastrzeż dokument” → Zgłoś utratę (369-4501); „Anuluj” → mDowód; ponownie → „Unieważnij – potwierdź Face ID” → okno Face ID (369-4771) → po dotknięciu ikony Face ID wynik (369-4640); „Wstecz” → Dokumenty (bez powrotu do Face ID); „Zastrzeż też numer PESEL” → 14 | ✅ |
| E2 | Odpowiedź na pismo | Sprawy → Pisma → „Wyjaśnij pismo” → asystent (372-5545) → „Przygotuję odpowiedź” → formularz (372-5002) → „Wyślij – potwierdź Face ID” → Face ID (372-5312) → wysłano (372-5143) → „Wstecz” → Sprawy (Pisma); „Odpowiedz” w Pismach → formularz | ✅ |
| E3 | Księga wieczysta – treść i odpis | KW (346-4382) → dowolny dział → Treść księgi (368-4465) → „Wstecz”; „Pobierz odpis” → Zamów odpis (372-4742) → „Wstecz” | ✅ |
| E4 | Szybkie sprawy asystenta | Asystent (53-542) → „Miałam stłuczkę” (370-4767), „Urodziło nam się dziecko” (370-4909), „Dziwny SMS” (370-4625) → „Zastrzeż PESEL” → 14; to samo z 6 innych ekranów asystenta | ✅ |
| E5 | Sprawy – segmenty | Pasek „Sprawy” → Do zrobienia → „Odpowiedz na pismo z US” przełącza na Pisma (bez kroku w historii) → W toku (pusto) → Historia → Do zrobienia | zmieniony 16.11 |
| E6 | Bilet kolejowy | Logowanie z biletem → kafel biletu → Bilet kolejowy (369-5087), bez logowania → „Zamknij” → Logowanie | ✅ |
| E7 | Prawo jazdy w Do zrobienia | Po zastrzeżeniu PESEL: „Sprawdź” przy „Prawo jazdy” → mPrawo jazdy (63-1761) | ✅ |
| E8 | Unieważniony dowód zostaje zapamiętany | Zaloguj → Dokumenty → mDowód → „Zastrzeż dokument” → „Unieważnij – potwierdź Face ID” → wynik → Pulpit: na widżecie mDowód czerwona odznaka „Unieważniony 18.10.2026”; Dokumenty: „Unieważniony 18.10.2026”; mDowód: „Dokument unieważniony” | ✅ |
| E9 | Utrata paszportu | Dokumenty → Paszport → „Zastrzeż dokument” → Zgłoś utratę paszportu (381-5009) → Face ID (381-5088) → Paszport unieważniony (381-5172) → „Wstecz” → Dokumenty z „unieważniony 18.10.2026”; Paszport: „Paszport unieważniony” | ✅ |
| E10 | Dodaj dokument | Dokumenty → „Dodaj dokument” → 09a (381-5505): można dodać (4) i już w aplikacji (4) | ✅ |
| E11 | Inne miejsca schronienia | Schronienie (331-4166) → „Inne miejsca” → lista 3 miejsc (381-5363) → „Wstecz” → schronienie | ✅ |
| E12 | Potwierdź dane i zakres kodu | mDowód / Paszport → „Potwierdź dane” → Pokaż kod QR (64-1814); „Pełnoletność” → 18e (391-5160, bez zdjęcia i nazwiska); „Prawo jazdy” → 18f (391-5236); „Tożsamość” → 18a; układ nie skacze przy przełączaniu | ✅ |
| E13 | Kod zablokowany po unieważnieniu | Po E8 (dowód unieważniony): „Potwierdź dane” → zamiast kodu czerwone pole „Kod niedostępny”; tak samo w „Pełnoletność”; „Prawo jazdy” nadal pokazuje kod | ✅ |
| E14 | Przypomnienia | Asystent → „Przypomnij mi” → komunikat „Przypomnimy Ci przed terminem.”; zapis na szkolenie → „Dodaj do kalendarza” → „Dodano do kalendarza w telefonie.”; także „Przypomnij o odbiorze” (05l) i „Przypomnij mi o terminach” (05p) | ✅ |

| E15 | Przełączniki pamiętają stan | „Co widzi asystent” → wyłącz Dokumenty, włącz Zdrowie → Pulpit → awatar → Konto → wyłącz Face ID → „Co widzi asystent” – stan zachowany; w Koncie też | ✅ |
| E16 | Usunięcie historii rozmów | „Co widzi asystent” → „Usuń historię rozmów” → okno „Usunąć historię rozmów?” → „Usuń” → komunikat „Historia rozmów usunięta.”; „Anuluj” zamyka okno | ✅ |
| E17 | Latarka i kod ręczny | Skaner (43-272) → latarka (żółta po włączeniu, stan zachowany po powrocie) → „Wpisz kod ręcznie” → 03c (398-5341) → „Wróć do skanowania” / „Dalej” → Potwierdź logowanie (103-3802) | ✅ |
| E18 | Tryb edycji bez akcji | Edycja pulpitu → przyciski w „Do zrobienia” są wyszarzone; dotknięcie widżetu otwiera jego menu (20h), nie ekran sprawy | ✅ |

| E19 | Mandat po opłaceniu – wszędzie spójnie | Zapłać mandat → pulpit: wiersz „Mandat 200 zł / opłacony 18.10.2026 / ✓ Opłacono” (bez akcji, mieści się także z zastrzeżonym PESEL); Wszystkie sprawy: „7 spraw z terminem” (przed płatnością 8); mPrawo jazdy → „Historia wykroczeń” → Mandaty: „Opłacono”, bez „Zapłać BLIK” i „Inna metoda”; po wylogowaniu powitanie „najbliższy termin 29.10” | ✅ |
| E20 | Forma neutralna | Kod QR → Wpisz kod → Dalej → Potwierdź logowanie: „Potwierdzaj tylko kod zeskanowany przed chwilą z Twojego komputera…” | ✅ |

**Pełny test regresji agentem `tester-regresji` (15.11.2026, 14:00):** 54 z 54 scenariuszy zaliczonych, audyt czysty; po poprawkach powtórzone R13, R19, R20, R22, E17 oraz E19–E20 – zaliczone.

| S1 | Stany ekranu nie dopisują historii | Pulpit → KDR → kafle Tomasza i Antoniego (kod zmienia się na miejscu, adres bez zmian) → jedno „Wstecz” → Pulpit; Dokumenty → mDowód → suwak 2× → „Wstecz” → Dokumenty; Kod QR (skaner) → „Pokaż mój kod QR” → Pełnoletność → Prawo jazdy → „Zamknij” → skaner; Recepty → Amoksiklav → Letrox → powiększenie → „Zamknij” → Recepty (Letrox) → „Wstecz” → Pulpit; BLIK → „Anuluj” → ekran, z którego weszło się do płatności; KDR z Dokumentów/Usług → „Wstecz” wraca tam | ✅ |

| E21 | Cofnięcie zastrzeżenia PESEL | Zastrzeż PESEL → Sprawy › Historia → „PESEL zastrzeżony” → 14 → „Cofnij zastrzeżenie” → 14c (449-4506, do wybranej daty / bezterminowo) → Face ID (449-4810) → wynik (449-4642) → Wstecz → 14 niezastrzeżony; w historii „Cofnięcie zastrzeżenia” i „Zastrzeżenie w aplikacji”; pulpit znowu z PESEL | ✅ |
| E22 | Paszport – odsłanianie danych | Paszport → suwak → PESEL i EP 4471029 widoczne → suwak → ukryte; bez dopisywania historii | ✅ |
| E23 | Unieważniony dowód – wygląd | Po E8: mDowód przyszarzony, „Nowy dowód” zamiast „Zastrzeż dokument”; „Pokaż kod QR”: „kod niedostępny – dowód unieważniony”; paszport po unieważnieniu bez „Zastrzeż dokument” | ✅ |
| E24 | Kod wpisany ręcznie | Skaner → Wpisz kod → Dalej → „Kod wpisano ręcznie” | ✅ |
| E25 | Reset stanu po ponownym wejściu | KDR → Tomasz → Wstecz → KDR = główny kod; to samo Recepty i suwak mDowodu | ✅ |
| E26 | Potwierdź uprawnienia | mPrawo jazdy → „Potwierdź uprawnienia” → Pokaż kod QR w zakresie „Prawo jazdy” | ✅ (statycznie) |
| E31 | Wniosek o nowy dowód (po E1) | 12w → 12v (Śródmieście) → Face ID 12u → 12t (urząd, wizyta do 17.11) → Historia spraw → wiersz → 12t → Wstecz → 12w | ✅ |
| E32 | Wizyta po nowy paszport (po E9) | 12s → 12o (Bielany, pt. 23.10) → 12n → kalendarz → Wstecz → 12s | ✅ |
| E33 | Ekran przed logowaniem: KDR i ICE | ołówek → Face ID → „–” KDR, „+” ICE → Gotowe → logowanie z ICE, bez KDR; KDR+ICE+bilet mieszczą się nad „Zaloguj się” | ✅ |
| E36 | Edycja pulpitu – pasek „Cofnij” | usuń mDowód → pasek; od razu usuń Recepty → pasek „Recepty”; Cofnij → Recepty wracają; Gotowe → pulpit | nowy |
| E37 | Logowanie – Skanuj QR | kafel „Skanuj QR” → Face ID 00h (506-5227); Anuluj → logowanie; ikona → skaner 43-272; „Zgubiłam portfel” do dodania w edytorze | nowy |
| E38 | ICE – dialog | kafel „ICE · kontakt alarmowy” (bez imienia) → dialog: karta kontaktu z „Zadzwoń”, osobna karta danych medycznych, „Zamknij” | nowy |
| E39 | Konto – ICE (ołówek) | Konto → „Informacje alarmowe (ICE)” → 08b (kontakt, dane medyczne, kto widzi) → „Pokaż na ekranie przed logowaniem” / „Zapisz” | nowy |
| E40 | Face ID „Szczegóły” – PIN | nakładka 537:5174 → „Użyj kodu PIN” → Skrzynka 292-4201 | nowy |
| E41 | Konto – dane kontaktowe (ołówek) | jeden wiersz „Dane kontaktowe” (telefon i e-mail) → 08c → „Zapisz” | nowy |
| E43 | Sprawy po czynnościach | W toku: wniosek, odpowiedź na pismo; Historia: mandat opłacony; Do zrobienia bez mandatu i pisma | nowy |
| E46 | Usługi – jedna lista wszystkich usług | Usługi (54-1364): PESEL, Mandaty, KDR, Recepty, Księga wieczysta, Wniosek o nowy dowód, Zgubiony portfel, Pisma od urzędów – każdy wiersz otwiera swój ekran, „Wstecz” wraca do Usług (także ze Zgubionego portfela, flaga `usl/zWiersza`) | nowy 22.11 |
| E48 | Powitanie bez imienia | Logowanie: „Dzień dobry”, bez „Cześć, Marto” → Zaloguj → Konto → „Ekran przed logowaniem” → przełącznik „Pokazuj imię w powitaniu” → „Gotowe” → „Wyloguj się” → Logowanie z „Cześć, Marto”; ponowne wyłączenie → „Dzień dobry” | nowy 23.11 |
| E49 | Zgubiony portfel – klikalne pola wyboru | 05a/05x: 3 pola zaznaczone; odznaczenie prawa jazdy → Face ID: tylko dowód + PESEL → wynik bez wiersza prawa jazdy; same dowód / same PESEL; zero zaznaczeń → przycisk nieaktywny „Zaznacz, co zastrzec”; odznaczony dowód → brak ostrzeżenia; „Anuluj” zachowuje stan pól | nowy 23.11 ✅ (test na żywo) |
| E50 | Okna: podpis kwalifikowany, podgląd dokumentu, udostępnij numer KW | 18b „Jak to działa?” → okno → „Rozumiem”; 18c „Podgląd dokumentu” → okno → „Zamknij”; 24 „Udostępnij numer KW” → okno → „Kopiuj numer” → komunikat „Skopiowano numer księgi.” | nowy 23.11 ✅ (test na żywo) |
| E51 | Szkolenie obronne – wybór terminu | 05j radio (3 terminy, bez kroku w historii) → „Zapisz się – potwierdź Face ID” → 05m podpis „Zapis: <kurs>, <data>” → ikona → 05k karta wybranego kursu | nowy 23.11 ✅ (test na żywo) |
| E52 | Konto – Język i Upoważnienia | Konto → „Język” (08d: Polski wybrany, inne „wkrótce” → komunikat) → Wstecz; „Upoważnienia i pełnomocnictwa” (08e) → „Dodaj upoważnienie” → komunikat | nowy 23.11 (Język na żywo; krok „Wstecz” z polem `ekran` 915-5452 – statycznie OK 25.11) |
| E53 | Asystent – okna „Szczegóły kroku” | 05h (2 kroki), 05n (2), 05o (3), 05p (3): wiersz → okno ze szczegółami → „Rozumiem” zamyka; krok 3 w 05h → schronienie, krok 3 w 05n → PESEL bez zmian; okno „Zdjęcia i zgłoszenie szkody” (933-5522) bez listy kanałów („telefonicznie, online…”); przyciski „Rozumiem” we wszystkich 10 oknach 44 pt (26.11; test na żywo ✅) | nowy 24.11 ✅ (test na żywo; krok 3 w 05n prowadzi do 55-1593) |
| E54 | ICE na ekranie blokady – przełącznik i podgląd | Konto → „Informacje alarmowe (ICE)” (537-4927) → przełącznik „Pokaż na ekranie blokady telefonu” (domyślnie włączony) → „Zobacz podgląd ekranu blokady ›” → 08f (947-5507) z kartą ICE → „Zamknij podgląd” → 08b; przełącznik wył. → podgląd z komunikatem „ICE nie jest widoczne…”; wł. → karta; „Zadzwoń do Tomasza” → komunikat „poza prototypem” | nowy 24.11 ✅ (test na żywo; przycisk na karcie ma napis „Zadzwoń”, nazwa warstwy „Zadzwoń do Tomasza”) |
| E58 | Status spraw u asystenta po opłaceniu mandatu | Pulpit → „Zapytaj asystenta” → „Moje sprawy” (332-4499): „…mandat do 19.10…” → orzeł → „Zapłać” przy mandacie → „Zapłać 200,00 zł” → „Wróć do pulpitu” → asystent → „Moje sprawy” (podpowiedź wyżej, bo przegląd nie ma już mandatu): „Mandat opłacony. Do zrobienia: odpowiedź na pismo z US do 26.10…”, bez „mandat do 19.10” → „Sprawy” → 15 (55-1742). Dwie wersje wiadomości, widoczność ze zmiennych sprawy/mandatDoZaplaty i sprawy/mandatZaplacony | nowy 26.11 ✅ (test na żywo) |
| E59 | Pismo z US w Do zrobienia | Pulpit: „Do zrobienia” w kolejności Mandat 200 zł · Odpowiedz na pismo z US · OC Toyoty · Szczepienie Zofii · Zastrzeż numer PESEL → „Pokaż” przy piśmie → 15 (55-1742) z segmentem Pisma → asystent: w przeglądzie po mandacie „Odpowiedz na pismo z US” → „Pokaż” → 15, Pisma. W Sprawach 3 czerwone kropki (mandat, pismo, PESEL) = licznik 3, OC pomarańczowe, nad listą legenda kropek; te same 3 czerwone kropki w widżecie na pulpicie (od 27.11, sekcja 5zo). Po wysłaniu odpowiedzi (E2): na pulpicie „Podatek od nieruchomości” zamiast pisma, w przeglądzie „Szczepienie Zofii” | nowy 27.11 (symulacja S1, S5) ✅ (test na żywo) |
| E60 | Zgubiłam portfel z przeglądu dnia | Przegląd dnia (331-4391): podpowiedzi „Zgubiłam portfel” (pierwsza), „Moje sprawy”, „Szkolenie obronne” – wszystkie w całości, bez przewijania w bok → „Zgubiłam portfel” → 05a (179-4473) | nowy 27.11 (symulacja S2) ✅ (test na żywo) |
| E62 | Lista do plecaka | 05h (331-4276) → podpowiedź „Lista do plecaka” → okno (1207-5706), 9 pozycji → dotknięcie „Woda…” zaznacza (niebieskie pole z ptaszkiem), drugie odznacza → „Gotowe” zamyka; „Przygotuj plecak ewakuacyjny” → okno „Plecak ewakuacyjny” (933-5480) → „Otwórz listę do plecaka” → ta sama lista (zaznaczenia zostają) → „Gotowe”. Od 28.11: tło przyciemnione, okno 500 pt z przewijaną listą (widać 5–6 pozycji), dotknięcie karty nie zamyka, dotknięcie tła zamyka | nowy 27.11 ✅ (test na żywo 28.11) |
| E63 | Mapa schronienia (OSM) | 05h → „Sprawdź, dokąd się ewakuować” → 05i (331-4166): mapa z ulicami (Madalińskiego, al. Niepodległości, Kwiatowa), trasa, „Schronienie · 450 m”, „Twój adres”, „© OpenStreetMap contributors” → „Inne miejsca” → 05r → „Wstecz” | nowy 27.11 ✅ (test na żywo) |
| E61 | Kod QR – arkusz wyboru | Pulpit → „Kod QR” na pasku → arkusz (1197-5569) „Co chcesz zrobić?” → ✕ zamyka; ponownie → „Pokaż mój kod” → 18a (64-1814); „Kod QR” → „Podpisz dokument” → 18b (64-1924); „Kod QR” → „Zeskanuj kod” → 03 (43-272). Dotknięcie przyciemnienia zamyka arkusz. Scenariusze S1, E44, E45 mają krok „Opcja – Zeskanuj kod” po „Kod QR” | nowy 27.11 (symulacja S8) ✅ (test na żywo) |
| E47 | Usługi – wyszukiwanie (przykład „mandat”) | Usługi → pole „Szukaj usługi” → „WYNIKI DLA „MANDAT” · 1”, brak sekcji → wiersz → Mandaty (92-3331) → „Wstecz” → wyszukiwanie zostaje → ✕ → pełna lista; wyjście na Pulpit/Dokumenty/Sprawy i powrót zakładką „Usługi” → pełna lista | nowy 22.11 |
| E45 | Licznik Spraw i zamykanie skanera | Kod QR → „✕” → Pulpit; licznik Spraw 3 → po opłaceniu mandatu 2 → Sprawy bez „‹”, kropka na Pismach | nowy 16.11 |
| E44 | Nowa nawigacja | Pulpit → widżet „5 pkt karnych” → Mandaty → Wstecz → Kod QR (skaner z „Pokaż mój kod QR” i „Podpisz dokument”) → „Podpisz dokument” → Wstecz → Sprawy → Pisma → Historia („Sprawdzono Twój PESEL”) → awatar → Konto („APLIKACJA”) → „Zapytaj asystenta” → 05g | nowy 16.11 |
| E42 | Zgubiony portfel w asystencie | 05a (179-4473): ostrzeżenie „Unieważnienia dowodu nie da się cofnąć”, przycisk „Zastrzeż zaznaczone – potwierdź Face ID” → 05b (179-4607) „Unieważniasz dowód osobisty”, „Anuluj” wraca | zmieniony 25.11 (nazwa przycisku; statycznie OK) |
| E35 | Jedno miejsce obok 112 | Konto → „Ekran przed logowaniem” → napis „Obok numeru 112 mieści się jeden kafel…”, „+” wyszarzone; „–” Skanuj QR → „+” aktywne; „+” ICE → znów zajęte | nowy |
| E34 | Bez drugiego wniosku (po E31) | mDowód „Wniosek złożony” → 12t; w 05c „Wniosek złożony – zobacz” | ✅ (statycznie) |
| E28 | Stan po wysłaniu pisma (po E2) | Sprawy › Pisma „✓ Odpowiedź wysłana 18.10 · UPO w Pismach”, brak „Wyjaśnij/Odpowiedz”; W toku „wysłano 18.10”; logowanie „1 nowe pismo” | ✅ |
| E29 | Radio bez kroku w historii | 12z: „Dowód skradziony”, „Dowód uszkodzony” → ten sam ekran; „Anuluj” wraca do mDowodu | ✅ |
| E30 | Cofnięcie PESEL bezterminowo | 14c „Bezterminowo” → 14d „Cofasz zastrzeżenie bezterminowo” → 14e „PESEL niezastrzeżony bezterminowo” | ✅ |
| E27 | Historia po zmianach stanu | Sprawy › Historia: po zastrzeżeniu PESEL wiersz „PESEL zastrzeżony” (znika po cofnięciu) → PESEL | ✅ |

Wszystkie wcześniejsze scenariusze (R1–R18, N1–N7) powtórzone 15.11.2026 – zaliczone.

Numeru R17 nie ma: zamknięcie kodu KDR przed logowaniem jest częścią R1.

**Uwagi do wykonywania testu**
- Po każdym kliknięciu trzeba odczekać około 2 sekund. Kliknięcie w czasie animacji przejścia bywa ignorowane i wygląda jak błąd.
- Scenariusze R9–R12 zmieniają stan (zmienne). Ponowne uruchomienie prototypu przywraca stan początkowy.
- R11 i R12 wykonane po kolei zostawiają bilet i wyłączony szybki dostęp; R18 startuje wtedy z ekranu logowania w stanie „wyłączony”.

## 4. Znane ograniczenia (stan zamierzony, nie regresja)

- Okna dialogowe (Szczegóły kroku, „Wylogować się?”, podpis/podgląd/KW) nie przyciemniają tła – Plugin API nie ustawia `overlayBackground`; okno Face ID przyciemnia, bo ma własną warstwę. Do ręcznej poprawki w Figmie.
- Ekrany Face ID przechodzą dalej dopiero po dotknięciu ikony (warstwa „Face ID – potwierdź”); „Anuluj” wraca do poprzedniego ekranu bez zmiany stanu. W prawdziwym iOS okno Face ID jest systemowe.

- Po usunięciu widżetu pozostałe przesuwają się, samotny widżet w rzędzie rozciąga się na całą szerokość, a pusty rząd się zwija (slot ma widoczność związaną z tą samą zmienną co widżet; ramki i przyciski edycji leżą w slocie). Pasek „Usunięto widżet … · Cofnij” zajmuje miejsce wyszarzonego paska zakładek do „Cofnij”, kolejnego usunięcia albo „Gotowe” (Figma nie chowa go po czasie bez przejścia).
- Potwierdzenie logowania do e-Urzędu (03a) wymaga Face ID – nakładka 575:4937. Wszystkie okna Face ID mają „Użyj kodu PIN”, ten sam tytuł „Potwierdź Face ID” i ikonę.
- Face ID przed logowaniem to nakładki (537:5126 edycja ekranu, 537:5150 portfel, 537:5174 pisma, 537:5198 skaner) nad prawdziwym ekranem logowania – dawne ekrany 00e–00h usunięte.
- Zmiana rozmiaru działa tylko na „Do zrobienia”, przenoszenie tylko na KDR; pozostałe uchwyty pokazują komunikat.
- Na ekranach rozmowy z asystentem pole „Zapytaj asystenta” w nagłówku prowadzi do przeglądu dnia (05g).
- Szkic pulpitu uproszczonego (203-4348) nie jest podpięty pod zmienne widżetów.
- Ekrany stanów błędów są dostępne z galerii „Stany błędów” (Konto → O aplikacji), a nie z naturalnych ścieżek.
- Sprawy otwierane z linku (np. „Zobacz w Sprawach”) też nie mają „‹” – powrót paskiem zakładek (bez kopii ekranu).
- Ekran 06x „Pisma (po logowaniu PIN)” zostaje osobnym ekranem (ścieżka „Szczegóły” przed logowaniem → kod PIN).
- Podtytuł stoi pod tytułem (ramka „Tytuły”), a nie obok niego – dotyczy Recept, Zdrowia, KDR, Dokumentów i Spraw.
- „Prowadź” przy schronieniach, „Dodaj” w 09a i „Edytuj treść” w 06b pokazują komunikat „poza prototypem” (zewnętrzna mapa / rejestr / edytor).
- Przypomnienie z asystenta nie dodaje nowej pozycji w Terminach (tylko komunikat).
- Zakładka „Usługi” jest podświetlona na Mandatach, BLIK i PESEL także po wejściu z Pulpitu lub Dokumentów (ekrany należą do Usług).
- Wszystkie klikalne elementy mniejsze niż 44 px mają niewidoczny obszar dotyku 44 px (jedyny wyjątek: animacja „Słucha” w 05d – zmiana wariantu komponentu). Od 26.11.2026 także same klikalne elementy, które miały 42 pt, mają 44 pt: przyciski okien dialogowych, „Sprawy” w menu widżetu 20h, dolny rząd klawiatury w 05e.
- 05l „Status spraw” zmienia się tylko po opłaceniu mandatu; odpowiedź na pismo z US (zmienna pismo/wyslane) nie zmienia jeszcze tekstu „Do zrobienia: … pismo z US do 26.10”. Zdanie „Nie masz spraw w toku” odpowiada pustemu segmentowi „W toku” w Sprawach, choć niżej widać status wniosku paszportowego Zofii.
- Rezerwacja wizyty po paszport: te same trzy terminy w każdym punkcie (uproszczenie).
- Widżet „Do zrobienia” i przegląd dnia pokazują wycinek listy ze Spraw (5 i 3 pozycje): „Podatek od nieruchomości” jest na pulpicie dopiero po wysłaniu odpowiedzi do US, „Szczepienie Zofii” w przeglądzie dnia – także dopiero wtedy (stałe rzędy zamiast przeliczania, 27.11.2026).
- W przeglądzie dnia po opłaceniu mandatu nad pierwszym widocznym wierszem karty zostaje cienka linia (górny separator wiersza, który wcześniej był drugi) – kosmetyka.
- Do sprawdzenia (test 27.11.2026, raczej sprzed tej partii): w Sprawach → Pisma przyciski „Odpowiedz” i „Wyjaśnij pismo” reagowały w odtwarzaczu tylko przy dolnej krawędzi; w pliku obszary dotyku pokrywają przyciski (44 pt), więc przyczyną może być nakładająca się warstwa po przełączeniu segmentu.


## 5. Odcisk ekranów

Pełna lista połączeń każdego ekranu (posortowana) jest zapisana w pliku Figmy (dane wtyczki `regresja`, klucze `s:<id ekranu>`, zapis z 22.11.2026 po przebudowie Usług: 127 ramek, 2619 interakcji (24.11.2026, po dodaniu 08f – ICE na ekranie blokady), 2670 po B7 (25.11.2026, nowe 24c i 24d); 2674 po zmianie kolejności „Do zrobienia” (27.11.2026, ten sam dzień: kropki statusu w widżecie „Do zrobienia” i legenda w Sprawach zmieniły tylko odciski tekstów pulpitu, 20*, 01e i Spraw; „Pokaż” przy piśmie z US na pulpicie i w przeglądzie dnia; zmienione odciski tekstów pulpitu, ekranów edycji 20*, 01e, Spraw i 05g); 28.11.2026 2772 interakcje – 18 okien dialogowych na pełnym ekranie z przyciemnieniem i 4 obszarami „Tło – zamknij” wokół karty (+72), lista do plecaka: 9 wierszy z przełączaniem warunkowym zamiast 18 (−9), w arkuszu „Kod QR” obszar zamykania nad arkuszem zamiast na całym przyciemnieniu; 27.11.2026 bez zmiany liczby: okno „Lista do plecaka” (19), „Otwórz listę do plecaka” w oknie „Plecak ewakuacyjny” (2), podpowiedź i jej hotspot w 05h prowadzą do listy zamiast do komunikatu, mapa OSM w 05i (odcisk tekstów `caa97e34`); 27.11.2026 wieczorem 2709 interakcji – przycisk „Kod QR” w pasku (2 połączenia na każdym ekranie) prowadzi do arkusza wyboru zamiast do skanera, nowa nakładka 1197:5569; zapis bazy objął też niezatwierdzone zmiany wątku „Lista do plecaka i mapa schronów” (05i, 03 +2, okno „Lista do plecaka”, plansze PODGLĄD); 27.11.2026 – separatory list, kolor „›” i poprawki nazw zmieniły tylko odciski tekstów 15, 20d, 20g, 22, 22c, 12t, 12n i komunikatu przypomnienia, bez zmian połączeń (12t i 12n mają 20 interakcji, wcześniej wpisane 15); okna dialogowe 44 pt (26.11.2026) nie zmieniły połączeń ani tekstów; 26.11.2026 zmieniony tylko odcisk tekstów 05l (druga wersja wiadomości asystenta); wzrost z 2145 to niewidoczne obszary dotyku 44 pt; zmienione odciski tekstów: Pulpit i ekrany edycji – tekst widżetów 13 pt i odznaka „Unieważniony”). Poniżej liczba interakcji i skrót tekstów; zmiana skrótu oznacza zmienioną treść ekranu. Interakcje paska zakładek liczą się w każdym ekranie (instancje komponentu „Pasek nawigacji”).

| Ekran | Interakcje | Skrót tekstów |
|---|---|---|
| Pulpit | 29 | `d4a8f649` |
| Logowanie | 14 | `229aa837` |
| 02 Karta Dużej Rodziny | 57 | `fe383a19` |
| 02a KDR – kod powiększony | 16 | `4c00239b` |
| 03 Skanuj kod QR | 20 | `a5386372` |
| 04 Recepty | 26 | `99bbfeaf` |
| 05 Asystent | 30 | `1b37e401` |
| 08 Konto | 35 | `6d955d9d` |
| 09 Dokumenty | 17 | `46bf2645` |
| 10 Usługi | 34 | `1dddd892` |
| 12 mDowód | 26 | `67d09ea8` |
| 13 Mój pojazd | 14 | `4edf9ae6` |
| 14 PESEL | 18 | `1a1feaf4` |
| 15 Sprawy | 43 | `c10fb9eb` |
| 16 Zdrowie | 15 | `30760ece` |
| 17 Podatki | 21 | `b013f693` |
| 19 mPrawo jazdy | 16 | `b42ed10a` |
| 18a Pokaż kod QR | 36 | `c643ee46` |
| 18b Skan do podpisu kwalifikowanego | 18 | `27ba9884` |
| 20 Edycja pulpitu | 49 | `fc28142c` |
| 20b Przesunięto KDR | 48 | `4a26a3e` |
| 20c Do zrobienia 4×2 | 46 | `c4bd398f` |
| 20e Dodano mPrawo jazdy | 46 | `fc28142c` |
| 20d Dodaj widżet | 66 | `14ea8832` |
| 04c Recepta – Amoksiklav | 13 | `4476967c` |
| 04d Recepta – Letrox | 13 | `d38a639f` |
| 20f Opcje widżetu | 44 | `8af4ca9f` |
| 20g Ustawienia pulpitu | 41 | `37c62558` |
| 00a Logowanie – kod KDR | 3 | `ac389596` |
| 20h Menu widżetu | 19 | `859bfda0` |
| 20i Grupa ikon (edycja) | 45 | `b492321e` |
| 20j Grupa otwarta | 38 | `3f101b77` |
| 13b Mandaty | 16 | `d536d036` |
| Toast – usuń | 2 | `493a29dd` |
| Toast – rozmiar | 2 | `f2ee9ebe` |
| Toast – opcje | 2 | `69cbcbdc` |
| Toast – galeria | 2 | `7ab02d37` |
| Toast – poza prototypem | 2 | `57699ba3` |
| Toast – płatność | 2 | `5f24070d` |
| Dialog – 112 | 6 | `9067395a` |
| 21a Zapłacono – mandat | 13 | `1001f8a6` |
| 21 BLIK – mandat | 14 | `487e5d3e` |
| 21c Zapłacono – podatek | 13 | `7b58ba30` |
| 21b BLIK – podatek | 14 | `11c3a53` |
| 03b Zalogowano | 13 | `4ebbe34d` |
| 03a Potwierdź logowanie | 14 | `4eb5e6f3` |
| 18d Dokument podpisany | 13 | `a52458ba` |
| 18c Podpisz dokument | 16 | `11294564` |
| 22 Ekran przed logowaniem (po Face ID) – arkusz | 31 | `7805e881` |
| 22c Ekran przed logowaniem (z Konta) – arkusz | 31 | `7805e881` |
| 02b KDR – kod powiększony – Tomasz | 13 | `a1ed8a32` |
| 02b KDR – kod powiększony – Antoni | 13 | `24963dc6` |
| 02b KDR – kod powiększony – Zofia | 13 | `90c2bd18` |
| 02b KDR – kod powiększony – Jan | 13 | `5c6383b6` |
| 14a PESEL – potwierdź Face ID | 17 | `b29085b5` |
| 14b PESEL zastrzeżony | 13 | `dd6a9f49` |
| 05a Asystent – zgubiony portfel | 39 | `dee0aded` |
| 05b Asystent – potwierdź Face ID | 29 | `257d7590` |
| 05c Asystent – dokumenty zastrzeżone | 29 | `6f114dee` |
| 05d Asystent – rozmowa głosowa | 19 | `f3c46998` |
| 01s SZKIC Pulpit uproszczony | 26 | `178571e` |
| 20-0 Edycja – podpowiedź | 50 | `3ac8b077` |
| 06x Pisma (po logowaniu PIN) | 14 | `96cea8e` |
| 05x Asystent – zgubiony portfel (po logowaniu) | 39 | `dee0aded` |
| 12p Paszport | 16 | `4bf58b9f` |
| 05f Asystent – odpowiedź na pytanie | 19 | `167c1d4b` |
| 05e Asystent – pisanie | 16 | `5ab8d2ef` |
| Toast – usunięto mDowód | 2 | `db3ccd38` |
| Toast – usunięto KDR | 2 | `a9879821` |
| Toast – usunięto Do zrobienia | 2 | `7862805e` |
| Toast – usunięto Punkty karne | 2 | `2e6a308e` |
| Toast – usunięto Recepty | 2 | `2c2bdafa` |
| Dialog – wyloguj | 6 | `a07af925` |
| 01e Pulpit – brak internetu | 17 | `d6a4527b` |
| 21x BLIK – płatność odrzucona | 16 | `9bb435ef` |
| 03x Nie rozpoznano kodu QR | 17 | `b8fb36de` |
| 14x Face ID – nie rozpoznano | 15 | `c987474d` |
| 11b Stany błędów (demo) | 16 | `f19b71cb` |
| 05i Asystent – najbliższe schronienie | 24 | `caa97e34` |
| 05h Asystent – baza wiedzy | 27 | `8d041373` |
| 05g Asystent – przegląd dnia | 38 | `c13e1de6` |
| 05k Asystent – zapisano na szkolenie | 24 | `dd87289a` |
| 05j Asystent – szkolenie obronne | 25 | `bf69ec55` |
| 05l Asystent – status spraw | 24 | `cc53bd41` |
| 08a Co widzi asystent | 41 | `2d55808d` |
| 24 Księga wieczysta | 28 | `c2efc248` |
| 05m Asystent – zapis, potwierdź Face ID | 28 | `f3aaedbc` |
| 24a KW – treść księgi | 12 | `ae7f1bef` |
| 12z Zgłoś utratę dowodu | 17 | `310852bb` |
| 12w Dowód unieważniony | 16 | `2e6ac189` |
| 12y Dowód – potwierdź Face ID | 17 | `ef604fac` |
| 00t Logowanie – bilet kolejowy | 3 | `a2cf9ce0` |
| 05n Asystent – dziwny SMS | 27 | `f19c2dad` |
| 05o Asystent – stłuczka | 27 | `220cfe78` |
| 05p Asystent – narodziny dziecka | 27 | `adaa82d6` |
| 24b KW – zamów odpis | 15 | `299bc460` |
| 06b Odpowiedź na pismo | 15 | `c0d5c259` |
| 06d Odpowiedź wysłana | 13 | `78e843a4` |
| 06c Odpowiedź – potwierdź Face ID | 16 | `51a9d0ab` |
| 06a Asystent – wyjaśnienie pisma | 21 | `754985e5` |
| 12q Zgłoś utratę paszportu | 17 | `708532d3` |
| 12r Paszport – potwierdź Face ID | 17 | `962da584` |
| 12s Paszport unieważniony | 16 | `b56f38c2` |
| 05r Miejsca schronienia | 18 | `72f4d646` |
| 09a Dodaj dokument | 20 | `8d189c6c` |
| Toast – przypomnienie | 2 | `938aeee7` |
| Toast – kalendarz | 2 | `e14f639c` |
| 03c Wpisz kod | 14 | `17c4b676` |
| Toast – historia usunięta | 2 | `df0e1cc8` |
| Dialog – usuń historię | 6 | `49f9b1d6` |
| 14c Cofnij zastrzeżenie PESEL | 16 | `8a8f29` |
| 14e Zastrzeżenie cofnięte | 13 | `8e580104` |
| 14d Cofnięcie – potwierdź Face ID | 17 | `7ba01873` |
| 12v Wniosek o nowy dowód | 17 | `6ef2a0eb` |
| 12t Wniosek o dowód złożony | 20 | `d67e1341` |
| 12u Wniosek – potwierdź Face ID | 11 | `54355ab4` |
| 12o Wizyta po paszport | 20 | `edfa9b45` |
| 12n Wizyta zarezerwowana | 20 | `4d46ac8e` |
| Dialog – ICE | 6 | `8ef1e6b3` |
| 08b Informacje alarmowe (ICE) | 26 | `305f6c38` |
| 08f Ekran blokady telefonu (ICE) | 2 | `df192489` |
| Nakładka – Face ID – edycja ekranu przed logowaniem | 5 | `190506c4` |
| Nakładka – Face ID – zgubiony portfel | 5 | `22a0e4d9` |
| Nakładka – Face ID – szczegóły (pisma) | 5 | `92aacba0` |
| Nakładka – Face ID – skanuj kod QR | 5 | `d68c0be2` |
| Nakładka – Kod QR – wybór (1197:5569) | 5 | `af8b34f9` |
| 08c Dane kontaktowe | 14 | `5d4ff855` |
| Nakładka – Face ID – logowanie do e-Urzędu | 5 | `2b727bda` |
| PODGLĄD – warianty nawigacji (niepodłączone) | 0 | `59210b6a` |
| 08d Język | 17 | `9b2164b2` |
| 08e Upoważnienia | 16 | `55b7dcfb` |
| Dialog – jak działa podpis | 5 | `18f8073c` |
| Dialog – podgląd dokumentu | 5 | `5e9ee65` |
| Dialog – udostępnij numer KW | 6 | `1abf9143` |
| Toast – skopiowano numer KW | 2 | `c18335da` |
| Dialog – krok: Plecak ewakuacyjny | 6 | `e3668582` |
| Dialog – Lista do plecaka (1207:5706) | 14 | `2d5b6380` |
| Dialog – krok: Zabezpiecz mieszkanie | 5 | `153847af` |
| Dialog – krok: Nie otwieraj linku z SMS-a | 5 | `f571a0eb` |
| Dialog – krok: Przekaż SMS na numer 8080 | 5 | `f533d31c` |
| Dialog – krok: Wspólne oświadczenie | 5 | `e20d52b8` |
| Dialog – krok: Sprawdź OC drugiego auta | 5 | `e7f8ebfd` |
| Dialog – krok: Zdjęcia i zgłoszenie szkody | 5 | `585367fb` |
| Dialog – krok: Zgłoś urodzenie w USC | 5 | `26870a57` |
| Dialog – krok: PESEL i zameldowanie dziecka | 5 | `7bb21154` |
| Dialog – krok: Wniosek o 800+ w ZUS | 5 | `56d999f3` |
