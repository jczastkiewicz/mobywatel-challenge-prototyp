# mObywatel, który pilnuje terminów – zgłoszenie do mObywatel Challenge

**Zespół:** auxeo.pl
**Wersja 4 · 30.11.2026** · termin zgłoszeń: **30.11.2026, do końca dnia (czas polski)**
**Zasady konkursu:** https://mobywatel.ai/ (sekcje „Zasady i pytania” i „Zgłoś”, odczyt 26.11.2026)
**Prototyp:** https://www.figma.com/proto/BTUst7z9ztEXJW0dQlOt9n/?node-id=17-185&starting-point-node-id=17-185&hide-ui=1&scaling=scale-down

Zgłoszenie wysyła się formularzem na stronie konkursu. Nie ma w nim miejsca na plik, a opis ma limit 4000 znaków. Dlatego dokument ma dwie części:
- **Część A** – gotowe treści pól formularza do wklejenia,
- **Część B** – pełna koncepcja: materiał na prezentację w Sejmie (10 najlepszych koncepcji) i ewentualny dodatkowy link.

Zasady nie podają kryteriów z wagami. Jedyna wskazówka: szukane są prototypy lepsze od prototypu mobywatel.ai – „prostsze, wygodniejsze, bardziej dostępne albo załatwiają więcej spraw”. Opis jest ułożony pod te cztery cechy.

## Przed wysłaniem – do sprawdzenia

- [x] **Link do prototypu działa bez logowania** – sprawdzone 28.11.2026 w czystej przeglądarce bez logowania (otwiera się ekran logowania prototypu). Udostępnianie „każdy z linkiem może oglądać” musi zostać do ogłoszenia wyników.
- [x] **Godło i oznaczenia mObywatela.** Prototyp organizatora jest na licencji MIT, ale bez godła, oznaczeń mObywatela i zdjęć osób z pokazu. Zasady mówią: „Zgłaszaj tylko materiały, do których masz prawa”. Decyzja zespołu (27.11.2026): godło zostaje.
- [x] **Zdjęcie osoby na karcie KDR** – pochodzi ze strony mObywatel Challenge (potwierdzenie zespołu, 28.11.2026).
- [x] **Formularz przyjmuje zgłoszenia** – sprawdzone 28.11.2026; blok „Nabór zakończony” w kodzie strony pojawia się po terminie (30.11.2026).
- [ ] Obie zgody w formularzu.

---

# Część A. Formularz zgłoszenia

| Pole formularza | Treść |
|---|---|
| Imię i nazwisko lub nazwa zespołu | Zespół auxeo.pl |
| E-mail | jc@auxeo.pl |
| Miejscowość | Wrocław |
| Zgłaszam jako | Zespół |
| Tytuł koncepcji | mObywatel, który pilnuje terminów |
| Link do klikalnego prototypu | https://www.figma.com/proto/BTUst7z9ztEXJW0dQlOt9n/?node-id=17-185&starting-point-node-id=17-185&hide-ui=1&scaling=scale-down |
| Dodatkowy link | film z przeklikania prototypu (do nagrania) albo link do Części B, jeśli będzie publiczna – **do decyzji zespołu** |
| Polskie modele i technologie | patrz niżej |
| Strona www | *(puste)* |

### Opis (3515 z 4000 znaków)

