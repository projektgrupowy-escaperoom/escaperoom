import { useCallback, useMemo, useState } from 'react'

import {
    KOD_ARCHIWUM,
    TECZKI,
    RAPORTY,
    PROCEDURA_AWARYJNA,
    PRZEDMIOTY,
    NOTATKI,
    TEKSTY,
} from './data'

const POCZATKOWY_STAN = {
    teczkiOdczytane: [],
    szufladaOtwarta: false,
    kartaZabrana: false,
    kartaUzyta: false,
    raportZweryfikowany: false,
    raportOdczytany: null,
    procedura: [],
    proceduraZakonczona: false,
    komoraOdizolowana: false,
    probkiZabezpieczone: false,
    drzwiOtwarte: false,
}

export function useRoom4() {
    const [faza, setFaza] = useState('intro')
    const [widok, setWidok] = useState('pokoj')
    const [stan, setStan] = useState(POCZATKOWY_STAN)

    const [plecak, setPlecak] = useState([])
    const [notatki, setNotatki] = useState([])
    const [dziennik, setDziennik] = useState([
        'Rozpoczęto przeszukiwanie tajnego archiwum projektu EON.',
    ])

    const [wybrany, setWybrany] = useState(null)
    const [otwartaNotatka, setOtwartaNotatka] = useState(null)

    const [komunikat, setKomunikat] = useState(
        'Rozejrzyj się po archiwum. Sprawdź szafy, dokumenty i terminal.'
    )

    const dodajWpis = useCallback((tekst) => {
        setDziennik((poprzednie) => [tekst, ...poprzednie])
    }, [])

    const pokazKomunikat = useCallback((tekst) => {
        setKomunikat(tekst)
    }, [])

    // Dodawanie przedmiotów do ekwipunku.
    const dodajDoPlecaka = useCallback((id) => {
        if (!PRZEDMIOTY[id]) return

        setPlecak((poprzednie) => {
            if (poprzednie.includes(id)) return poprzednie
            return [...poprzednie, id]
        })

        dodajWpis(
            `Zebrano przedmiot: ${PRZEDMIOTY[id].nazwa}.`
        )
    }, [dodajWpis])

    // Usuwanie przedmiotów z ekwipunku.
    const usunZPlecaka = useCallback((id) => {
        setPlecak((poprzednie) =>
            poprzednie.filter((item) => item !== id)
        )

        setWybrany((poprzedni) =>
            poprzedni === id ? null : poprzedni
        )
    }, [])


    // Otwieranie dokumentów.
    const otworzNotatke = useCallback((id) => {
        const notatka = NOTATKI[id]

        if (!notatka) {
            pokazKomunikat('Nie można odczytać tego dokumentu.')
            return
        }

        setNotatki((poprzednie) =>
            poprzednie.includes(id)
                ? poprzednie
                : [...poprzednie, id]
        )

        setOtwartaNotatka(id)

        dodajWpis(`Odczytano dokument: ${notatka.tytul}.`)
    }, [dodajWpis, pokazKomunikat])

    const zamknijNotatke = useCallback(() => {
        setOtwartaNotatka(null)
    }, [])

    // Odczytywanie teczek archiwalnych.
    const otworzTeczke = useCallback((id) => {
        const teczka = TECZKI.find(
            (element) => element.id === id
        )

        if (!teczka) return

        if (!stan.teczkiOdczytane.includes(id)) {
            setStan((poprzedni) => ({
                ...poprzedni,
                teczkiOdczytane: [
                    ...poprzedni.teczkiOdczytane,
                    id,
                ],
            }))

            dodajWpis(
                `Odczytano teczkę: ${teczka.nazwa}. Numer archiwalny: ${teczka.numer}.`
            )
        }

        otworzNotatke(id)
    }, [
        stan.teczkiOdczytane,
        dodajWpis,
        otworzNotatke,
    ])

    // Rozpoczęcie rozgrywki.
    const rozpocznijGre = useCallback(() => {
        setFaza('gra')
        setWidok('pokoj')

        pokazKomunikat(
            'Archiwum projektu EON jest zabezpieczone. Odszukaj dokumentację i odkryj prawdę o eksperymencie.'
        )
    }, [pokazKomunikat])

    // Przełączanie widoków.
    const wrocDoPokoju = useCallback(() => {
        setWidok('pokoj')
    }, [])

    // Sprawdzenie kodu do szuflady.
    const sprawdzKod = useCallback((kod) => {
        if (stan.szufladaOtwarta) {
            pokazKomunikat('Szuflada jest już otwarta.')
            return false
        }

        if (stan.teczkiOdczytane.length !== TECZKI.length) {
            pokazKomunikat(
                'Najpierw odczytaj wszystkie trzy teczki archiwalne.'
            )
            return false
        }

        if (String(kod).trim() !== KOD_ARCHIWUM) {
            pokazKomunikat(
                'Nieprawidłowy kod. Sprawdź numery na teczkach i ich kolejność.'
            )
            return false
        }

        setStan((poprzedni) => ({
            ...poprzedni,
            szufladaOtwarta: true,
        }))

        dodajWpis('Otworzono szufladę archiwalną za pomocą kodu 417.')

        pokazKomunikat(
            'Kod poprawny! W szufladzie znajduje się karta archiwisty.'
        )

        return true
    }, [
        stan.szufladaOtwarta,
        stan.teczkiOdczytane.length,
        dodajWpis,
        pokazKomunikat,
    ])

    // Zabranie karty archiwisty.
    const zabierzKarte = useCallback(() => {
        if (!stan.szufladaOtwarta) {
            pokazKomunikat('Szuflada jest jeszcze zamknięta.')
            return
        }

        if (stan.kartaZabrana) {
            pokazKomunikat('Karta archiwisty została już zabrana.')
            return
        }

        setStan((poprzedni) => ({
            ...poprzedni,
            kartaZabrana: true,
        }))

        dodajDoPlecaka('kartaArchiwisty')

        pokazKomunikat(
            'Zebrano kartę archiwisty. Możesz teraz uzyskać dostęp do terminala.'
        )
    }, [
        stan.szufladaOtwarta,
        stan.kartaZabrana,
        dodajDoPlecaka,
        pokazKomunikat,
    ])

    // Wybieranie przedmiotu w ekwipunku.
    const dotknijPrzedmiotu = useCallback((id) => {
        if (!plecak.includes(id)) return

        setWybrany((poprzedni) =>
            poprzedni === id ? null : id
        )

        const przedmiot = PRZEDMIOTY[id]

        if (przedmiot) {
            pokazKomunikat(
                `Wybrano: ${przedmiot.nazwa}. Wskaż urządzenie, na którym chcesz go użyć.`
            )
        }
    }, [plecak, pokazKomunikat])

    // Używanie przedmiotów na obiektach sceny.
    const uzyj = useCallback((przedmiotId, celId) => {
        if (!plecak.includes(przedmiotId)) {
            pokazKomunikat(
                'Nie masz tego przedmiotu w ekwipunku.'
            )
            return false
        }

        // Karta archiwisty odblokowuje terminal.
        if (
            przedmiotId === 'kartaArchiwisty' &&
            celId === 'terminal'
        ) {
            if (stan.kartaUzyta) {
                pokazKomunikat(
                    'Terminal jest już dostępny.'
                )
                return false
            }

            setStan((poprzedni) => ({
                ...poprzedni,
                kartaUzyta: true,
            }))

            setWybrany(null)
            setWidok('terminal')

            dodajWpis(
                'Użyto karty archiwisty. Uzyskano dostęp do terminala projektu EON.'
            )

            pokazKomunikat(
                'Autoryzacja zakończona. Dostęp do raportów projektu EON przyznany.'
            )

            return true
        }

        pokazKomunikat(
            'Ten przedmiot nie pasuje do wskazanego obiektu.'
        )

        return false
    }, [
        plecak,
        stan.kartaUzyta,
        pokazKomunikat,
        dodajWpis,
    ])

    // Wybór i weryfikacja raportu na terminalu.
    const sprawdzRaport = useCallback((raportId) => {
        if (!stan.kartaUzyta) {
            pokazKomunikat(
                'Terminal wymaga autoryzacji kartą archiwisty.'
            )
            return false
        }

        if (stan.raportZweryfikowany) {
            pokazKomunikat(
                'Raport końcowy został już odnaleziony.'
            )
            return true
        }

        const raport = RAPORTY.find(
            (element) => element.id === raportId
        )

        if (!raport) return false

        if (!raport.poprawny) {
            pokazKomunikat(
                'To nie jest raport wyjaśniający przyczynę zamknięcia projektu. Sprawdź pozostałe dokumenty.'
            )
            return false
        }

        setStan((poprzedni) => ({
            ...poprzedni,
            raportOdczytany: raportId,
            raportZweryfikowany: true,
        }))

        dodajWpis(
            'Odnaleziono raport R3. Odkryto prawdziwe konsekwencje eksperymentu EON.'
        )

        pokazKomunikat(
            'Raport R3 potwierdza katastrofalne skutki eksperymentu. Na terminalu odtworzono ostatnie nagranie kierownika badań.'
        )

        otworzNotatke('raportR3')

        return true
    }, [
        stan.kartaUzyta,
        stan.raportZweryfikowany,
        dodajWpis,
        pokazKomunikat,
        otworzNotatke,
    ])

    // Obsługa procedury awaryjnej A → B → C.
    const kliknijPrzyciskProcedury = useCallback((symbol) => {
        if (!stan.raportZweryfikowany) {
            pokazKomunikat(
                'Panel awaryjny jest zablokowany. Najpierw odczytaj raport końcowy projektu EON.'
            )
            return
        }

        if (stan.proceduraZakonczona) {
            pokazKomunikat(
                'Procedura awaryjna została już zakończona.'
            )
            return
        }

        const indeks = stan.procedura.length
        const oczekiwanySymbol =
            PROCEDURA_AWARYJNA[indeks]?.symbol

        if (symbol !== oczekiwanySymbol) {
            setStan((poprzedni) => ({
                ...poprzedni,
                procedura: [],
            }))

            pokazKomunikat(
                'Nieprawidłowa kolejność. Procedura została zresetowana. Zacznij od A.'
            )

            return
        }

        const nowaProcedura = [
            ...stan.procedura,
            symbol,
        ]

        const kompletna =
            nowaProcedura.length === PROCEDURA_AWARYJNA.length

        setStan((poprzedni) => ({
            ...poprzedni,
            procedura: nowaProcedura,
            proceduraZakonczona: kompletna,
            komoraOdizolowana: kompletna,
            probkiZabezpieczone: kompletna,
            drzwiOtwarte: kompletna,
        }))

        if (kompletna) {
            dodajWpis(
                'Wykonano procedurę awaryjną EON-01. Komora odizolowana, próbki zabezpieczone, śluza odblokowana.'
            )

            pokazKomunikat(
                'Procedura zakończona! Komora eksperymentalna została odizolowana, próbki zabezpieczone, a wyjście odblokowane.'
            )

            setWidok('pokoj')
        } else {
            const nastepny =
                PROCEDURA_AWARYJNA[nowaProcedura.length]?.nazwa

            pokazKomunikat(
                `Zatwierdzono czynność ${symbol}. Następnie: ${nastepny}.`
            )
        }
    }, [
        stan,
        pokazKomunikat,
        dodajWpis,
    ])

    // Obsługa klikalnych obiektów w głównym pokoju.
    const kliknij = useCallback((id) => {
        // Wybrana karta może być użyta bezpośrednio na terminalu.
        if (
            wybrany &&
            id === 'terminal'
        ) {
            uzyj(wybrany, id)
            return
        }

        switch (id) {
            case 'archiwum':
                setWidok('archiwum')
                pokazKomunikat(
                    'Przejrzyj teczki archiwalne i odczytaj dokumenty projektu EON.'
                )
                break

            case 'dokumenty':
                setOtwartaNotatka('notatkaKierownika')
                break

            case 'szuflada':
                if (stan.szufladaOtwarta) {
                    pokazKomunikat(
                        stan.kartaZabrana
                            ? 'Szuflada jest otwarta i pusta.'
                            : 'W szufladzie znajduje się karta archiwisty.'
                    )
                } else {
                    setWidok('szuflada')
                    pokazKomunikat(
                        'Szuflada jest zabezpieczona trzycyfrowym kodem.'
                    )
                }
                break

            case 'terminal':
                if (!stan.kartaUzyta) {
                    pokazKomunikat(
                        'Terminal wymaga karty archiwisty. Najpierw otwórz szufladę.'
                    )
                } else {
                    setWidok('terminal')
                }
                break

            case 'komora':
                if (!stan.raportZweryfikowany) {
                    pokazKomunikat(
                        'Komora EON-01 jest aktywna. Jej dokumentacja znajduje się w archiwum.'
                    )
                } else if (!stan.komoraOdizolowana) {
                    pokazKomunikat(
                        'To komora, w której przeprowadzono ostatnią próbę projektu EON. Wykonaj procedurę awaryjną.'
                    )
                } else {
                    pokazKomunikat(
                        'Komora EON-01 została odizolowana.'
                    )
                }
                break

            case 'panelAwaryjny':
                if (!stan.raportZweryfikowany) {
                    pokazKomunikat(
                        'Panel awaryjny jest zablokowany. Odczytaj raport R3 na terminalu.'
                    )
                } else {
                    setWidok('panelAwaryjny')
                    pokazKomunikat(
                        'Uruchom procedurę awaryjną w kolejności A → B → C.'
                    )
                }
                break

            case 'drzwi':
                if (stan.drzwiOtwarte) {
                    setFaza('przejscie')
                    setWidok('pokoj')
                    dodajWpis('Opuszczono tajne archiwum projektu EON.')
                } else {
                    pokazKomunikat(
                        'Drzwi są zablokowane. Najpierw wykonaj procedurę awaryjną A → B → C.'
                    )
                }
                break

            case 'wyjscie':
                if (!stan.drzwiOtwarte) {
                    pokazKomunikat(
                        'Nie możesz jeszcze opuścić archiwum.'
                    )
                    return
                }

                dodajWpis(
                    'Opuszczono tajne archiwum projektu EON.'
                )

                setFaza('przejscie')
                break

            default:
                pokazKomunikat(
                    'Nie ma tu niczego, z czym możesz teraz wejść w interakcję.'
                )
        }
    }, [
        wybrany,
        stan,
        uzyj,
        pokazKomunikat,
        dodajWpis,
    ])

    // Przejście z komunikatu końcowego do ostatniego alertu.
    const zakonczPrzejscie = useCallback(() => {
        setFaza('koniec')
    }, [])

    // Aktualny etap używany przez panel podpowiedzi.
    const etap = useMemo(() => {
        if (!stan.szufladaOtwarta) return 1
        if (!stan.raportZweryfikowany) return 2
        if (!stan.proceduraZakonczona) return 3
        return 4
    }, [stan])

    return {
        faza,
        widok,
        stan,

        plecak,
        notatki,
        dziennik,

        wybrany,
        otwartaNotatka,
        komunikat,
        wiadomosc: komunikat,
        tekstKomunikatu: komunikat,

        etap,

        rozpocznijGre,
        kliknij,
        uzyj,
        dotknijPrzedmiotu,

        otworzTeczke,
        sprawdzKod,
        zabierzKarte,
        sprawdzRaport,
        kliknijPrzyciskProcedury,

        dodajDoPlecaka,
        usunZPlecaka,

        otworzNotatke,
        zamknijNotatke,

        wrocDoPokoju,
        zakonczPrzejscie,
    }
}