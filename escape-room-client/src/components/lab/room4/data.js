const BAZA = '/images/lab/room4/'

export const OBRAZY = {
    pokoj: `${BAZA}room4.png`,
}

// Kod do szuflady archiwalnej.
export const KOD_ARCHIWUM = '417'

// Teczki dokumentujące kolejne etapy projektu EON.
export const TECZKI = [
    {
        id: 'regeneracja',
        nazwa: 'Regeneracja komórek',
        numer: '4',
        opis: 'Pierwszy etap badań nad zatrzymaniem procesu starzenia.',
    },
    {
        id: 'stabilizacja',
        nazwa: 'Stabilizacja organizmu',
        numer: '1',
        opis: 'Drugi etap badań nad utrzymaniem regeneracji organizmu.',
    },
    {
        id: 'probaKoncowa',
        nazwa: 'Próba końcowa',
        numer: '7',
        opis: 'Ostatni etap eksperymentu EON.',
    },
]

// Przedmioty dostępne w pomieszczeniu.
export const PRZEDMIOTY = {
    kartaArchiwisty: {
        id: 'kartaArchiwisty',
        nazwa: 'Karta archiwisty',
        obraz: `${BAZA}karta-archiwisty.png`,
        opis: 'Karta umożliwiająca dostęp do głównego terminala archiwum.',
        rodzaj: 'narzedzie',
    },
}

// Dokumenty i raporty, które gracz może odczytać.
export const NOTATKI = {
    regeneracja: {
        tytul: 'Raport 01 – Regeneracja komórek',
        tresc: `
            PROJEKT EON
            ETAP 01 – REGENERACJA KOMÓREK

            Podczas eksperymentów zaobserwowano znaczne
            przyspieszenie procesu odnowy komórek.

            Uszkodzone tkanki zaczęły regenerować się
            w znacznie krótszym czasie.

            Badania wykazały możliwość zahamowania
            naturalnego procesu starzenia.

            Numer archiwalny: 4
        `,
        styl: 'papier',
    },

    stabilizacja: {
        tytul: 'Raport 02 – Stabilizacja organizmu',
        tresc: `
            PROJEKT EON
            ETAP 02 – STABILIZACJA ORGANIZMU

            Udało się utrzymać proces regeneracji
            przez dłuższy czas.

            Zaobserwowano jednak niekontrolowane
            zmiany w funkcjonowaniu organizmu.

            Pojawiły się pierwsze problemy
            z reakcjami neurologicznymi badanych.

            Numer archiwalny: 1
        `,
        styl: 'papier',
    },

    probaKoncowa: {
        tytul: 'Raport 03 – Próba końcowa',
        tresc: `
            PROJEKT EON
            ETAP 03 – PRÓBA KOŃCOWA

            Badani przestali wykazywać normalne
            reakcje świadomościowe.

            Pomimo utrzymania funkcji biologicznych
            nie odnotowano prawidłowej aktywności
            neurologicznej.

            Organizm zachował funkcje życiowe,
            jednak utracono możliwość nawiązania
            kontaktu z badanymi.

            Numer archiwalny: 7

            DOKUMENT OBJĘTY TAJEMNICĄ.
        `,
        styl: 'papier',
    },

    raportR1: {
        tytul: 'R1 – Raport o regeneracji',
        tresc: `
            Regeneracja komórek przebiegła pomyślnie.
            Wstępne wyniki potwierdzają skuteczność
            zastosowanej substancji.
        `,
        styl: 'papier',
    },

    raportR2: {
        tytul: 'R2 – Raport o stabilizacji',
        tresc: `
            Organizm utrzymuje przyspieszoną regenerację.
            Nie odnotowano jeszcze całkowitego
            zahamowania funkcji neurologicznych.
        `,
        styl: 'papier',
    },

    raportR3: {
        tytul: 'R3 – Raport z próby końcowej',
        tresc: `
            RAPORT KOŃCOWY PROJEKTU EON

            Proces starzenia został zatrzymany.

            Jednocześnie badani utracili zdolność
            prawidłowego reagowania na bodźce.

            Funkcje biologiczne są podtrzymywane,
            jednak świadomość badanych nie może
            zostać potwierdzona.

            ZALECENIE:
            Natychmiastowe zakończenie eksperymentu.
            Odizolowanie komory i zabezpieczenie próbek.
        `,
        styl: 'papier',
    },
    notatkaKierownika: {
        tytul: 'Prywatna notatka kierownika projektu',
        tresc: `
        NOTATKA PRYWATNA
        KIEROWNIK PROJEKTU EON

        Nie mogę już nazywać tego sukcesem.

        Po ostatniej dawce organizmy badanych
        nadal utrzymują wszystkie funkcje życiowe,
        jednak przestali reagować na głos,
        światło i dotyk.

        Ich parametry biologiczne pozostają stabilne,
        ale nie jesteśmy w stanie potwierdzić,
        czy zachowali świadomość.

        W oficjalnej dokumentacji zapisano:
        „Pełna stabilizacja organizmu”.

        To kłamstwo.

        EON-01 nadal wykazuje aktywność.
        Nie wiem, co dokładnie znajduje się
        po drugiej stronie szyby.

        Nie tak miała wyglądać nieśmiertelność.

        Nie chcę mieć z tym eksperymentem
        nic więcej wspólnego.

        Kierownik projektu
    `,
        styl: 'papier',
    },
}