```text
PROBLEM, KTÓRY CHCEMY ROZWIĄZAĆ: Obywatel sam pilnuje dziesiątek terminów rozproszonych po różnych rejestrach i urzędach: ważność dowodu i paszportu, OC, badanie techniczne, mandat, odpowiedź na pismo z urzędu skarbowego, szczepienie dziecka. W sytuacji stresowej (zgubiony portfel, kolizja, narodziny dziecka) trudno ustalić, co i w jakiej kolejności zrobić i w którym urzędzie. mObywatel ma coraz więcej usług, ale każdy z nas używa innych. Ten sam układ dla wszystkich oznacza, że trzeba szukać funkcji, których używamy najczęściej. Niektóre dokumenty są potrzebne „od ręki”, np. Karta Dużej Rodziny przy kasie, a dziś trzeba najpierw zalogować się do aplikacji.

KOMU CHCEMY POMÓC: Każdemu, kto korzysta z mObywatela. W prototypie to Marta: mama trojga dzieci z Kartą Dużej Rodziny, kierowca, właścicielka mieszkania (dane fikcyjne).

NASZE ROZWIĄZANIE:
Proponujemy mObywatela, który nie tylko przechowuje dokumenty, ale również pilnuje spraw urzędowych i przypomina o nich, pokazuje na jednym edytowalnym pulpicie to, co jest ważne dla konkretnej osoby, prowadzi przez typowe sytuacje życiowe i pomaga je załatwić. Asystent AI działający na polskim modelu językowym PLLuM sprawdza, informuje i przygotowuje dokumenty, ale nigdy nie działa sam – każdą czynność urzędową potwierdza człowiek za pomocą Face ID albo PIN-u.

NAJWAŻNIEJSZE PUNKTY:
1. Alerty terminów urzędowych – aplikacja sama pokazuje terminy i przypomina o nich, zanim upłyną. Widżet „Do zrobienia” i zakładka Sprawy (Do zrobienia, W toku, Pisma, Historia) z jednym licznikiem spraw, które wymagają reakcji. Tylko terminy urzędowe, bez spraw prywatnych, zbędnych informacji i reklam.
2. Jeden edytowalny pulpit z widżetami – widok, który każdy układa po swojemu: widżety mDowodu, Karty Dużej Rodziny, pojazdu, recept, mandatów. Edycja w jednym miejscu z łatwą nawigacją.
3. Szybki dostęp do najpotrzebniejszych informacji przed zalogowaniem – edytowalny widok np. z Kartą Dużej Rodziny z minimum danych, numerem 112 i jednym kaflem do wyboru (np. informacje alarmowe ICE).
4. Ukrywanie danych wrażliwych – prywatność domyślnie: PESEL i numery dokumentów zamaskowane i odsłaniane suwakiem.
5. Intuicyjna obsługa kodu QR – przycisk „Kod QR” w środku paska pozwala wybrać opcję: Zeskanuj kod, Pokaż mój kod albo Podpisz dokument.
6. Asystent PLLuM – asystent AI sprawdza, wyjaśnia i przygotowuje dokumenty, ale nic nie robi sam. Każdą czynność urzędową potwierdza człowiek za pomocą Face ID albo PIN-u, a przed operacją nieodwracalną widzi ostrzeżenie. Asystent podaje źródło (gov.pl, MSWiA, CERT Polska).

PRZEPROWADZONE TESTY: 108 ekranów i ok. 2800 interakcji przetestowaliśmy na wiele sposobów: automatyczny audyt połączeń (0 ślepych zaułków), 96 scenariuszy testowych sprawdzanych automatycznie (78 przeklikaliśmy w przeglądarce w pełnym przebiegu, a po każdej kolejnej zmianie – scenariusze, których dotyczyła), przegląd heurystyk Nielsena i WCAG, test z pięcioma osobami, terminy i procedury sprawdzone w ustawach (ISAP) i na gov.pl.

RYZYKA, KTÓRE ZNAMY: Na pulpicie jest dużo danych. Kolejnym krokiem powinna być więc opcja dużego tekstu i widżetów dla seniorów oraz umożliwienie zmiany układu na 1-kolumnowy. Trzeba przeanalizować również potrzeby osób z niepełnosprawnościami. Widżety wymagają stałego dostępu do rejestrów (CEPiK, UFG, IKP, e-Urząd Skarbowy), dlatego każdy widżet ma pokazywać datę aktualizacji i czytelny stan, gdy brakuje danych. Niewrażliwe dane są widoczne przed zalogowaniem – to zmiana w stosunku do obecnych zasad.
```

### Polskie modele i technologie

```text
Asystent AI jest zaprojektowany na polskim modelu językowym PLLuM (podpis w interfejsie). Asystent ma dostęp tylko do tych danych, które udostępni mu użytkownik (ekran „Co widzi asystent” z wyłącznikami dostępu do danych). W klikalnym prototypie rozmowy są przygotowanymi scenariuszami – model nie jest podłączony.
```

---

# Część B. Pełna koncepcja

## 1. W skrócie

