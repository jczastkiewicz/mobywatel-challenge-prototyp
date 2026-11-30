# Kontekst projektu: prototyp mObywatel (Figma)

- Plik Figmy: `BTUst7z9ztEXJW0dQlOt9n`, strona „Prototyp”, ramki ekranów `iPhone – …`; punkt startowy: Logowanie `17:185`.
- Prototyp: `https://www.figma.com/proto/BTUst7z9ztEXJW0dQlOt9n/?node-id=17-185&starting-point-node-id=17-185&hide-ui=1&scaling=scale-down`
- Persona: Marta Kowalska; „dziś” = 18.10.2026. Dane fikcyjne.
- Język: polski (interfejs, dokumenty, komunikacja). Do osób w zespole zwracaj się neutralnie płciowo.

## Źródło prawdy
- Dokumenty: **repo** (`docs/`).
- Baza regresji połączeń: dane wtyczki `regresja` w pliku Figmy (zapisywane skryptem `narzedzia/figma/audyt-regresji.js`).
- Scenariusze: `docs/scenariusze.json` (dane dla testów); opis dla ludzi w `docs/baza-regresji-prototypu.md`. Nowy scenariusz dopisuj w obu miejscach.

## Zasady projektu (czytaj przed budowaniem i oceną ekranów)
- UX/UI: [`docs/ux-ui/zasady-ux-ui.md`](docs/ux-ui/zasady-ux-ui.md) – układ, typografia, kolory, komponenty, wzorce (czynność urzędowa, Face ID, nakładki), nawigacja, język.
- Biznes: [`docs/biznes/zasady-biznesowe.md`](docs/biznes/zasady-biznesowe.md) – charakter aplikacji, asystent, potwierdzanie czynności, prywatność, potwierdzone fakty, **dane persony** (jedyne źródło danych dla ekranów).
- Spis dokumentów: [`docs/README.md`](docs/README.md). Zmiana zasady = zmiana w tych plikach w tej samej partii.

## Zasady
- Aplikacja rządowa: bez porównywania ofert (np. ubezpieczeń), tylko oficjalne terminy i fakty, zawsze sprawdzone w źródłach: gov.pl, isap.sejm.gov.pl (akty prawne), zus.pl, podatki.gov.pl, cert.pl, strony ministerstw i urzędów. Media i blogi tylko pomocniczo. Kwot, które mogą się zmieniać, lepiej nie podawać.
- Asystent sprawdza i informuje, przygotowuje sprawy; każdą czynność urzędową potwierdza człowiek Face ID. Asystent nic nie robi sam.
- Ekran przed logowaniem: karta KDR (opcjonalna) + jeden rząd: 112 i jedno miejsce na kafel; nic nie dokładamy między kafle a „Zaloguj się”.
- Jeden edytowalny pulpit; edycja pulpitu tylko z Konta (awatar) → „Edytuj pulpit” (bez ołówka w nagłówku). Ołówek tylko na ekranie przed logowaniem i przy danych w Koncie (kontakt, ICE) – decyzje zespołu 15.11.2026.
- Nawigacja (decyzja zespołu 16.11.2026): nagłówek = orzeł, pole „Zapytaj asystenta”, awatar → Konto (dawne Profil + Więcej) – na wszystkich ekranach poza trybem edycji pulpitu, także na ekranach asystenta. Dolny pasek = komponent „Pasek nawigacji” (`629:5333`, wariant = aktywna zakładka): Pulpit · Dokumenty · Kod QR (środek; otwiera arkusz wyboru: Zeskanuj kod · Pokaż mój kod · Podpisz dokument – decyzja zespołu 27.11.2026) · Usługi · Sprawy. Pisma (dawna Skrzynka) i Historia (dawne Powiadomienia/Zakończone) to segmenty Spraw. Zmiany paska rób w komponencie, nie na ekranach.
- Stan (widżety, bilet, mandat, PESEL, dokumenty, przełączniki) trzymamy w zmiennych Figmy (kolekcja „Prototyp”), nie w kopiach ekranów.
- **Zmiana stanu na tym samym ekranie nie może dopisywać kroku do historii.** Przełączniki, zakładki wewnątrz ekranu, wybór członka rodziny, zakres kodu itp. robimy zmiennymi (SET_VARIABLE + widoczność), a nie nawigacją do kopii ekranu – inaczej „Wstecz” cofa po stanach zamiast wrócić do poprzedniego ekranu.
- Okna popup (np. 112 i ICE przed logowaniem): przycisk zamykający = „Zamknij”, nie „Anuluj” (decyzja zespołu 28.11.2026). „Anuluj” tylko przy rezygnacji z rozpoczętej czynności (formularz czynności urzędowej, Face ID, BLIK, potwierdzenie wylogowania/usunięcia).
- Ekran Face ID: przejście po dotknięciu ikony („Face ID – potwierdź”), pod nią podpowiedź i „Anuluj” (BACK do formularza) – bez przejścia po czasie. Ekran wyniku po Face ID: „Wstecz” nie wraca do ekranu Face ID – prowadzi jawnie do ekranu nadrzędnego.
- CONDITIONAL w Figmie zapisuje tylko **jeden warunek i „w przeciwnym razie”** – dalsze bloki giną bez błędu. Kilka przypadków = kilka osobnych CONDITIONAL po kolei, każdy z jednym warunkiem (np. licznik Spraw: 8 warunków na 3 flagi). Liczba w tekście = zmienna typu STRING (FLOAT nie da się związać z treścią).
- Warunek „i” robimy akcją CONDITIONAL z wyrażeniem AND, która ustawia zmienną pochodną; do niej wiążemy widoczność. Nie owijamy elementu w ramkę z drugą zmienną – pusta ramka w odtwarzaczu zachowuje wysokość (dziura w układzie). Auto layout z zawijaniem (wrap) nie przelicza się w odtwarzaczu po zmianie widoczności – używaj stałych rzędów.