// Dostępne raporty na głównym terminalu.
export const RAPORTY = [
    {
        id: 'R1',
        tytul: 'Raport o regeneracji',
        opis: 'Opis początkowych rezultatów badań.',
        notatka: 'raportR1',
        poprawny: false,
    },
    {
        id: 'R2',
        tytul: 'Raport o stabilizacji',
        opis: 'Opis kolejnego etapu eksperymentu.',
        notatka: 'raportR2',
        poprawny: false,
    },
    {
        id: 'R3',
        tytul: 'Raport z próby końcowej',
        opis: 'Dokument dotyczący ostatniej próby projektu.',
        notatka: 'raportR3',
        poprawny: true,
    },
]

// Kolejność procedury awaryjnej.
export const PROCEDURA_AWARYJNA = [
    {
        id: 'izolacjaKomory',
        symbol: 'A',
        nazwa: 'Izolacja komory eksperymentalnej',
        opis: 'Odizoluj komorę EON-01 od pozostałych systemów.',
    },
    {
        id: 'zabezpieczenieProbek',
        symbol: 'B',
        nazwa: 'Zabezpieczenie próbek',
        opis: 'Zabezpiecz próbki projektu EON.',
    },
    {
        id: 'odblokowanieSluzy',
        symbol: 'C',
        nazwa: 'Odblokowanie śluzy',
        opis: 'Zwolnij blokadę wyjścia awaryjnego.',
    },
]