Proponujemy mObywatela, który nie tylko przechowuje dokumenty, ale **pilnuje spraw obywatela z administracją**: pokazuje na jednym edytowalnym pulpicie to, co jest ważne dla konkretnej osoby, przypomina o terminach urzędowych, prowadzi przez typowe sytuacje życiowe i pomaga je załatwić. Asystent działający na polskim modelu językowym **PLLuM** sprawdza, informuje i przygotowuje sprawy, ale **nigdy nie działa sam** – każdą czynność urzędową potwierdza człowiek Face ID (albo PIN).

Najważniejsze elementy:

1. **Jeden edytowalny pulpit z widżetami** – dokumenty, sprawy do załatwienia, pojazd, Karta Dużej Rodziny, recepty, zdrowie, podatki.
2. **Szybki dostęp przed zalogowaniem (opt-in)** – karta KDR z minimum danych, numer 112 i jeden kafel do wyboru (np. informacje alarmowe ICE).
3. **Alerty terminów urzędowych** – wygasające dokumenty, OC, badanie techniczne, mandat, pismo z urzędu skarbowego. Bez spraw prywatnych.
4. **Ukrywanie danych wrażliwych** – PESEL i numery dokumentów zamaskowane poza samym dokumentem, odsłaniane suwakiem.
5. **Asystent PLLuM** – przegląd dnia, wyjaśnianie pism, sytuacje życiowe (zgubiony portfel, stłuczka, narodziny dziecka, podejrzany SMS, powódź), zawsze ze źródłem.
6. **Ścieżki urzędowe od początku do końca** – formularz, ostrzeżenie, Face ID, wynik z sekcją „Co dalej”, a stan sprawy widać w całej aplikacji.

## 2. Problem

**[założenie: opis problemu na podstawie naszej koncepcji, nie danych z badań]**

- Obywatel sam pilnuje dziesiątek terminów rozproszonych po różnych rejestrach i urzędach: ważność dowodu i paszportu, OC, badanie techniczne, mandaty, raty podatku, odpowiedzi na pisma, szczepienia dzieci. Informacja o terminie zwykle przychodzi pocztą albo wcale.
- mObywatel ma coraz więcej usług, ale każdy używa innych. Ten sam układ dla wszystkich oznacza, że trzeba szukać funkcji, których używamy najczęściej (u nas: Karta Dużej Rodziny, logowanie kodem QR, recepty).
- W sytuacji stresowej (zgubiony portfel, kolizja, narodziny dziecka) trudno ustalić, co i w jakiej kolejności zrobić i w którym urzędzie.
- Niektóre dokumenty są potrzebne „od ręki”, np. Karta Dużej Rodziny przy kasie, a dziś trzeba najpierw zalogować się do aplikacji.

## 3. Dla kogo – persona

**Marta Kowalska** (dane fikcyjne), Warszawa, matka trojga dzieci (12, 6 i 3 lata), posiadaczka Karty Dużej Rodziny dla całej rodziny, kierowca (Toyota Corolla), właścicielka mieszkania z księgą wieczystą. W prototypie „dziś” to niedziela 18.10.2026. W tym dniu Marta ma: OC wygasające za 11 dni, nieopłacony e-mandat z terminem na jutro, wezwanie z urzędu skarbowego z terminem odpowiedzi 26.10, szczepienie Zofii, niezastrzeżony numer PESEL.

**[założenie]** Persona reprezentuje aktywnego użytkownika mObywatela w wieku produkcyjnym. Osoby starsze i osoby z niepełnosprawnościami opisujemy w ryzykach (sekcja 9).

## 4. Rozwiązanie

### 4.1. Edytowalny pulpit z widżetami
- Jeden pulpit (bez wielu pulpitów) na siatce 4 kolumn: widżety mają rozmiary 1×1 (ikona) do 4×2 (mDowód). Widżety pokazują stan, a nie tylko skrót: „OC wygasa za 11 dni”, „5 pkt karnych”, „Do zrobienia”.
- Edycja tylko z Konta → „Edytuj pulpit” (żeby przypadkowo nie przestawić układu): usuwanie z paskiem „Usunięto widżet · Cofnij”, galeria widżetów, zmiana rozmiaru, kolejność, grupy ikon.
- Podpulpity dla najczęściej używanych funkcji: KDR z kafelkami członków rodziny (zawsze widoczny tylko jeden kod QR), recepty z kodem rozwijanym na miejscu, Kod QR (skanowanie, pokazanie kodu, podpis kwalifikowany).

