# Zasady biznesowe prototypu mObywatel

Stan na 16.11.2026. Co aplikacja może robić, czego nie robi, na jakich faktach się opiera i jakie dane ma persona.
Zasady interfejsu: `docs/ux-ui/zasady-ux-ui.md`. Koncepcja i historia decyzji: `docs/koncepcja-notatki.md`.

## 1. Charakter aplikacji

- **Aplikacja rządowa.** Nie porównuje ofert i nie poleca firm (np. OC: tylko dane z UFG i informacja o automatycznym przedłużeniu, przycisk „Sprawdź”, nie „Odnów”).
- **Tylko oficjalne fakty.** Terminy, procedury i warunki potwierdzone w źródłach pierwotnych: gov.pl, isap.sejm.gov.pl / eli.gov.pl (teksty ustaw), zus.pl, podatki.gov.pl, cert.pl, strony ministerstw i urzędów. Media i blogi tylko pomocniczo (oznaczone w raporcie). Kwot, które się zmieniają (opłaty), nie podajemy – odsyłamy do strony urzędu.
- Każdy nowy fakt sprawdza agent `weryfikator-faktow`; niepotwierdzone formułujemy ogólnie i zapisujemy w raporcie.
- Dane w prototypie są fikcyjne. Prototyp nie jest usługą administracji.

## 2. Asystent (PLLuM)

- Działa na polskim modelu PLLuM (podpis w nagłówku rozmowy).
- **Sprawdza i informuje, przygotowuje sprawy – nic nie robi sam.** Każdą czynność urzędową potwierdza człowiek Face ID (albo PIN).
- Proponuje, nie decyduje za użytkownika: „Proponuję – sprawdź przed potwierdzeniem”. Czynności nieodwracalne zawsze z ostrzeżeniem przed potwierdzeniem.
- Używa tylko danych z listy „Co widzi asystent” (Konto); każdy dostęp można wyłączyć, historię rozmów usunąć.
- Podaje źródło informacji (np. MSWiA „Gdzie się ukryć”, poradnik bezpieczeństwa).

## 3. Czynności urzędowe i ich potwierdzanie

| Czynność | Potwierdzenie | Odwracalna |
|---|---|---|
| Zgłoszenie utraty i unieważnienie dowodu | Face ID | nie |
| Zgłoszenie utraty i unieważnienie paszportu | Face ID | nie |
| Zastrzeżenie PESEL | Face ID | tak (cofnięcie z wyborem terminu) |
| Cofnięcie zastrzeżenia PESEL | Face ID | tak |
| Wniosek o nowy dowód | Face ID | – (wymaga wizyty w urzędzie) |
| Odpowiedź na pismo z US | Face ID | nie („Po wysłaniu nie wycofasz pisma”) |
| Zapis na szkolenie obronne | Face ID | tak |
| Płatność (mandat, podatek) | BLIK | nie |
| Logowanie do e-Urzędu kodem QR | Face ID | – |
| Rezerwacja wizyty po paszport | przycisk (nie czynność urzędowa) | tak (w systemie urzędu) |

## 4. Prywatność i dane przed logowaniem

- Przed logowaniem minimum danych: karta KDR (zdjęcie, kod QR, numer karty, reszta ukryta), 112, jeden kafel (domyślnie ICE). Bez liczby i treści pism.
- **ICE** (informacje alarmowe): dane wpisuje sam użytkownik (Konto → ołówek); nie są weryfikowane przez lekarza i nie pochodzą z IKP. Widzi je każdy, kto weźmie odblokowany telefon – mówi o tym edytor i dialog. **Ekran blokady telefonu: dane ICE mają być widoczne** (decyzja autora 24.11.2026) – domyślnie włączone; użytkownik wyłącza je przełącznikiem „Pokaż na ekranie blokady telefonu” (Konto → Informacje alarmowe (ICE)), a podgląd pokazuje, co zobaczy osoba postronna. Ostrzeżenie w edytorze: dane widzi każdy, kto weźmie telefon – także zablokowany. W prototypie to koncepcja (podgląd 08f); sposób publikacji danych na ekranie blokady zależy od systemu (iOS/Android) i nie został potwierdzony w oficjalnych źródłach.
- Numery dokumentów i PESEL maskowane poza samym dokumentem; „Ukrywaj dane przy okazywaniu” w Koncie.

## 5. Fakty i procedury użyte w prototypie (potwierdzone)