## Praca w Figmie (Plugin API)
- `SET_VARIABLE`: `{type:'SET_VARIABLE', variableId, variableValue:{resolvedType:'BOOLEAN', type:'BOOLEAN', value}}`. Widoczność wiąże się tylko ze zmienną logiczną (bez negacji) – stan „wł./wył.” to para zmiennych `x` i `xOff`.
- Ekran przewijany: `overflowDirection='VERTICAL'`, a `numberOfFixedChildren` liczy **ostatnie** dzieci ramki (górne warstwy) – muszą to być pasek statusu, nagłówek, pasek zakładek (i stały pasek „Gotowe”, jeśli jest), czyli wszystkie dzieci poza „Treść” (ustaw `children.length - 1 - indexOf(Treść)`; jeśli wszystkie są przypięte, nic się nie przewija). Wstawienie dziecka do strefy przypiętej sam Figma zwiększa licznik – nie dodawaj ręcznie +1. Tytuł z „‹ Wstecz” (i segmenty, np. w Sprawach) leży w przypiętej ramce „Pasek tytułu (przypięty)” pod nagłówkiem; Treść ma odpowiednio większy odstęp u góry i ≥ 110 pt u dołu.
- Węzły TEXT nie mają `findAll`/`findOne` – sprawdzaj `'findAll' in node`.
- Skrypt `use_figma` jest atomowy – przy błędzie nic się nie zapisuje; nie klonuj węzła, który w tej samej pętli usuwasz.
- Małe linki dostają niewidoczny `Hotspot – 44` (44 px).
- Zrzuty z API Figmy (`get_screenshot`) nie pokazują wartości zmiennych – stan sprawdzaj w prototypie w przeglądarce.

## Test w przeglądarce
- Prototyp otwieraj w Chromium przez Playwright albo we wtyczce Claude w Chrome (przeglądarkę wybieraj po systemie przez `list_connected_browsers` – nazwy i identyfikatory się zmieniają).
- Pozycje kliknięć bierz z `narzedzia/figma/mapa-ekranu.js` (punkty ekranu 393×852) i przeliczaj skalą ze zrzutu; po zmianie rozmiaru okna mierz od nowa.
- Po kliknięciu ok. 2 s przerwy; ekran sprawdzaj po `node-id` w adresie karty. Przeładowanie zeruje zmienne.

## Po każdej partii zmian
1. `/audyt` (0 zepsutych, 0 nieosiągalnych, 0 ślepych zaułków, T1 bez błędów, scenariusze statycznie bez błędów).
2. Agent `tester-regresji` w trybie szybkim z listą zmienionych ekranów i wynikiem audytu z kroku 1 (tester go nie powtarza) (pełny – przed pokazem albo po dużej partii); dla nowych treści z faktami – `weryfikator-faktow`; dla nowych ekranów – `recenzent-ux`.
3. Poprawki, potem `/zapisz-baze` (baza w Figmie, `docs/`, commit i push).
Budowanie ekranów zostaje w głównej rozmowie – agenci tylko sprawdzają. Przeglądarki używa jeden agent naraz.

## Modele
- Model każdego agenta jest ustawiony w jego pliku (`.claude/agents/*.md`): powtarzalne sprawdzanie (testy regresji, fakty) – Sonnet, ocena jakości (recenzja UX) – Opus. Budowanie ekranów i decyzje – w głównej rozmowie.