### 4.2. Szybki dostęp przed zalogowaniem (opt-in)
- Ekran logowania: karta KDR (opcjonalna), numer 112 i **jedno** miejsce na kafel do wyboru (ICE, bilet kolejowy, skanowanie kodu QR, „Zgubiłam portfel”). Nic więcej, żeby ekran pozostał prosty.
- Karta KDR przed logowaniem pokazuje tylko zdjęcie, numer karty i kod QR – z zabezpieczeniami, które ma dzisiejsza mKDR (hologram z orłem, gilosz, zegar z sekundami). Dane wrażliwe są dostępne dopiero po zalogowaniu.
- Powitanie domyślnie bez imienia („Dzień dobry”); liczba i treść pism przed logowaniem się nie pojawiają.
- Zmiana zawartości tego ekranu wymaga Face ID.
- **To propozycja zmiany obecnej zasady** – dziś mKDR wymaga uruchomienia aplikacji. Dlatego funkcja jest domyślnie ograniczona do minimum i w pełni wyłączalna.

### 4.3. Informacje alarmowe (ICE)
- Kontakt alarmowy, grupa krwi, alergie i leki wpisuje sam użytkownik w Koncie. Widać je na ekranie przed logowaniem, a w koncepcji także na ekranie blokady telefonu (domyślnie włączone, z przełącznikiem i podglądem „co zobaczy osoba postronna”).
- Aplikacja jasno mówi, że dane nie są zweryfikowane przez lekarza i nie pochodzą z Internetowego Konta Pacjenta, oraz że widzi je każdy, kto weźmie telefon.
- **[założenie]** Sposób wyświetlania na ekranie blokady zależy od systemu (iOS/Android) i wymaga uzgodnienia z dostawcami systemów.

### 4.4. Alerty terminów urzędowych i jedno miejsce na sprawy
- Widżet „Do zrobienia” na pulpicie i zakładka **Sprawy** w dolnym pasku z segmentami: Do zrobienia · W toku · Pisma · Historia.
- Jedna liczba w całej aplikacji: licznik spraw, które wymagają reakcji (mandat do zapłaty, pismo czekające na odpowiedź, niezastrzeżony PESEL). Licznik maleje, gdy sprawa jest załatwiona.
- Tylko terminy urzędowe – bez kalendarza prywatnego. Ta sama sprawa ma tę samą nazwę wszędzie („OC Toyoty”, „Szczepienie Zofii”).
- Aplikacja rządowa nie wchodzi w rynek: przy OC nie ma porównywarki ani ofert, tylko dane z Ubezpieczeniowego Funduszu Gwarancyjnego i informacja o automatycznym przedłużeniu umowy.

### 4.5. Ukrywanie danych wrażliwych
- PESEL i numery dokumentów są maskowane wszędzie poza ekranem samego dokumentu (`ABC •••••6`, `•••••••7765`).
- Na mDowodzie i paszporcie suwak odsłania i ukrywa PESEL oraz numer dokumentu.
- „Potwierdź dane” pozwala wybrać zakres kodu QR: tożsamość, pełnoletność (bez zdjęcia i nazwiska) albo prawo jazdy – pokazujemy tylko tyle, ile trzeba.

