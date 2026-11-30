# Zasady UX/UI prototypu mObywatel

Stan na 16.11.2026. Opisuje to, co jest w prototypie (Figma `BTUst7z9ztEXJW0dQlOt9n`), i obowiązuje przy każdym nowym ekranie.
Odstępstwa wykryte w przeglądzie: `docs/review-aplikacji.md`. Zasady biznesowe: `docs/biznes/zasady-biznesowe.md`.

## 1. Układ ekranu

- Ekran iPhone 393×852 pt w ramie 425×884. Trzy części: **nagłówek aplikacji** (60 pt, od y=54 pod paskiem statusu), **treść**, **pasek zakładek** (83 pt).
- Marginesy boczne treści 16 pt; karty i listy na szerokość 361 pt.
- **Nagłówek aplikacji** na wszystkich ekranach poza trybem edycji pulpitu: orzeł (→ Pulpit), pole **„Zapytaj asystenta”** (→ asystent, także na ekranach asystenta), awatar (→ **Konto**). Bez koperty i dzwonka – pisma i zdarzenia są w Sprawach. W trybie edycji pulpitu zamiast pola: „Ustawienia pulpitu” i „Gotowe”.
- **Pasek zakładek** (komponent „Pasek nawigacji”, wariant = aktywna zakładka): **Pulpit · Dokumenty · Kod QR · Usługi · Sprawy**. Kod QR to okrągły przycisk na środku, wystający ponad pasek – otwiera **arkusz wyboru** (decyzja autorki 27.11.2026: myliło się skanowanie z pokazywaniem kodu): trzy duże karty z ilustracją, etykietą „kto skanuje” i jednym zdaniem „kiedy” – **Zeskanuj kod** (niebieska, „TY SKANUJESZ”, kod na komputerze albo w urzędzie, np. logowanie) → skaner 03; **Pokaż mój kod** (zielona, „KTOŚ SKANUJE CIEBIE”, tożsamość, pełnoletność, prawo jazdy) → 18a; **Podpisz dokument** (fioletowa, „TY SKANUJESZ · PODPIS”) → 18b. Arkusz zamyka ✕ albo dotknięcie przyciemnienia. Te same kolory i ikony mają skróty pod podglądem aparatu w 03. Sprawy mają licznik – **jedna liczba w całej aplikacji**: sprawy, które wymagają Twojej reakcji (mandat do zapłaty, pismo czekające na odpowiedź, niezastrzeżony PESEL); liczony ze stanu (zmienne `sprawy/licznik`, `sprawy/licznikPokaz`), przy 0 znika. Nigdzie indziej nie pokazujemy innych liczb spraw (pulpit: „Wszystkie sprawy ›”, Usługi bez plakietek); segment „Pisma” ma czerwoną kropkę, gdy pismo czeka na odpowiedź. Podświetlona zakładka sekcji, do której należy ekran; ekrany Konta i asystenta – bez podświetlenia. Aktywna zakładka na podstronie wraca do ekranu głównego sekcji, na ekranie głównym nic nie robi. **Ekrany główne zakładek** (Pulpit, Dokumenty, Sprawy, Usługi) nie mają „‹”; skaner kodu QR jest jak aparat w iOS – „✕ Zamknij” w prawym górnym rogu. W trybie edycji pulpitu pasek jest wyszarzony i nieaktywny (bez okręgu QR) – wyjście tylko przez „Gotowe”; w jego miejscu pojawia się pasek „Usunięto widżet … · Cofnij”. Po usunięciu widżetu pozostałe przesuwają się bez luki, samotny widżet w rzędzie zajmuje całą szerokość, pusty rząd się zwija (C5).
- **Usługi** (decyzja autora 22.11.2026): jedna przewijana lista wszystkich usług pogrupowana kategoriami (etykieta sekcji + karta z wierszami: ikona kategorii, nazwa, jedno-liniowy podtytuł, „›”). Bez kafli kategorii, bez podziału na „najczęściej używane” i bez chipów kategorii. Pod nagłówkiem przypięty tytuł i pole „Szukaj usługi” (w prototypie nie da się wpisywać – dotknięcie pokazuje przykład wyszukiwania „mandat” z jednym wynikiem, ✕ czyści; wejście z paska zakładek zawsze zaczyna od pełnej listy); pole „Zapytaj asystenta” w nagłówku zostaje osobno. Pozycje bez ekranu pokazują komunikat „poza prototypem”.
- **Strefa ochronna pod okręgiem Kod QR**: okrąg wystaje 24 pt ponad pasek, więc stała treść (pola, paski „Cofnij”, przyciski) kończy się najpóźniej na y ≈ 724; ekrany z treścią niżej przewijają się z odstępem ≥ 110 pt na dole. Przycisk na środku paska to świadome odstępstwo od HIG (wzorzec z Androida), uzasadnione najczęstszą czynnością.
- **Tytuł podpulpitu**: „‹” + tytuł (Inter Bold 19), niewidoczny `Hotspot – Wstecz` 48×44.
- Treść, która może nie zmieścić się nad paskiem zakładek, przewija się (ramka ekranu z przewijaniem pionowym; przypięte: pasek statusu, nagłówek, tytuł z „‹” – oraz segmenty, jeśli są – i pasek zakładek; przewija się tylko lista). Ważne przyciski końcowe („Gotowe”) – na stałym pasku nad zakładkami.