| Temat | Treść w prototypie | Podstawa |
|---|---|---|
| Wniosek o dowód online | w mObywatelu; w ciągu 30 dni wizyta w urzędzie (podpis, odciski palców), inaczej bez rozpoznania; gotowy najpóźniej 30 dni od wizyty; odbiór osobiście w urzędzie złożenia; dowolny urząd gminy | ustawa o dowodach osobistych (t.j. Dz.U. 2025 poz. 1753), art. 24 ust. 2a, 3f, 4–5, art. 30 |
| Utrata dowodu | zgłoszenie unieważnia dowód | tamże, art. 50 |
| Paszport | wniosek tylko osobiście, w dowolnym punkcie paszportowym; odciski palców; opłata – strona urzędu wojewódzkiego | ustawa o dokumentach paszportowych, art. 13; warszawa19115 (pomocniczo) |
| Zastrzeżenie PESEL | bank ani operator nie zawrze umowy bez cofnięcia; cofnięcie do daty lub bezterminowo; ponowne zastrzeżenie możliwe | ustawa z 7.07.2023 o ograniczaniu skutków kradzieży tożsamości |
| Punkty karne | znikają rok od opłacenia mandatu (przy wyroku – od uprawomocnienia), nie od wykroczenia | art. 17 ust. 2–3 ustawy z 2.12.2021 o zmianie ustawy – Prawo o ruchu drogowym; Policja KSP |
| Schrony | mapa MSWiA „Gdzie się ukryć” | MSWiA |
| Mapa w 05i | podkład z danych OpenStreetMap (okolica ul. Kwiatowej, Stary Mokotów), na mapie zawsze widoczne przypisanie „© OpenStreetMap contributors”; znaczniki schronienia i adresu oraz trasa są ilustracją prototypu (dane persony fikcyjne), nie danymi MSWiA | licencja ODbL 1.0 (openstreetmap.org/copyright); obraz narysowany z danych API OSM, bez kopiowania kafelków ze serwerów tile.openstreetmap.org (27.11.2026) |
| Księga wieczysta – jawność | księgi są jawne; treść online przegląda bezpłatnie każdy, kto zna numer (EKW) | ustawa o księgach wieczystych i hipotece, art. 2; gov.pl – Elektroniczna księga wieczysta (art. 36⁴ ust. 6 do sprawdzenia w ISAP) |
| Upoważnienie do IKP | zakres wybiera pacjent (np. tylko e-recepty), na stałe lub na czas określony; cofnięcie w każdej chwili | pacjent.gov.pl – „Jak upoważnić do swoich danych medycznych” |
| Podpis kwalifikowany | równoważny z podpisem własnoręcznym; w mObywatelu: dostawca, potwierdzenie danych z mDowodu, CAN, e-dowód (NFC); bezpłatnie w sprawach prywatnych | art. 78¹ KC; gov.pl/cyfryzacja – podpis kwalifikowany w mObywatelu. Uwaga: przepływ „skan QR z dokumentu + Face ID” w ekranach 18b/18c to koncepcja prototypu, niepotwierdzona |
| SMS-oszustwa | nie klikać linku z SMS-a żądającego dopłaty/danych; sprawdzić sprawę samodzielnie; podejrzany SMS przekazać na 8080 (bezpłatnie w PL, limit 3 wiadomości z numeru w 4 h, trafia do CERT Polska) | gov.pl Baza wiedzy – „Dostałeś niepokojący SMS…”; CERT Polska komunikat 2026/212. Niepotwierdzone: „urzędy i mObywatel nie proszą SMS-em o dopłaty” (nie używamy) |
| Zgłoszenie urodzenia | w USC w ciągu 21 dni od wystawienia karty urodzenia; PESEL nadaje USC; USC melduje dziecko z urzędu (rodzic obywatel Polski) | gov.pl – Zgłoś urodzenie dziecka (ustawa z 28.11.2014 Prawo o aktach stanu cywilnego) |
| 800+ na noworodka | wniosek do ZUS tylko przez internet: PUE ZUS (eZUS) lub aplikacja mZUS, bankowość elektroniczna, Emp@tia; wniosek w ciągu 3 miesięcy od urodzenia – świadczenie z wyrównaniem od dnia narodzin; ePUAP/mObywatel nie są kanałem złożenia | gov.pl/web/cyfryzacja – „Wnioski o 800+ tylko przez internet!” (sprawdzono 26.11.2026); ustawa z 11.02.2016 o pomocy państwa w wychowywaniu dzieci (numeru artykułu nie sprawdzono w ISAP) |
| Kolizja drogowa | oświadczenie możliwe, gdy nikt nie jest ranny i strony zgadzają się co do winy; przy rannych, sporze, alkoholu, ucieczce – Policja; zgłoszenie szkody do ubezpieczyciela sprawcy; wypłata co do zasady w 30 dni od zgłoszenia, a gdy w tym terminie nie da się wyjaśnić okoliczności – w 14 dni od ich wyjaśnienia, nie później niż 90 dni od zgłoszenia | Policja; ustawa z 22.05.2003 o ubezpieczeniach obowiązkowych, UFG i PBUK (t.j. Dz.U. 2021 poz. 854), art. 14 ust. 1–2; art. 16 dotyczy obowiązków osoby objętej ubezpieczeniem, nie poszkodowanego – nie jest podstawą treści (sprawdzone 24.11.2026; późniejszych zmian art. 14 nie sprawdzono); Rzecznik Finansowy „Terminy likwidacji szkód” (rf.gov.pl, 2022) – te same terminy 30/90 dni |
| Kolizja – termin dla poszkodowanego | ustawa nie wyznacza poszkodowanemu krótkiego terminu na zgłoszenie szkody z OC sprawcy; w oknie „jak najszybciej” jako rada (zdjęcia, świadkowie), bez liczby dni. Roszczenie wobec ubezpieczyciela OC przedawnia się jak roszczenie wobec sprawcy: 3 lata od dowiedzenia się o szkodzie i osobie obowiązanej, nie dłużej niż 10 lat od zdarzenia; 20 lat, gdy szkoda wynikła z przestępstwa; zgłoszenie szkody ubezpieczycielowi przerywa bieg przedawnienia | KC art. 819 § 3–4 i art. 442¹ § 1–2 (sprawdzone 26.11.2026; tekst z serwisów prawniczych – ISAP nie dał się odczytać automatycznie, do potwierdzenia w t.j. Dz.U. 2026 poz. 795). Sposobów zgłoszenia (telefon, online, oddział, list) nie podajemy – to praktyka ubezpieczycieli, nie ma ich w źródle urzędowym; okno mówi tylko „zgłoś szkodę ubezpieczycielowi sprawcy jak najszybciej” (26.11.2026) |
| Sprawdź OC | numer rejestracyjny / VIN / numer polisy + data zdarzenia; dane z bazy UFG | Min. Cyfryzacji 01.07.2026 (bez „bezpłatnie” – niepotwierdzone) |
| Powódź | plecak: dokumenty, leki, powerbank, latarka, radio, woda, gotówka (bez ilości wody w oknie); przy zagrożeniu wyłączyć prąd i gaz, wynieść rzeczy wyżej | MSWiA/RCB – gov.pl/web/mswia/powodz |
| Lista do plecaka (okno) | 9 pozycji skróconych z listy poradnika: woda i tabletki/filtry do uzdatniania; apteczka, leki osobiste, środki higieny; dokumenty z kopiami, gotówka; latarka i radio na baterie lub korbkę; telefon, powerbank, kable, baterie; scyzoryk, zapalniczka, worki, mapa; żywność gotowa do jedzenia; ubranie na porę roku, śpiwór, folia termiczna; ważna rzecz osobista. „Plecak powinien mieć każdy domownik” i „dopasuj listę do swoich potrzeb” – jak w poradniku. Pominięto „alternatywną łączność (np. walkie-talkie)”. Bez ilości i bez marek | Poradnik bezpieczeństwa – gov.pl/web/poradnikbezpieczenstwa/ewakuacja, sekcja „Plecak ewakuacyjny” (sprawdzono 27.11.2026) |