### 4.6. Asystent na polskim modelu PLLuM
- Wejście z pola „Zapytaj asystenta” w nagłówku każdego ekranu.
- **Przegląd dnia**: pilne sprawy z przyciskami prowadzącymi do właściwych ekranów, ostrzeżenie powodziowe dla nieruchomości z księgi wieczystej, nowości.
- **Sytuacje życiowe**: zgubiony portfel (wybór, co unieważnić i zastrzec), stłuczka (kiedy oświadczenie, a kiedy Policja), narodziny dziecka (USC w 21 dni, 800+), podejrzany SMS (przekaż na 8080), powódź (lista do plecaka ewakuacyjnego do zaznaczania, ewakuacja, najbliższe schronienie na mapie – w prototypie poglądowa mapa z danych OpenStreetMap, w aplikacji dane z mapy MSWiA „Gdzie się ukryć”).
- **Wyjaśnianie pism**: asystent tłumaczy wezwanie z urzędu skarbowego i przygotowuje odpowiedź, którą człowiek czyta, podpisuje i wysyła.
- **Zasady**: asystent mówi „proponuję – sprawdź przed potwierdzeniem”, podaje źródło (gov.pl, MSWiA, CERT Polska), korzysta tylko z danych z listy „Co widzi asystent” w Koncie. Każdy dostęp można wyłączyć, historię rozmów – usunąć.
- **[założenie]** Wybór PLLuM uzasadniamy tym, że to polski, otwarty model rozwijany przez polskie instytucje naukowe, co ułatwia przetwarzanie danych w kraju i dobre rozumienie języka urzędowego. Szczegóły wdrożenia (hosting, wersja modelu, ocena jakości odpowiedzi) wymagają decyzji operatora aplikacji.

## 5. Człowiek potwierdza każdą czynność urzędową

Wszystkie czynności urzędowe w prototypie mają ten sam wzorzec:

1. **Formularz** z danymi z rejestru i, jeśli skutek jest nieodwracalny, z ostrzeżeniem „Tego nie da się cofnąć”.
2. **Przycisk nazywa czynność i sposób potwierdzenia**: „Unieważnij – potwierdź Face ID”.
3. **Face ID** z opisem dokładnie tego, co się dzieje („Unieważniasz dowód ABC •••••6”), z kodem PIN jako rezerwą i z „Anuluj”, które nic nie zmienia.
4. **Wynik** z sekcją „Co dalej” (następne kroki, przypomnienie, link do Spraw). „Wstecz” nie wraca do Face ID.
5. **Stan widać wszędzie**: unieważniony dowód jest oznaczony na pulpicie i w Dokumentach, kod QR dowodu jest zablokowany, zamiast drugiego formularza pojawia się „Wniosek złożony”.

| Czynność | Potwierdzenie | Czy można cofnąć |
|---|---|---|
| Zgłoszenie utraty i unieważnienie dowodu lub paszportu | Face ID | nie |
| Zastrzeżenie i cofnięcie zastrzeżenia PESEL | Face ID | tak |
| Wniosek o nowy dowód osobisty | Face ID | – (wymaga wizyty w urzędzie) |
| Odpowiedź na pismo z urzędu skarbowego | Face ID | nie |
| Zapis na szkolenie obronne | Face ID | tak |
| Logowanie do e-Urzędu kodem QR | Face ID | – |
| Płatność (mandat, podatek) | BLIK | nie |
| Rezerwacja wizyty po paszport | przycisk (to nie czynność urzędowa) | tak |

W prototypie okno Face ID jest symulacją (dotknięcie ikony). W aplikacji będzie to systemowe okno Face ID / Touch ID / odcisku palca.

## 6. Ścieżki urzędowe w prototypie

Każdą ścieżkę da się przeklikać od początku do końca:

| Ścieżka | Przebieg |
|---|---|
| Zgubiony portfel | asystent → wybór dokumentów do unieważnienia i zastrzeżenia → ostrzeżenie → Face ID → wynik tylko dla zaznaczonych pozycji |
| Utrata dowodu i nowy dowód | mDowód → Zgłoś utratę → Face ID → dowód unieważniony → wniosek o nowy dowód (wybór urzędu) → Face ID → „wizyta w urzędzie w ciągu 30 dni” |
| Utrata paszportu i wizyta | Paszport → Zgłoś utratę → Face ID → umówienie wizyty w punkcie paszportowym |
| Zastrzeżenie PESEL | pulpit „Zastrzeż” → Face ID → zastrzeżony; cofnięcie do wybranej daty albo bezterminowo |
| Mandat | pulpit „Zapłać” → BLIK → opłacono; mandat znika z „Do zrobienia”, w historii zostaje wpis |
| Pismo z urzędu skarbowego | Sprawy → Pisma → asystent wyjaśnia → przygotowana odpowiedź → Face ID → wysłano, UPO w Pismach |
| Logowanie kodem QR | skaner → potwierdzenie logowania → zalogowano |
| Szkolenie obronne | przegląd dnia → wybór terminu → Face ID → zapisano, dodaj do kalendarza |
| Księga wieczysta | treść księgi, zamówienie odpisu, udostępnienie numeru |
| Edycja pulpitu i ekranu przed logowaniem | usuń / przywróć widżet, dodaj bilet lub ICE przed logowaniem, wyłącz szybki dostęp |