## 2. Typografia

Font: **Inter** (SF Pro nie renderuje się po stronie serwera Figmy).

| Rola | Styl |
|---|---|
| Tytuł ekranu | Bold 19 (duże nagłówki 22) |
| Tytuł okna/dialogu | Semi Bold 17 – Bold 18 |
| Tytuł wiersza, przycisk | Semi Bold 14 |
| Tekst podstawowy | Regular / Medium 14 |
| Opis, podpis wiersza | Regular 12–13 |
| Nagłówek sekcji | Semi Bold / Bold 11, WERSALIKI, odstęp liter 4% |
| Metadane, etykiety pigułek | Medium 11 |

Do poprawy (przegląd, partia 3): 30% tekstów ma 11 px – docelowo minimum 12–13 px i obsługa większego tekstu (decyzja C2).

## 3. Kolory

| Token | Kolor | Użycie |
|---|---|---|
| Tekst główny | `#1B1C21` | tytuły, wartości |
| Tekst drugorzędny | `#5E626D` | opisy, etykiety, podpisy „Źródło”, nieaktywne cyfry – 6,1:1 na białym, 5,45:1 na `#F1F2F5` (do 27.11.2026 `#6B6F7B` = 4,48:1 na szarym tle, sekcja 5zr) |
| Akcent (gov) | `#0B57D0` | przyciski główne, linki, aktywna zakładka, zaznaczone radio |
| Tło akcentu | `#E8F0FD` | przyciski drugorzędne, karty informacyjne |
| Tło karty | `#FFFFFF` | karty i listy |
| Tło ekranu / pól | `#EEF0F4`, `#F1F2F5` | |
| Błąd / niebezpieczne | `#D4213D` (tło przycisku), `#B81A32` / `#9E141A` (tekst) | „Zadzwoń”, „Usuń”, statusy krytyczne |
| Sukces | `#1B6E3A` (tekst), `#E3F4EA` (tło) | „Opłacono”, „wysłano” |
| Ostrzeżenie | `#7A4A00`–`#854D0E` (tekst), `#FFF5E0` (tło), ramka `#F5C766` | „Tego nie da się cofnąć”, dane niezweryfikowane |
| Asystent | `#5938B0` / `#6B4AC7` | elementy asystenta (PLLuM) |

- Kontrast tekstu co najmniej **4,5:1** (WCAG 2.1 AA), z zapasem także na szarym tle (`#F1F2F5`, `#F1F3F7`) – dlatego jeden szary tekst `#5E626D` w całej aplikacji, bez jaśniejszych odcieni; dla zielonego i czerwonego tekstu na jasnym tle używamy ciemnych odcieni z tabeli.
- **Stan nieaktywny / wygasły** nie może oznaczać nieczytelnego tekstu: treść zostaje w szarym `#5E626D` (≥ 4,5:1), a stan niesie dodatkowy znak i słowo – np. wygasły kod BLIK (21x): cyfry przekreślone, pola z przerywaną szarą ramką, nad nimi „Ten kod BLIK wygasł” (27.11.2026).
- Stan nie może być przekazany tylko kolorem – zawsze też słowem („unieważniony”, „opłacono”).

