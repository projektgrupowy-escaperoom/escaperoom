const BAZA = '/images/lab/room2/'

export const OBRAZY = {
    pokoj: `${BAZA}lab2.png`,
}

// Kolejność kolorów, które należy uzyskać podczas przygotowywania preparatu.
export const RECEPTURA = [
    'fioletowy',
    'zielony',
    'żółty',
]

// Możliwe reakcje pomiędzy odczynnikami.
export const REAKCJE = {
    'sniezynka+plomien': 'fioletowy',
    'plomien+biohazard': 'zielony',
    'biohazard+lisc': 'żółty',
    'sniezynka+biohazard': 'niebieski',
}

// Prawidłowa sekwencja symboli na panelu reaktora.
export const SEKWENCJA_SYMBOLI = [
    'trojkat',
    'kwadrat',
    'kolo',
    'romb',
]

// Przedmioty dostępne w pokoju.
export const PRZEDMIOTY = {
    karta: {
        id: 'karta',
        nazwa: 'Karta dostępu',
        ikona: '💳',
        opis: 'Karta umożliwiająca otwieranie zabezpieczonych szafek.',
        rodzaj: 'narzedzie',
    },

    notatka: {
        id: 'notatka',
        nazwa: 'Notatka z recepturą',
        ikona: '📄',
        opis: 'Dokument zawierający informacje o przygotowaniu preparatu.',
        rodzaj: 'notatka',
    },

    stabilizator: {
        id: 'stabilizator',
        nazwa: 'Stabilizator',
        ikona: '🧪',
        opis: 'Element niezbędny do przygotowania mieszanki.',
        rodzaj: 'narzedzie',
    },

    antidotum: {
        id: 'antidotum',
        nazwa: 'Gotowy preparat',
        ikona: '⚗️',
        opis: 'Preparat wymagany przez czytnik przy drzwiach.',
        rodzaj: 'narzedzie',
    },
    czytnik: {
        id: 'czytnik',
        nazwa: 'Czytnik dostępu',
        ikona: '📟',
        opis: 'Urządzenie służące do odblokowania drzwi laboratorium.',
        rodzaj: 'narzedzie',
    },
}

// Teksty fabularne i komunikaty.
export const TEKSTY = {
    intro: `
        Trafiasz do odizolowanego laboratorium chemicznego.
        Drzwi za Tobą zamykają się automatycznie, a system zabezpieczeń
        przechodzi w tryb blokady.

        W pomieszczeniu znajduje się reaktor, stanowisko do mieszania
        odczynników oraz panel sterowania. Musisz znaleźć sposób na
        przygotowanie odpowiedniego preparatu i uruchomienie wyjścia.
    `,

    przejscie: `
        Reaktor pracuje prawidłowo, a drzwi laboratorium zostały odblokowane.
        Udało Ci się ukończyć procedurę i uzyskać dostęp do kolejnego
        pomieszczenia.
    `,

    receptura: `
        PROTOKÓŁ A-17

        Przygotowanie preparatu wymaga wykonania trzech reakcji
        chemicznych w odpowiedniej kolejności.

        Każdy etap musi zakończyć się uzyskaniem właściwego koloru.
        Nieprawidłowa kombinacja nie zostanie zaakceptowana przez system.

        Trzy barwy wyznaczają drogę do ukończenia przemiany: najpierw głęboki fiolet, po nim żywa zieleń, a na końcu złocisty żółty. Zachowanie tej kolejności jest niezbędne do uzyskania właściwego preparatu.
    `,

    reakcje: `
        TABELA REAKCJI

        Śnieżynka + Płomień = Fioletowy

        Płomień + Liść = Zielony

        Biohazard + Liść = Żółty

        Śnieżynka + Biohazard = Niebieski
    `,

    sekwencja: `
        PANEL STEROWANIA REAKTOREM

        Zapisana sekwencja symboli:

        Trójkąt → Koło → Kwadrat → Romb

        Wprowadź symbole w podanej kolejności.
    `,
}