Terminy i procedury w treściach (np. 30 dni na wizytę po wniosku o dowód, 21 dni na zgłoszenie urodzenia, znikanie punktów karnych rok od opłacenia mandatu, zgłoszenie SMS-a na 8080) są sprawdzone w źródłach pierwotnych: ustawach w ISAP, gov.pl, zus.pl, cert.pl. Wykaz źródeł: `docs/biznes/zasady-biznesowe.md`, sekcja 5. Kwot, które się zmieniają (opłaty), nie podajemy – odsyłamy do strony urzędu.

## 7. Jak sprawdzaliśmy prototyp

- **Prototyp**: 108 ekranów, ok. 2 800 interakcji w Figmie, stan aplikacji w zmiennych (zastrzeżony PESEL, opłacony mandat czy unieważniony dowód „pamiętają się” na wszystkich ekranach).
- **Automatyczny audyt** po każdej partii zmian: 0 zepsutych połączeń, 0 ekranów nieosiągalnych, 0 ślepych zaułków.
- **Scenariusze regresji**: 96 scenariuszy (nawigacja, czynności urzędowe, asystent, stan łączony) sprawdzanych automatycznie w pliku Figmy. Pełny przebieg na żywo w przeglądarce objął 78 scenariuszy (17.11.2026); po każdej kolejnej zmianie przeklikujemy scenariusze, których ona dotyczy.
- **Przegląd ekspercki**: heurystyki Nielsena, zgodność z wytycznymi iOS (pola dotyku 44 pt, przełączniki systemowe), kontrast WCAG 2.1 AA.
- **Testy z użytkownikami**: pięć osób testujących przeklikało prototyp. Najważniejsze uwagi („Wstecz” wracało na pulpit, nie dało się odkryć usuwania widżetów, „za dużo spraw na pulpicie”) zostały poprawione albo opisane jako ryzyko.
- **Weryfikacja faktów** każdej nowej treści w oficjalnych źródłach.

## 7a. Czym różni się od prototypu mobywatel.ai

Poprzeczką konkursu jest prototyp, w którym sprawy załatwia się rozmową z asystentem AI. Nasza koncepcja idzie w stronę „prostszy, wygodniejszy, bardziej dostępny, więcej spraw”:

| Prototyp mobywatel.ai | Nasza koncepcja |
|---|---|
| Głównym wejściem jest rozmowa z asystentem | Sprawy i terminy widać od razu na pulpicie i w zakładce Sprawy, bez pisania; asystent jest jednym z wejść |
| Użytkownik musi zapytać | Aplikacja sama przypomina, zanim minie termin |
| Asystent prowadzi sprawę | Asystent sprawdza i przygotowuje, a każdą czynność urzędową potwierdza człowiek Face ID, z ostrzeżeniem przed nieodwracalną |
| Ten sam ekran główny dla wszystkich | Jeden pulpit, który każdy układa po swojemu |
| – | Minimum danych przed zalogowaniem i przy okazywaniu dokumentów, lista „Co widzi asystent” z wyłącznikami |

**[założenie]** Porównanie opiera się na opisie prototypu na stronie mobywatel.ai, nie na przeklikaniu go.

## 8. Mocne strony