## 4. Kształty i odstępy

- Promienie: karty 16–20, przyciski 12–14, pigułki i awatary 99 (pełne).
- Odstępy w pionie między blokami 12–16; w kartach padding 14–16.
- Siatka pulpitu: 4 kolumny, kafel 1×1 = 81 pt, odstęp 12 pt, 7 rzędów bez przewijania.

## 5. Komponenty

- **Przycisk główny**: niebieski `#0B57D0`, biały tekst Semi Bold 14, pełna szerokość, wysokość min. 44 (ujednolicone 25.11.2026: wszystkie przyciski ≥ 44 pt; małe przyciski w wierszach „Do zrobienia” i na ekranach edycji pulpitu 20* bez zmian; 26.11.2026 także przyciski okien dialogowych – `minHeight` 44, okno rośnie razem z przyciskiem). Jeden przycisk główny na ekran.
- **Przycisk drugorzędny**: tło `#E8F0FD`, niebieski tekst („Anuluj”, „Wróć do dokumentów”).
- **Przycisk niebezpieczny**: czerwone tło (np. „Zadzwoń” w ICE) albo czerwony tekst na jasnym tle („Usuń historię rozmów”) – zawsze z potwierdzeniem.
- **Wiersz listy**: ikona w kółku/kwadracie tła 32–34 pt, tytuł Semi Bold 14 + opis 12, po prawej `›`, przełącznik, `–`/`+` albo ołówek. Linia oddzielająca między wierszami jednej grupy. Grupy z nagłówkiem sekcji WERSALIKAMI; nie tworzymy grup jednoelementowych. Gdy wiersze na początku listy znikają zależnie od stanu (zmienne), linia oddzielająca jest u **dołu** tych wierszy, a nie u góry następnego – inaczej po ukryciu pierwszego wiersza nad listą zostaje pusta kreska.
- **Karta informacyjna**: niebieska (informacja, „Do czego służą”) albo żółta z ramką (ostrzeżenie, nieodwracalność, dane niezweryfikowane) – tytuł Bold + opis.
- **Kafel szybkiego dostępu** (ekran przed logowaniem): 171×62, ikona 38 + tytuł + podpis; teksty muszą się mieścić w 2 liniach (krótkie podpisy wielką literą: „Po zalogowaniu”, „Dane alarmowe”, „Numer alarmowy”; wyjątek – podpis, który dokańcza tytuł, np. „Zgubiłam / portfel”).
- **Radio i przełączniki**: zawsze działają (zmienne), zaznaczenie widoczne od razu, bez kroku w historii. Przełącznik zawsze 51×31 pt (jak systemowy UISwitch; decyzja autora 25.11.2026).
- **Pole dotyku**: minimum 44×44 pt; małe elementy dostają niewidoczny `Hotspot – 44`. Gdy zmieniasz akcję elementu, zmień ją też w jego `Hotspot – 44` – odtwarzacz reaguje na hotspot, nie na element pod nim.
- **Mapa** (05i, 27.11.2026): podkład z danych OpenStreetMap w spokojnych kolorach (ulice białe, główne jasnożółte, zieleń, budynki), etykiety ulic z białą obwódką; na wierzchu warstwy Figmy: trasa piesza (przerywana niebieska z białą obwódką), znacznik adresu (ciemne kółko z domkiem – adres, nie lokalizacja GPS), pinezka schronienia (czerwona z tarczą) i białe etykiety („Schronienie · 450 m”, „Twój adres”) – znaczniki różnią się kształtem i podpisem, nie tylko kolorem. W rogu zawsze „© OpenStreetMap contributors” (10 pt, `#3F434C` na białym 90%). Nie kopiujemy kafelków z tile.openstreetmap.org.

## 6. Wzorce interakcji

