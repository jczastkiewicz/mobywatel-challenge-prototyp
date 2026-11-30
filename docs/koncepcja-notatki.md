# Koncepcja na mObywatel Challenge – notatki

Plik Figma: https://www.figma.com/design/BTUst7z9ztEXJW0dQlOt9n

## Pomysł (autor)
- szybki dostęp do używanych funkcji
- ikony i widżety jak w Androidzie
- dostęp do wybranych kart przed zalogowaniem (np. Karta Dużej Rodziny: tylko zdjęcie, kod QR, numer karty)
- alerty ważnych terminów urzędowych (wygasające dokumenty, OC, przegląd samochodu) – bez spraw prywatnych
- ukrywanie części danych przy okazywaniu, suwak odsłaniający resztę
- najczęściej używane: KDR, „Zeskanuj kod QR” (logowanie), recepty – każde ma podpulpit

## mKDR – jak działa dziś (regulamin mKDR 2.0.0)
- Kod QR przenosi dane mKDR użytkownika (w wersji mobilnej także członków rodziny); regulamin nie wymienia dokładnych pól.
- Kod zawiera czas wygenerowania; nowy kod generuje się po zamknięciu aplikacji lub wygaśnięciu sesji. Brak automatycznego odświeżania co X sekund.
- Odczyt: aplikacja mWeryfikator, która nie przechowuje danych.
- Ekran prezentacji mKDR ma zabezpieczenia wizualne: hologram z wizerunkiem orła (kolory zmieniają się z żyroskopem), gilosz w tle (j.w.), zegar z aktualnym czasem w h:m:s.

## Decyzje w prototypie
- Persona: Marta Kowalska z oryginalnego prototypu (osoba=marta), „dziś” = 18.10.2026, rodzina: Tomasz, Antoni (12), Zofia (6), Jan (3). Numery KDR członków rodziny (2024/118 555–558) są wymyślone.
- Ekran logowania: widżet KDR z giloszem, hologramem z orłem i zegarem z sekundami; numer alarmowy 112; logowanie Face ID / PIN prowadzi do pulpitu.
- Przed zalogowaniem: dotknięcie kodu KDR powiększa go bez danych wrażliwych (zdjęcie, numer karty, QR, zegar). Na ekranie logowania jest ołówek; ołówek i kafel „+ Dodaj” prowadzą do logowania Face ID, a potem do ekranu „Ekran przed logowaniem” (włącznik szybkiego dostępu, widżety na ekranie logowania z kolejnością i usuwaniem, 112 zawsze, do dodania: bilet kolejowy, ICE; mDowód, mPrawo jazdy, recepty, skrzynka tylko po zalogowaniu). Ten sam ekran jest dostępny po zalogowaniu z Więcej, Profilu i ustawień pulpitu.
- Pokazywanie mKDR przed zalogowaniem to propozycja zmiany (dziś funkcja wymaga uruchomienia aplikacji) – opisać w zgłoszeniu jako opt-in z minimum danych.
- Autor zdecydował o użyciu godła i grafik z oryginalnego prototypu (logo, orzeł, karty), mimo że są wyłączone z licencji MIT.
- Każdy ekran w 3 częściach, nagłówek i stopka zawsze te same: nagłówek (logo z orłem → pulpit, asystent, skrzynka osobista, powiadomienia, awatar → profil), środek, dolne menu (Pulpit, Dokumenty, Kod QR, Usługi, Więcej).
- Jest tylko jeden pulpit (główny) i to on jest edytowalny – bez wielu pulpitów.
- Pulpit: siatka 4 kolumny, 1×1 = ikona (81 px, odstęp 12 px), stały rozmiar 7 rzędów bez przewijania: mDowód 4×2, KDR 2×2, Auto 2×2, Terminy 4×1, PESEL 2×1, Mandaty 2×1, ikony 1×1 (Skanuj QR, Recepty, Zdrowie, Podatki). Brak ikony „Dodaj”.
- Widżet Auto (2×2): WX 4521K Toyota Corolla, OC wygasa za 11 dni (Warta, do 29.10.2026), przegląd do 12.04.2027 → ekran Mój pojazd.
- Widżet Mandaty (2×1) z licznikiem 1: 100 zł do 19.10 → ekran Mandaty i punkty karne (e-mandat do zapłaty BLIK, 5/24 pkt z CEPiK, historia opłaconych). Mandat i historia są wymyślone na potrzeby prototypu.
- Liczniki na ikonach = liczba spraw do załatwienia: Recepty 2 (otwarte recepty), Zdrowie 1 (szczepienie Jana do 30.11), Podatki 2 (rata podatku od nieruchomości + wezwanie z US), Mandaty 1, skrzynka 2. Te same liczniki na kategoriach w Usługach. Grupa ikon sumuje liczniki. *(Nieaktualne od 27.11.2026: liczników na ikonach nie ma, jedyna liczba spraw jest na zakładce Sprawy – `docs/ux-ui/zasady-ux-ui.md`.)*
- Edycja pulpitu: tryb edycji (usuń, zmiana rozmiaru, przeciąganie), galeria widżetów, opcje widżetu (rozmiar, styl, tło, akcja po dotknięciu, prywatność, przypięcie na górze, grupa, zamiana, duplikat, usuń), ustawienia pulpitu (siatka, rozmiar ikon, motyw, kontrast, animacje, wyprzedzenie alertów, kolejność, wypełnianie pustych pól, blokada układu, kopia w profilu), menu widżetu (ekran 20h, obecnie bez wejścia – przytrzymanie w Figmie kolidowało z kliknięciem), grupy ikon (przeciągnięcie ikony na ikonę).
- Podpulpit KDR: duży kafel użytkownika + kafle rodziny; zawsze widoczny tylko jeden kod QR (otwarcie kodu członka rodziny zasłania główny kod). Osobny ekran powiększonego kodu.
- Zakładka „Kod QR” to podpulpit z trzema równymi kaflami: Zeskanuj kod QR, Pokaż kod QR, Zeskanuj kod QR do podpisu kwalifikowanego.
- Recepty: kafle (lek, dla kogo, ważna do), po dotknięciu QR z kodem recepty; naraz otwarty jeden kod; powiększenie z dużym QR i szczegółami; jedna recepta może mieć kilka leków.
- mDowód: suwak ukrywa/odsłania PESEL i numer dowodu.
- Aplikacja rządowa nie ingeruje w rynek: przy OC brak porównywarki i ofert, tylko dane z UFG i informacja o automatycznym przedłużeniu.
- Font: Inter (SF Pro nie renderuje się po stronie serwera Figmy).
- Asystent: działa na polskim modelu PLLuM (podpis w nagłówku). Zasada: sam sprawdza i informuje, przygotowuje czynności, a każdą czynność urzędową potwierdza człowiek Face ID; nigdy nie działa sam. Nagłówek prowadzi do przeglądu dnia (pilne sprawy z przyciskami do ekranów, alert powodziowy dla nieruchomości z księgi wieczystej, nowość), dalej: baza wiedzy ze źródłem (poradnik bezpieczeństwa), najbliższe schronienie, zapis na szkolenie obronne, status wniosku o paszport. Ekran „Co widzi asystent” (Profil i pigułka PLLuM) z przełącznikami dostępu do danych. Pomysł Odyseusza (karty pokładowe) odłożony.

Źródło: https://www.mobywatel.gov.pl/mobywatel.mKDR.regulamin.2.0.0.pdf