// Notatki, które można otworzyć w trakcie rozgrywki.
export const NOTATKI = {
    receptura: {
        tytul: 'Protokół A-17',
        tresc: TEKSTY.receptura,
        styl: 'papier',
    },

    reakcje: {
        tytul: 'Tabela reakcji',
        tresc: TEKSTY.reakcje,
        styl: 'papier',
    },

    sekwencja: {
        tytul: 'Zapis z panelu sterowania',
        tresc: TEKSTY.sekwencja,
        styl: 'papier',
    },
}

// Podpowiedzi od ogólnych do bardziej szczegółowych.
export const PODPOWIEDZI = {
    1: [
        'Rozejrzyj się po laboratorium i sprawdź kombinezon ochronny.',
        'W kieszeni kombinezonu znajduje się karta dostępu.',
        'Zabierz kartę, aby móc otworzyć zamkniętą szafkę.',
    ],

    2: [
        'W laboratorium znajduje się zamknięta szafka.',
        'Wybierz kartę dostępu w plecaku i użyj jej na szafce.',
        'W otwartej szafce znajdziesz protokół A-17 oraz stabilizator.',
    ],

    3: [
        'Do przygotowania preparatu potrzebujesz stabilizatora.',
        'Zabierz stabilizator z szafki.',
        'Wybierz stabilizator w plecaku i użyj go na stanowisku mieszania.',
    ],

    4: [
        'Przygotowanie preparatu wymaga wykonania trzech reakcji w odpowiedniej kolejności.',
        'Najpierw uzyskaj fioletowy, następnie zielony, a na końcu żółty.',
        'Wybieraj po dwa odczynniki. Reakcja zatwierdzi się automatycznie po wybraniu drugiego. Nieprawidłowa kombinacja nie zostanie zaliczona.',
    ],

    5: [
        'Po przygotowaniu wszystkich trzech kolorów odblokuje się panel podłogowy.',
        'Wprowadź sekwencję widoczną na ścianie.',
        'Symbole muszą zostać wprowadzone w dokładnie takiej kolejności. Błędna sekwencja zresetuje panel.',
    ],

    6: [
        'Po poprawnym wprowadzeniu sekwencji reaktor zostanie uruchomiony.',
        'Wybierz przygotowany preparat w plecaku i użyj go na reaktorze.',
        'Reaktor wyda czytnik dostępu. Wybierz czytnik w plecaku i użyj go na drzwiach laboratorium.',
    ],

    7: [
        'Drzwi laboratorium zostały odblokowane.',
        'Podejdź do wyjścia.',
        'Kliknij wyjście, aby przejść do kolejnego pomieszczenia.',
    ],
}

// Położenie hotspotów w głównym widoku pokoju.
// Format: [lewy %, górny %, szerokość %, wysokość %].
export const UKLAD = {
    pokoj: {
        // Żółty kombinezon ochronny po lewej stronie reaktora
        kombinezon: [25.5, 6, 9.5, 49],

        // Szafka z kolorowymi fiolkami na stole
        szafka: [33.5, 44, 12.5, 24],

        // Papierowa tablica z recepturą w lewym dolnym rogu
        odczynniki: [1.5, 58, 25.5, 37],

        // Kolba i podgrzewane stanowisko mieszania
        stolMieszania: [27, 50, 10, 30],

        // Duży szklany reaktor na środku
        reaktor: [45.5, 0, 20.5, 68],

        // Panel z symbolami na ścianie
        panelSymboli: [68, 24, 12, 18],

        // Okrągła platforma na podłodze
        platforma: [52, 69, 20, 19],

        // Drzwi bezpieczeństwa po prawej
        drzwi: [82, 12, 15.5, 55],

        // Czytnik kart przy drzwiach
        czytnik: [84.5, 32, 3, 9],
    },
}