### Czynność urzędowa (zgłoszenie, wniosek, zastrzeżenie, wysłanie pisma)
1. **Formularz** z danymi z rejestru, wyborem (radio) i **ostrzeżeniem** przed przyciskiem, jeśli skutek jest nieodwracalny.
2. Przycisk nazywa czynność i sposób potwierdzenia: „Unieważnij – potwierdź Face ID”, „Podpisz i wyślij – potwierdź Face ID”. Obok „Anuluj”.
3. **Face ID**: karta 284 pt wyśrodkowana; tytuł „Potwierdź Face ID”, opis nazywa dokładnie każdą czynność („Unieważniasz dowód ABC •••••6”), podpowiedź „Dotknij ikony, aby potwierdzić”, „Użyj kodu PIN”, „Anuluj” (wraca bez zmiany stanu). Przejście dopiero po dotknięciu ikony – nigdy po czasie.
4. **Wynik**: ikona ✓, co się stało, kiedy i jak potwierdzono, szczegóły (numer sprawy, status słowem), sekcja **„CO DALEJ”** (następne kroki, przypomnienie, historia spraw, powrót). „Wstecz” z wyniku prowadzi do ekranu sprawy, nigdy do Face ID.
5. Stan po czynności widać wszędzie (dokumenty, pulpit, Sprawy – W toku, Pisma, Historia, wejścia, które prowadziłyby do powtórzenia czynności – np. „Wniosek złożony” zamiast drugiego formularza).

Rezerwacja terminu (np. wizyta po paszport) nie jest czynnością urzędową – bez Face ID, z wyraźnym przyciskiem „Zarezerwuj termin”.

### Nakładki i okna