- **Personalizacja bez chaosu**: jeden pulpit, edycja w jednym miejscu, przewidywalny nagłówek i pasek zakładek na każdym ekranie.
- **Aplikacja przypomina, zanim minie termin** – obywatel nie musi pilnować rejestrów.
- **Bezpieczny asystent**: pomaga zrozumieć sprawę i przygotować dokument, a decyzja zawsze zostaje po stronie człowieka. Przejrzysta lista danych, z których korzysta.
- **Prywatność domyślnie**: minimum danych przed logowaniem, maskowanie numerów, zakres kodu QR dopasowany do sytuacji.
- **Spójne ścieżki urzędowe**: ten sam wzorzec dla każdej czynności, czytelne ostrzeżenia przy czynnościach nieodwracalnych.
- **Neutralność państwa**: tylko oficjalne fakty i źródła, bez reklam i porównywania ofert.
- **Dojrzały prototyp**: działający stan, 96 scenariuszy testowych, sprawdzone fakty.

## 9. Ryzyka i jak je ograniczamy

| Ryzyko | Co proponujemy |
|---|---|
| **Gęstość pulpitu** – dużo informacji na małym ekranie; jedna z osób testujących uznała, że spraw jest „za dużo”. Osoby starsze mogą mieć trudność z małym tekstem. | Tekst na pulpicie co najmniej 13 pt; wariant „Duży tekst” z siatką 2 kolumn albo pulpit uproszczony; obsługa Dynamic Type i trybu ciemnego; widżety można usuwać. |
| **Zależność od API rejestrów** – widżety potrzebują stałych, aktualnych danych z CEPiK, UFG, IKP, e-Urzędu Skarbowego, PESEL, KW. | Każdy widżet pokazuje datę aktualizacji i źródło; przy braku danych – czytelny stan „nie udało się pobrać danych” zamiast nieaktualnej informacji; wdrażanie widżetów etapami, zaczynając od rejestrów z gotowym API. **[założenie: dostępność API nie była sprawdzana]** |
| **Karta KDR przed logowaniem** zmienia dzisiejszą zasadę. | Opt-in, minimum danych (zdjęcie, numer, kod QR), zabezpieczenia jak w mKDR, zmiana ustawień tylko po Face ID; do uzgodnienia z właścicielem usługi. |
| **ICE na ekranie blokady** – dane widzi każdy. | Dane wpisuje sam użytkownik, wyraźne ostrzeżenie, podgląd, przełącznik wyłączenia; zależy od możliwości iOS/Android. |
| **Błędy asystenta (halucynacje)** | Asystent nie wykonuje czynności, tylko proponuje; odpowiedzi ze źródłem; przed wysłaniem pisma człowiek czyta treść; ocena jakości odpowiedzi przed wdrożeniem. **[założenie]** |
| **Prawne podstawy niektórych przepływów** – np. podpis kwalifikowany „skan kodu + Face ID” to koncepcja, nie potwierdzona procedura. | Oznaczone w dokumentacji jako koncepcja; do konsultacji z właścicielami usług. |
| **Mała próba testów z użytkownikami** (pięć osób, bez pomiaru czasu i błędów). | Kolejny test na telefonie, w tym z osobami 65+, ze scenariuszami i mierzeniem czasu i błędów, przed kolejnym etapem. |

## 10. Co dalej

Zasady konkursu nie wymagają planu wdrożenia. Ten rozdział jest na prezentację w Sejmie.

1. Kolejny test na telefonie (w tym z osobami 65+), z pomiarem czasu i błędnych kliknięć.
2. Wariant pulpitu „Duży tekst” i pulpit uproszczony.
3. Lista rejestrów i API potrzebnych do widżetów, kolejność wdrożenia.
4. Uzgodnienie zmian zasad (KDR przed logowaniem, ICE na ekranie blokady) z właścicielami usług.
5. Pilotaż asystenta PLLuM na wąskim zakresie (wyjaśnianie pism, sytuacje życiowe) z oceną jakości odpowiedzi.

## 11. Uwagi formalne

- Dane w prototypie są fikcyjne. Prototyp nie jest usługą administracji publicznej.
- Punktem wyjścia był prototyp organizatora z mobywatel.ai (kod na licencji MIT). Godło i oznaczenia mObywatela, których używamy, są z tej licencji wyłączone (decyzja zespołu; patrz „Przed wysłaniem”).
- Font Inter zamiast SF Pro (ograniczenie renderowania w Figmie).
- Okno Face ID jest symulacją; funkcje poza zakresem pokazują komunikat „Ta funkcja nie jest częścią prototypu”.