// Teksty fabularne i komunikaty.
export const TEKSTY = {
    intro: `
        Przechodzisz do tajnego archiwum kompleksu badawczego.

        W pomieszczeniu znajdują się szafy z dokumentacją,
        stanowisko komputerowe oraz szklana komora
        eksperymentalna oznaczona symbolem EON-01.

        Na ekranie terminala widnieje komunikat:

        „PROJEKT EON – BADANIA NAD NIEŚMIERTELNOŚCIĄ.
        Dostęp do dokumentacji końcowej ograniczony.”

        Musisz odnaleźć dokumentację projektu,
        odkryć przyczynę zamknięcia laboratorium
        i uruchomić procedurę awaryjną.
    `,

    przejscie: `
        PROCEDURA AWARYJNA ZAKOŃCZONA.

        Komora eksperymentalna została odizolowana.
        Próbki projektu EON zostały zabezpieczone.
        Śluza wyjściowa jest odblokowana.

        Udało Ci się dotrzeć do tajnego archiwum
        i odkryć prawdę o badaniach nad nieśmiertelnością.

        Możesz opuścić kompleks.
    `,

    wskazowkaKod: `
        DOKUMENTACJA ARCHIWALNA

        Dokumenty należy odczytywać zgodnie
        z kolejnością etapów eksperymentu:

        1. Regeneracja komórek
        2. Stabilizacja organizmu
        3. Próba końcowa

        Kod dostępu odpowiada numerom
        przypisanym do poszczególnych etapów.
    `,

    prawdaOProjekcie: `
        Projekt EON miał doprowadzić do opracowania
        substancji zatrzymującej proces starzenia.

        Naukowcom udało się podtrzymać funkcje biologiczne
        organizmu i zahamować jego naturalne starzenie.

        Eksperyment zakończył się jednak katastrofą.
        Badani utracili normalne reakcje świadomościowe.

        Ciała pozostawały biologicznie aktywne,
        ale nie było możliwości potwierdzenia,
        czy badani nadal zachowali świadomość.
    `,

    nagranieKierownika: `
        „Jeżeli oglądasz to nagranie, dotarłeś
        do dokumentacji końcowej projektu EON.

        Udało nam się zatrzymać proces starzenia.
        Organizm przestał się rozpadać.

        Ale po kolejnych dawkach pacjenci
        przestali reagować.

        Ich ciała żyły, jednak nie byli już sobą.

        Nieśmiertelność okazała się naszym
        największym błędem.

        Zamknęliśmy kompleks.
        Dokumentacja miała nigdy nie ujrzeć światła dziennego.

        Przepraszam.”
    `,

    procedura: `
        PROCEDURA AWARYJNA EON-01

        W celu zabezpieczenia kompleksu
        należy wykonać trzy czynności:

        A – Izolacja komory eksperymentalnej.
        B – Zabezpieczenie próbek.
        C – Odblokowanie śluzy wyjściowej.

        Nieprawidłowa kolejność uniemożliwi
        zakończenie procedury.
    `,

    alertKoncowy: `
        ARCHIWUM PROJEKTU EON

        PRÓBKA: EON-01

        WYKRYTO AKTYWNOŚĆ.

        Stan próbki: AKTYWNA
        Świadomość: BRAK DANYCH
        Lokalizacja: SEKTOR 01

        Połączenie z komorą zostało utracone.
    `,
}

// Podpowiedzi od ogólnych do bardziej szczegółowych.
export const PODPOWIEDZI = {
    1: [
        'Rozejrzyj się po archiwum. Na biurku znajduje się prywatna notatka kierownika, a w szafkach oficjalna dokumentacja.',
        'Otwórz trzy teczki: Regeneracja komórek, Stabilizacja organizmu i Próba końcowa.',
        'Odczytaj numery teczek w kolejności etapów eksperymentu. Kod do szuflady to 417.',
    ],

    2: [
        'Otwarta szuflada zawiera kartę archiwisty.',
        'Zabierz kartę i użyj jej na głównym terminalu obok komory.',
        'Przejrzyj trzy raporty. Wybierz R3 – Raport z próby końcowej.',
    ],

    3: [
        'Raport R3 ujawnia konsekwencje eksperymentu. Musisz teraz zabezpieczyć archiwum.',
        'Otwórz panel awaryjny znajdujący się obok drzwi wyjściowych.',
        'Wykonaj czynności w odpowiedniej kolejności: A – izolacja komory, B – zabezpieczenie próbek, C – odblokowanie śluzy.',
    ],

    4: [
        'Procedura awaryjna została zakończona.',
        'Drzwi wyjściowe są już odblokowane.',
        'Kliknij bezpośrednio drzwi z napisem WYJŚCIE, aby opuścić archiwum.',
    ],
}

export const UKLAD = {
    pokoj: {
        // Szafy archiwalne po prawej stronie pomieszczenia.
        archiwum: [86, 3, 13, 62],

        // Dokumenty i teczki na biurku w lewym dolnym rogu.
        dokumenty: [1, 74, 43, 23],

        // Centralna szklana komora EON-01.
        komora: [38, 8, 19, 62],

        // Ekran głównego terminala na biurku.
        terminal: [59, 34, 13, 17],

        // Drzwi wyjściowe po prawej stronie.
        drzwi: [73, 25, 12, 40],

        // Niewielki panel z klawiaturą obok drzwi.
        panelAwaryjny: [83, 38, 4, 10],

        // Otwarta szuflada z dokumentami w prawym dolnym rogu.
        szuflada: [89, 70, 10, 19],
    },
}