- **Arkusz wyboru** (np. Kod QR): nakładka na cały ekran – przyciemnienie (#0E1220, 35%, dotknięcie zamyka) i biały arkusz od dołu z uchwytem, tytułem, ✕ (44 pt) i kartami opcji (ilustracja 56 pt, etykieta, tytuł 16 pt, opis 13 pt, „›”). Wybór opcji nawiguje do ekranu i zamyka arkusz, bez kroku w historii.
- Okno dialogowe (112, ICE, wyloguj, usuń historię, okna kroków asystenta, KW, podpis): wyśrodkowane, tytuł Bold, treść, przyciski na dole; zamyka „Zamknij” (nie „Anuluj” – decyzja autorki 28.11.2026, np. 112 i ICE przed logowaniem) albo dotknięcie tła. **Tło zawsze przyciemnione** (decyzja autorki 28.11.2026): nakładka ma rozmiar ekranu 393×852 – warstwa „Przyciemnienie” (#0E1220, 35%, bez akcji), nad nią karta „Okno” i cztery przezroczyste obszary „Tło – zamknij” wokół karty (CLOSE). Akcji zamknięcia nie dajemy na całe przyciemnienie – w odtwarzaczu dotknięcie pustego miejsca karty przechodzi do warstwy pod spodem i zamykało okno (to samo w arkuszu „Kod QR”: obszar zamykania tylko nad arkuszem). Ustawienia tła nakładki w Figmie (`overlayBackground`) nie da się zmienić przez Plugin API, dlatego przyciemnienie jest warstwą. **Nakładka 393×852 ma zaokrąglone rogi 55 pt i przycinanie** (jak ekran w ramie telefonu, 28.11.2026) – inaczej przyciemnienie i dolne rogi arkusza zasłaniają obrys telefonu. Nowa nakładka pełnoekranowa: `cornerRadius = 55`, `clipsContent = true`.
- **Okno z listą do zaznaczania** (np. „Lista do plecaka”, 27.11.2026; od 28.11 karta 500 pt, lista przewijana w środku – `overflowDirection` VERTICAL, ucięty wiersz na dole sygnalizuje przewijanie): szerokość 345 pt, tytuł, jedno-dwa zdania wstępu, wiersze ≥ 44 pt w całości klikalne (pole 24 pt z ramką `#5E626D` 2 pt; zaznaczone – niebieskie `#0B57D0` z białym ptaszkiem), etykieta w jednej linii, linia między wierszami, na dole źródło i jeden przycisk „Gotowe” (zamyka). Jeden wiersz na pozycję: w ramce „Pole” leżą oba stany pola (puste – widoczność `xOff`, zaznaczone – `x`), a wiersz przełącza je jednym CONDITIONAL (`x` = prawda → wyłącz, w przeciwnym razie włącz). Nie robimy par całych wierszy – odtwarzacz liczy ukryte wiersze do wysokości przewijania (pusta przestrzeń pod listą). Zaznaczenia w parach zmiennych `x`/`xOff` (`plecak/*`) – zostają po zamknięciu i ponownym otwarciu, bez kroku w historii. Okno informacyjne może prowadzić do takiej listy przyciskiem głównym nad „Rozumiem” (zamiana nakładki, nie druga nakładka na wierzchu).
- **Powitanie przed logowaniem**: domyślnie „Dzień dobry” bez imienia (minimum danych przed uwierzytelnieniem); „Cześć, Marto” tylko po włączeniu „Pokazuj imię w powitaniu” w edytorze ekranu przed logowaniem (decyzja autora 23.11.2026).
- **Podpowiedzi asystenta** (chipy nad polem wiadomości): mieszczą się w całości w szerokości ekranu, bez przewijania w bok i bez uciętego ostatniego chipu (osoby 65+ i słabowidzące nie przewijają w bok); najważniejsza ścieżka (np. „Zgubiłam portfel”) pierwsza.
- **Stan z jednym przyciskiem** (np. PESEL 14): status słowem i ikoną plus jeden przycisk czynności („Zastrzeż PESEL teraz” / „Cofnij zastrzeżenie”); bez dodatkowego przełącznika, który robiłby to samo (symulacja S6, 27.11.2026).
- **Zgubiony portfel (asystent)**: lista dokumentów z klikalnymi polami wyboru (domyślnie wszystkie); człowiek decyduje, co unieważnić/zastrzec. Przycisk nieaktywny przy zerze zaznaczeń; Face ID i wynik pokazują tylko zaznaczone pozycje; zaznaczenia trzymamy w zmiennych `zp/*` (decyzja autora 23.11.2026).
- **Edytor ekranu przed logowaniem** (22, 22c; decyzja autora 23.11.2026) wygląda jak arkusz wysuwany od dołu: przyciemniony pas u góry, jasny arkusz z zaokrąglonymi rogami i uchwytem, przypięty tytuł „‹ Ekran przed logowaniem” i tekstowe „Gotowe” w prawym górnym rogu paska tytułu (decyzja autora 25.11.2026; bez przycisku na dole); bez nagłówka aplikacji i paska zakładek.
- Face ID przed logowaniem: **nakładka nad prawdziwym ekranem logowania** (bez kopii ekranu w tle).
- Komunikat „Ta funkcja nie jest częścią prototypu” – tylko dla funkcji poza zakresem; liczba miejsc jest śledzona w audycie.
- Informacja o cofnięciu (np. usunięty widżet) – **pasek w ekranie** nad zakładkami („Usunięto widżet X · Cofnij”), nie nakładka blokująca dotyk.

### Nawigacja i stan
- Zmiana stanu na tym samym ekranie (radio, przełącznik, zakładka, wybór członka rodziny, zakres kodu) nie dodaje kroku do historii – robimy ją zmiennymi.
- „Wstecz” wraca do ekranu, z którego się przyszło; ekrany wyników prowadzą jawnie do ekranu nadrzędnego.
- Ta sama sprawa ma **tę samą nazwę** na wszystkich ekranach (pulpit, Sprawy, asystent), np. „OC Toyoty”, „Szczepienie Zofii”, „Zastrzeż numer PESEL”; bliskie terminy względnie („jutro, 19.10”), dalsze datą („do 12.04.2027”); „pilne” tylko przy czerwonym terminie.
- **Bez liczników na ikonach i widżetach** (decyzja autorki 27.11.2026): jedyna liczba spraw w aplikacji to licznik na zakładce Sprawy. Ustawienia pulpitu (20g) nie mają „Liczniki na ikonach” ani „Co liczyć” (sekcja nazywa się „Alerty”), opcje widżetu (20f) – „Licznik na ikonie”, grupa ikon (20i, 20j) nie ma plakietek ani „Pokazuj sumę liczników”.
- Edycja pulpitu tylko z Konta → „Edytuj pulpit”. Ołówek tylko na ekranie przed logowaniem i przy danych w Koncie (kontakt, ICE).
- **Konto** (awatar): dane osoby, kontakt i ICE, bezpieczeństwo i prywatność, pulpit i ekran przed logowaniem, aplikacja (upoważnienia, powiadomienia, pomoc, o aplikacji, język), „Wyloguj się”. Zastępuje dawne Profil i Więcej.

### Sprawy (decyzja C1 i nowa nawigacja, 16.11.2026)
- Jedno miejsce na sprawy i pisma: zakładka **„Sprawy”** w dolnym pasku, ekran z segmentami **Do zrobienia / W toku / Pisma / Historia** (pod tytułem, zmienne – bez kroku w historii). Wejście z paska zawsze otwiera „Do zrobienia”.
- Do zrobienia: terminy i rzeczy do załatwienia (mandat, pismo z US, zastrzeżenie PESEL, OC, podatek, szczepienie, ważność dokumentów). **Kolejność** (ta sama w Sprawach, w widżecie na pulpicie i w przeglądzie dnia asystenta; 27.11.2026): najpierw sprawy z bliskim terminem rosnąco (mandat – jutro, pismo z US – 26.10, OC – 29.10, podatek – 16.11, szczepienie – 30.11), potem zalecane bez terminu („Zastrzeż numer PESEL” – „zalecane”), na końcu odległe terminy (2027 i później). Widżet „Do zrobienia” 4×4 pokazuje 5 pierwszych pozycji: Mandat · Odpowiedz na pismo z US · OC Toyoty · Szczepienie Zofii · Zastrzeż numer PESEL; po wysłaniu odpowiedzi do US w miejsce pisma wchodzi „Podatek od nieruchomości” (zmienne pismo/niewyslane, pismo/wyslane), po zastrzeżeniu PESEL na końcu „Prawo jazdy · 5 pkt karnych”; odległe terminy (badanie techniczne 12.04.2027) tylko w Sprawach. Widżet 4×2: mandat i pismo (po wysłaniu – OC). **Czerwona kropka = sprawa liczona w liczniku Spraw** (wymaga Twojej reakcji: mandat, pismo, PESEL); pozostałe terminy mają kropkę pomarańczową (terminy) albo niebieską (ważność dokumentów) – liczba czerwonych kropek zawsze równa się licznikowi. Kropki są **wszędzie, gdzie jest lista spraw** (27.11.2026): w Sprawach i w widżecie „Do zrobienia” na pulpicie (każdy wiersz ma kropkę z lewej, opłacony mandat – zieloną), żeby już na pulpicie było widać, które sprawy liczy licznik. **Podpis pod nazwą sprawy w widżecie jest zawsze szary** (`#5E626D`, jak w pozostałych wierszach) – pilność niesie tylko kropka, bez czerwonego tekstu, żeby trzy sprawy z licznika wyglądały tak samo (27.11.2026, sekcja 5zp). Nad listą „Do zrobienia” w Sprawach jest legenda „● wymaga reakcji (licznik) · ● termin · ● ważność” – kolor nie jest jedynym nośnikiem znaczenia. W toku: złożone wnioski, wysłane pisma, wizyty (pusty stan z wyjaśnieniem). Pisma: dawna Skrzynka osobista (wymagające odpowiedzi i wcześniejsze). Historia: zdarzenia i sprawy załatwione w aplikacji (dawne Zakończone i Powiadomienia).
- Wejścia: pasek „Sprawy” i pulpit „Sprawy · +3 ›” (Do zrobienia), wynik czynności „Zobacz w Sprawach” (W toku), odsyłacze do pism (Pisma), asystent „Moje sprawy”. Pozycja „Odpowiedz na pismo z US” w Do zrobienia przełącza na Pisma bez kroku w historii. Powiadomienia push otwierają konkretną sprawę lub pismo; ich ustawienia są w Koncie.

### Ekran przed logowaniem
- Karta KDR (opcjonalna) + **jeden rząd**: 112 i jedno miejsce na kafel (domyślnie ICE; zamiennie Skanuj QR, bilet, portfel – przed logowaniem nie ma paska z przyciskiem Kod QR, więc kafel skanowania zostaje). Nic między kaflami a „Zaloguj się”. Żeby dodać inny kafel, trzeba usunąć obecny – „+” jest wtedy wyszarzony, z wyjaśnieniem.
- ICE na ekranie blokady telefonu (decyzja autora 24.11.2026): w edytorze ICE (08b) wiersz z przełącznikiem „Pokaż na ekranie blokady telefonu” (zmienne `ice/blokada`, `ice/blokadaOff`, domyślnie włączone) i przycisk „Zobacz podgląd ekranu blokady ›” → ekran 08f (ciemne tło, karta ICE; po wyłączeniu przełącznika zamiast karty informacja „ICE nie jest widoczne na ekranie blokady”; „Zamknij podgląd” = Wstecz). Ostrzeżenie „kto zobaczy te dane” mówi o telefonie także zablokowanym.
- Przed logowaniem żadnych danych wrażliwych: bez liczby i treści pism („Masz nowe pisma – zaloguj się…”), dane ICE dopiero po dotknięciu kafla.

## 7. Prywatność w interfejsie

- Numery dokumentów i PESEL maskowane poza ekranem samego dokumentu: `ABC •••••6`, `EP •••••29`, `•••••••7765`; pełne po odsłonięciu suwakiem (mDowód, Paszport) albo gdy „Ukrywaj dane” jest wyłączone (Konto).
- Ekran „Co widzi asystent” pokazuje i pozwala wyłączyć każdy dostęp asystenta; asystent nie używa danych spoza tej listy (np. kalendarza).

## 8. Język

- Polski, prosty, bez żargonu urzędowego tam, gdzie się da; nazwy urzędowe tam, gdzie są terminem („Badanie techniczne”, „Zgłoś utratę”).
- Jedna rzecz = jedna nazwa w całej aplikacji (ICE: „Informacje alarmowe (ICE)”; „Złóż wniosek o nowy dowód”; „Mój pojazd”).
- Przyciski czasownikiem i z konsekwencją („Unieważnij i zastrzeż – potwierdź Face ID”).
- **Okna popup: przycisk zamykający to „Zamknij”, nie „Anuluj”** (decyzja autorki 28.11.2026; okno 112 i ICE przed logowaniem). „Anuluj” zostaje tylko tam, gdzie użytkownik rezygnuje z rozpoczętej czynności: formularze czynności urzędowych, Face ID, płatność BLIK, potwierdzenia nieodwracalnych kroków (wylogowanie, usunięcie historii rozmów).
- Daty `dd.mm.rrrr` (w krótkich miejscach `dd.mm`, z dniem tygodnia „wt. 20.10, 10:30”), „dziś” = 18.10.2026.
- Asystent mówi „proponuję”, „sprawdziłem/am w …”, podaje źródło; nigdy „zrobiłem za Ciebie”.

## 9. Zgodność z iOS (HIG)

- Pole dotyku 44 pt, pasek zakładek na dole, „‹” wstecz w lewym górnym rogu, okna wyśrodkowane, Face ID z możliwością rezygnacji i kodu.
- Pola dotyku: każdy klikalny element mniejszy niż 44 pt ma niewidoczny „Hotspot – 44” z tą samą akcją (17.11.2026). Tekst na pulpicie ≥ 13 pt.
- Znane odstępstwa (partia 3 przeglądu): tekst 11 pt poza pulpitem (etykiety paska 12 pt), brak Dynamic Type i trybu ciemnego (własne ustawienia „Duży tekst”, „Motyw”), edytor ekranu przed logowaniem jako pełny ekran z zakładkami zamiast arkusza.

## 10. Realizacja w Figmie (skrót – szczegóły w `CLAUDE.md`)

- Stan w zmiennych kolekcji „Prototyp”; widoczność wiązana ze zmienną logiczną (pary `x` / `xOff`).
- Warunek „i/lub” – akcja warunkowa (CONDITIONAL, AND/OR) ustawia zmienną pochodną; nie owijamy elementu w ramkę z drugą zmienną (pusta ramka zostawia dziurę).
- Bez zawijania auto layoutu (wrap) dla elementów przełączanych zmiennymi – stałe rzędy.
- Kopie ekranów tylko dla innej treści, nigdy dla innego stanu.
