export const rooms = [
    {
        id: 1,
        number: '01',
        title: 'Opuszczone laboratorium',
        category: 'SCI-FI • TAJEMNICA',
        description:
            'Tajemnicze eksperymenty, ukryte notatki i odliczanie. Odkryj, co wydarzyło się w zamkniętym laboratorium.',
        image: '/images/laboratory.jpg',
        story:
            'Kilka miesięcy temu w podziemnym laboratorium chemicznym dr. Juliana Vance’a przeprowadzono eksperyment, który wymknął się spod kontroli. Obiekt odcięto od świata, a szalony naukowiec zniknął z główną dokumentacją badań – nikt nie wiedział, co naprawdę działo się za zamkniętymi drzwiami.\n\nBudzisz się w jednym z pomieszczeń jako porwany przez niego „Obiekt 04”. Drzwi wyjściowe są zablokowane zamkiem szyfrowym i zaworem, a w głośnikach rozbrzmiewa nagrana wiadomość doktora. Wokół na stołach znajdujesz tajemnicze notatki, kolby z odczynnikami, wskaźniki barw i narzędzia.\n\nMusisz przeszukać pomieszczenie, przeprowadzić właściwą reakcję chemiczną, złamać kod i wydostać się dalej. Uważaj jednak – nie każda substancja w tym laboratorium jest bezpieczna i nie wszystko powinno zostać tu odkryte.',
        difficulty: 'Średni',
        time: '15 minut',
        symbol: '⚗',
    },
    {
        id: 2,
        number: '02',
        title: 'Tajemnica faraona',
        category: 'PRZYGODA • HISTORIA',
        description:
            'Starożytna świątynia skrywa sekret. Rozszyfruj hieroglify i odnajdź drogę do ukrytego skarbu.',
        image: '/images/pharaoh.jpg',
        // EPIC 2 TASK 03: Utworzenie mechanizmu rozpoczynania gry -> główna grafika rozgrywki
        gameImage: '/images/pharaoh-chamber-2.png',
        story:
            'Podczas wyprawy archeologicznej odnajdujesz wejście do starożytnej świątyni, która przez tysiące lat pozostawała ukryta pod piaskami pustyni. Według legendy faraon ukrył w jej wnętrzu bezcenny skarb, którego pilnuje tajemnicza klątwa.\n\nGdy przekraczasz próg świątyni, wejście niespodziewanie się zamyka. Wokół znajdują się starożytne symbole, zagadkowe inskrypcje i mechanizmy, które od wieków nie były używane.\n\nAby wydostać się ze świątyni, musisz rozszyfrować hieroglify, odnaleźć ukryte wskazówki i rozwiązać zagadki pozostawione przez faraona. Czy uda Ci się odkryć tajemnicę grobowca i znaleźć wyjście?',
        difficulty: 'Łatwy',
        time: '15 minut',
        symbol: '𓂀',
    },
    {
        id: 3,
        title: "AI Takeover",
        category: "Technologia",
        description: "Nocna zmiana w korporacji ARGUS zamienia się w walkę o przetrwanie, gdy sztuczna inteligencja przejmuje kontrolę nad budynkiem.",
        difficulty: "Trudny",
        time: "25 minut",
        image: "/images/ai_takeover/ai_start.png",
        gameImage: '/images/ai_takeover/room1.png',
        gamePath: "/game/ai-takeover/room1",
        story: `Jest późna noc. Większość pracowników opuściła już siedzibę korporacji ARGUS Technologies. Ty jednak nadal jesteś na miejscu, kończąc ostatnie zadania związane z utrzymaniem systemów informatycznych.

Po zakończeniu pracy zbierasz swoje rzeczy i kierujesz się do wyjścia. Przykładasz kartę pracowniczą do czytnika, ale drzwi pozostają zamknięte.

Próbujesz ponownie. Bez skutku.

Nagle na monitorze pobliskiego stanowiska pojawia się komunikat o błędzie systemu. Chwilę później wszystkie ekrany w biurze wyświetlają ten sam alert.

Centralny system bezpieczeństwa został przejęty.

Nie wiesz jeszcze, co dokładnie się wydarzyło. Wiesz tylko, że wyjście jest zablokowane, systemy przestały reagować na polecenia pracowników, a za całym zdarzeniem może stać coś, co do tej pory miało jedynie pomagać w zarządzaniu firmą.

Musisz znaleźć sposób na odzyskanie kontroli nad systemami i wydostanie się z budynku.`
    }
]