Niepotwierdzone (sformułowane ogólnie): automatyczne zastrzeżenie PESEL przy utracie dowodu, częstotliwość odświeżania kodu QR, ważność kodu BLIK, status „mDowód nieaktywny”, sposób podpisu wniosku w mObywatelu, wymóg adresu do e-Doręczeń od 1.01.2026, lista punktów paszportowych MUW, sposoby zgłoszenia szkody u ubezpieczyciela (telefon, online, oddział, list). Szczegóły i źródła: `docs/raport-testow-i-review-prototypu.md` (sekcje 5l–5r).

## 6. Persona – dane wspólne dla wszystkich ekranów

| Pole | Wartość |
|---|---|
| Osoba | Marta Kowalska, PESEL 91071427765 (maskowany: •••••••7765) |
| Adres | ul. Kwiatowa 12/5, 02-583 Warszawa (księga wieczysta: m. 5) |
| Kontakt | +48 601 234 567, marta.kowalska@poczta.pl |
| Rodzina (KDR 2024/118 554–558) | Tomasz (mąż, kontakt ICE, +48 500 100 200), Antoni (12), Zofia (6), Jan (3) |
| ICE | grupa krwi A Rh+, alergia: penicylina, leki: Letrox (lewotyroksyna) |
| Dowód osobisty | ABC 123456, ważny do 20.05.2031 |
| Paszport | EP 4471029 |
| Pojazd | WX 4521K Toyota Corolla; OC do 29.10.2026; badanie techniczne do 12.04.2027 |
| Mandat | e-mandat, postój w miejscu niedozwolonym, 12.10.2026, zapłać do 19.10.2026; punkty: 5 pkt (opłacono 12.05.2026, znikną 12.05.2027) |
| Pismo z US | Urząd Skarbowy Warszawa-Mokotów, wezwanie – odliczenie darowizny w PIT za 2025, odpowiedź do 26.10 |
| „Dziś” | niedziela 18.10.2026 |

Nowe ekrany biorą dane wyłącznie z tej tabeli; zmiana danych – najpierw tutaj, potem na wszystkich ekranach.

## 7. Zakres prototypu

- Funkcje poza zakresem pokazują komunikat „Ta funkcja nie jest częścią prototypu” (liczba w audycie, obecnie 39).
- Przegląd: `docs/review-aplikacji.md`.
