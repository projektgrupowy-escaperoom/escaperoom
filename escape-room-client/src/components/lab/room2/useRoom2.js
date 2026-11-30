import { useCallback, useMemo, useState } from 'react'
import {
    REAKCJE,
    RECEPTURA,
    SEKWENCJA_SYMBOLI,
    PRZEDMIOTY,
    NOTATKI,
} from './data'

const POCZATKOWY_STAN = {
    kombinezonOtwarty: false,
    kartaZabrana: false,
    szafkaOtwarta: false,
    notatkaZabrana: false,
    stabilizatorZabrany: false,
    stabilizatorUzyty: false,
    reakcje: [],
    mieszankaGotowa: false,
    sekwencja: [],
    reaktorUruchomiony: false,
    drzwiOtwarte: false,
    preparatWReaktorze: false,
}

const normalizuj = (wartosc) =>
    String(wartosc ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()

function znajdzReakcje(pierwszy, drugi) {
    const a = normalizuj(pierwszy)
    const b = normalizuj(drugi)

    const bezposrednia = `${a}+${b}`
    const odwrotna = `${b}+${a}`

    const klucz = Object.keys(REAKCJE).find((key) => {
        const znormalizowany = normalizuj(key)
        return (
            znormalizowany === bezposrednia ||
            znormalizowany === odwrotna
        )
    })

    return klucz ? REAKCJE[klucz] : null
}

export function useRoom2({ onEnterNextRoom } = {}) {
    const [faza, setFaza] = useState('intro')
    const [widok, setWidok] = useState('pokoj')
    const [stan, setStan] = useState(POCZATKOWY_STAN)

    const [plecak, setPlecak] = useState([])
    const [notatki, setNotatki] = useState([])
    const [dziennik, setDziennik] = useState([
        'Rozpoczęto pracę w laboratorium chemicznym.',
    ])

    const [panel, setPanel] = useState(null)
    const [wybrany, setWybrany] = useState(null)
    const [wybraneSymbole, setWybraneSymbole] = useState([])
    const [otwartaNotatka, setOtwartaNotatka] = useState(null)
    const [komunikat, setKomunikat] = useState(
        'Rozejrzyj się po laboratorium. Sprawdź dostępne przedmioty i urządzenia.'
    )

    const dodajWpis = useCallback((tekst) => {
        setDziennik((poprzednie) => [tekst, ...poprzednie])
    }, [])

    const pokazKomunikat = useCallback((tekst) => {
        setKomunikat(tekst)
    }, [])

    const dodajDoPlecaka = useCallback((id) => {
        if (!PRZEDMIOTY[id]) return

        setPlecak((poprzednie) => {
            if (poprzednie.includes(id)) return poprzednie
            return [...poprzednie, id]
        })

        dodajWpis(`Zebrano przedmiot: ${PRZEDMIOTY[id].nazwa}.`)
    }, [dodajWpis])

    const usunZPlecaka = useCallback((id) => {
        setPlecak((poprzednie) =>
            poprzednie.filter((item) => item !== id)
        )

        setWybrany((poprzedni) =>
            poprzedni === id ? null : poprzedni
        )
    }, [])

    const otworzNotatke = useCallback((id) => {
        const notatka = NOTATKI[id]

        if (!notatka) {
            pokazKomunikat('Nie można odczytać tej notatki.')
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

    const rozpocznijGre = useCallback(() => {
        setFaza('gra')
        setWidok('pokoj')
        pokazKomunikat(
            'Laboratorium jest zamknięte. Znajdź sposób na uruchomienie wyjścia.'
        )
    }, [pokazKomunikat])

    const przelaczPanel = useCallback((nazwa) => {
        setPanel((poprzedni) =>
            poprzedni === nazwa ? null : nazwa
        )
    }, [])

    const zamknijPanel = useCallback(() => {
        setPanel(null)
    }, [])

    const dotknijPrzedmiotu = useCallback((id) => {
        if (!plecak.includes(id)) return

        setWybrany((poprzedni) =>
            poprzedni === id ? null : id
        )

        const przedmiot = PRZEDMIOTY[id]

        if (przedmiot) {
            pokazKomunikat(
                `Wybrano: ${przedmiot.nazwa}. Możesz spróbować użyć tego przedmiotu na obiekcie w laboratorium.`
            )
        }
    }, [plecak, pokazKomunikat])

    const uzyj = useCallback((przedmiotId, celId) => {
        if (!plecak.includes(przedmiotId)) {
            pokazKomunikat('Nie masz tego przedmiotu w ekwipunku.')
            return false
        }

        // Karta dostępu otwiera szafkę.
        if (przedmiotId === 'karta' && celId === 'szafka') {
            if (stan.szafkaOtwarta) {
                pokazKomunikat('Szafka jest już otwarta.')
                return false
            }

            setStan((poprzedni) => ({
                ...poprzedni,
                szafkaOtwarta: true,
            }))

            usunZPlecaka('karta')

            pokazKomunikat('Karta zadziałała. Szafka została otwarta.')
            dodajWpis('Otworzono szafkę za pomocą karty dostępu.')
            setWidok('szafka')
            setWybrany(null)

            return true
        }

        // Stabilizator przygotowuje stanowisko do mieszania.
        if (
            przedmiotId === 'stabilizator' &&
            celId === 'stolMieszania'
        ) {
            if (stan.stabilizatorUzyty) {
                pokazKomunikat('Stabilizator został już użyty.')
                return false
            }

            setStan((poprzedni) => ({
                ...poprzedni,
                stabilizatorUzyty: true,
            }))

            usunZPlecaka('stabilizator')
            pokazKomunikat(
                'Stabilizator umieszczono w stanowisku. Możesz rozpocząć mieszanie odczynników.'
            )
            dodajWpis('Przygotowano stanowisko do mieszania odczynników.')

            setWidok('mieszanie')
            return true
        }

        // Gotowy preparat należy umieścić w uruchomionym reaktorze.
        if (przedmiotId === 'antidotum' && celId === 'reaktor') {
            if (!stan.reaktorUruchomiony) {
                pokazKomunikat('Najpierw uruchom reaktor za pomocą panelu podłogowego.')
                return false
            }

            if (stan.preparatWReaktorze) {
                pokazKomunikat('Preparat został już umieszczony w reaktorze.')
                return false
            }

            setStan((poprzedni) => ({
                ...poprzedni,
                preparatWReaktorze: true,
            }))

            usunZPlecaka('antidotum')
            dodajDoPlecaka('czytnik')

            pokazKomunikat(
                'Reaktor przyjął preparat. Z panelu wysunął się czytnik dostępu. Użyj go na drzwiach.'
            )
            dodajWpis('Umieszczono preparat A-17 w reaktorze. Otrzymano czytnik dostępu.')

            return true
        }

        // Czytnik dostępu odblokowuje drzwi.
        if (
            przedmiotId === 'czytnik' &&
            ['drzwi', 'czytnik'].includes(celId)
        ) {
            if (!stan.preparatWReaktorze) {
                pokazKomunikat('Najpierw umieść preparat w reaktorze.')
                return false
            }

            if (stan.drzwiOtwarte) {
                pokazKomunikat('Drzwi są już odblokowane.')
                return false
            }

            setStan((poprzedni) => ({
                ...poprzedni,
                drzwiOtwarte: true,
            }))

            usunZPlecaka('czytnik')

            pokazKomunikat(
                'Czytnik zaakceptowany. Blokada drzwi została zwolniona!'
            )
            dodajWpis('Odblokowano drzwi wyjściowe za pomocą czytnika.')

            setWidok('drzwi')
            return true
        }

        pokazKomunikat(
            'Ten przedmiot nie pasuje do wskazanego obiektu.'
        )

        return false
    }, [
        plecak,
        stan,
        pokazKomunikat,
        dodajWpis,
        usunZPlecaka,
        dodajDoPlecaka,
    ])

    // Reakcje chemiczne – automatyczne zatwierdzanie w wymaganej kolejności.
    const wybierzSymbol = useCallback((symbol) => {
        if (!stan.stabilizatorUzyty) {
            pokazKomunikat(
                'Najpierw umieść stabilizator na stanowisku mieszania.'
            )
            return
        }

        if (stan.mieszankaGotowa) {
            pokazKomunikat('Preparat został już przygotowany.')
            return
        }

        // Kliknięcie już wybranego odczynnika czyści bieżący wybór.
        if (wybraneSymbole.includes(symbol)) {
            setWybraneSymbole([])
            pokazKomunikat('Wybór odczynników wyczyszczony.')
            return
        }

        const noweSymbole = [...wybraneSymbole, symbol]

        // Reakcja rozstrzyga się automatycznie po wybraniu drugiego odczynnika.
        if (noweSymbole.length < 2) {
            setWybraneSymbole(noweSymbole)
            pokazKomunikat('Wybierz drugi odczynnik.')
            return
        }

        const wynik = znajdzReakcje(noweSymbole[0], noweSymbole[1])
        setWybraneSymbole([])

        if (!wynik) {
            pokazKomunikat(
                'Brak reakcji. Ta kombinacja odczynników nie daje oczekiwanego rezultatu. Spróbuj ponownie.'
            )
            return
        }

        // Akceptujemy wyłącznie kolor wymagany na aktualnym etapie receptury.
        const wymaganyWynik = RECEPTURA[stan.reakcje.length]

        if (wynik !== wymaganyWynik) {
            const nazwyKolorow = {
                fioletowy: 'fioletowy',
                zielony: 'zielony',
                'żółty': 'żółty',
            }

            pokazKomunikat(
                `Otrzymano kolor ${nazwyKolorow[wynik] ?? wynik}, ale teraz wymagany jest kolor ${nazwyKolorow[wymaganyWynik] ?? wymaganyWynik}. Reakcja nie została zaliczona. Spróbuj ponownie.`
            )
            return
        }

        const noweReakcje = [...stan.reakcje, wynik]
        const kompletna = noweReakcje.length === RECEPTURA.length

        setStan((poprzedni) => ({
            ...poprzedni,
            reakcje: noweReakcje,
            mieszankaGotowa: kompletna,
        }))

        if (kompletna) {
            dodajDoPlecaka('antidotum')
            pokazKomunikat(
                'Wszystkie trzy reakcje wykonano we właściwej kolejności! Otrzymano gotowy preparat.'
            )
            dodajWpis('Przygotowano gotowy preparat chemiczny.')
        } else {
            pokazKomunikat(
                `Poprawna reakcja: ${wynik}. Postęp receptury: ${noweReakcje.length}/${RECEPTURA.length}.`
            )
        }
    }, [
        stan,
        wybraneSymbole,
        dodajDoPlecaka,
        pokazKomunikat,
        dodajWpis,
    ])

    // Panel podłogowy uruchamia reaktor po wpisaniu poprawnej sekwencji.
    const kliknijSymbolPlatformy = useCallback((symbol) => {
        if (!stan.mieszankaGotowa) {
            pokazKomunikat(
                'Panel podłogowy jest zablokowany. Najpierw wykonaj trzy poprawne reakcje i przygotuj preparat A-17.'
            )
            return
        }

        if (stan.reaktorUruchomiony) {
            pokazKomunikat('Reaktor jest już uruchomiony.')
            return
        }

        const indeks = stan.sekwencja.length
        const oczekiwanySymbol = SEKWENCJA_SYMBOLI[indeks]

        if (symbol !== oczekiwanySymbol) {
            setStan((poprzedni) => ({
                ...poprzedni,
                sekwencja: [],
            }))

            pokazKomunikat(
                'Nieprawidłowa sekwencja. Panel został zresetowany. Spróbuj ponownie.'
            )
            return
        }

        const nowaSekwencja = [...stan.sekwencja, symbol]
        const kompletna =
            nowaSekwencja.length >= SEKWENCJA_SYMBOLI.length

        setStan((poprzedni) => ({
            ...poprzedni,
            sekwencja: nowaSekwencja,
            reaktorUruchomiony: kompletna,
        }))

        if (kompletna) {
            pokazKomunikat(
                'Sekwencja poprawna. Reaktor został uruchomiony!'
            )
            dodajWpis('Uruchomiono reaktor za pomocą panelu sterowania.')
            setWidok('pokoj')
        } else {
            pokazKomunikat(
                `Symbol zaakceptowany. Postęp: ${nowaSekwencja.length}/${SEKWENCJA_SYMBOLI.length}.`
            )
        }
    }, [
        stan,
        pokazKomunikat,
        dodajWpis,
    ])

    const kliknij = useCallback((id) => {
        // Kliknięcie obiektu może użyć wcześniej wybranego przedmiotu.
        if (
            wybrany &&
            ['szafka', 'stolMieszania', 'reaktor', 'czytnik', 'drzwi'].includes(id)
        ) {
            uzyj(wybrany, id)
            return
        }

        switch (id) {
            case 'kombinezon':
                setStan((poprzedni) => ({
                    ...poprzedni,
                    kombinezonOtwarty: true,
                }))

                pokazKomunikat(
                    'W kieszeni kombinezonu zauważasz kartę dostępu.'
                )
                break

            case 'karta':
                if (!stan.kombinezonOtwarty) {
                    pokazKomunikat(
                        'Najpierw sprawdź kieszenie kombinezonu.'
                    )
                    break
                }

                if (!stan.kartaZabrana) {
                    setStan((poprzedni) => ({
                        ...poprzedni,
                        kartaZabrana: true,
                    }))

                    dodajDoPlecaka('karta')
                    pokazKomunikat('Zebrano kartę dostępu.')
                } else {
                    pokazKomunikat('Karta jest już w Twoim ekwipunku.')
                }
                break

            case 'szafka':
                if (!stan.szafkaOtwarta) {
                    pokazKomunikat(
                        'Szafka jest zamknięta. Potrzebujesz karty dostępu.'
                    )
                } else {
                    setWidok('szafka')
                }
                break

            case 'notatka':
                if (!stan.szafkaOtwarta) {
                    pokazKomunikat('Najpierw otwórz szafkę.')
                    break
                }

                if (!stan.notatkaZabrana) {
                    setStan((poprzedni) => ({
                        ...poprzedni,
                        notatkaZabrana: true,
                    }))

                    dodajDoPlecaka('notatka')

                    pokazKomunikat(
                        'Zebrano protokół A-17. Otwórz plecak, aby przeczytać dokument.'
                    )
                }
                break

            case 'stabilizator':
                if (!stan.szafkaOtwarta) {
                    pokazKomunikat('Najpierw otwórz szafkę.')
                    break
                }

                if (!stan.stabilizatorZabrany) {
                    setStan((poprzedni) => ({
                        ...poprzedni,
                        stabilizatorZabrany: true,
                    }))

                    dodajDoPlecaka('stabilizator')
                    pokazKomunikat('Zebrano stabilizator.')
                } else {
                    pokazKomunikat(
                        'Stabilizator został już zabrany.'
                    )
                }
                break

            case 'tablicaReakcji':
                otworzNotatke('reakcje')
                break

            case 'stolMieszania':
                if (!stan.stabilizatorUzyty) {
                    pokazKomunikat(
                        'Stanowisko jest nieaktywne. Najpierw użyj stabilizatora na stole mieszania.'
                    )
                    break
                }

                setWidok('mieszanie')
                pokazKomunikat(
                    'Wybierz dwa odczynniki, aby przeprowadzić reakcję.'
                )
                break

            case 'reaktor':
                if (stan.reaktorUruchomiony && !stan.preparatWReaktorze) {
                    pokazKomunikat(
                        'Reaktor działa. Umieść w nim przygotowany preparat A-17.'
                    )
                } else if (stan.preparatWReaktorze) {
                    pokazKomunikat(
                        'Preparat został już przyjęty przez reaktor. Czytnik dostępu jest w ekwipunku.'
                    )
                } else {
                    pokazKomunikat(
                        'Reaktor jest nieaktywny. Sprawdź panel sterowania.'
                    )
                }
                break

            case 'platforma':
                if (!stan.mieszankaGotowa) {
                    pokazKomunikat(
                        'Panel podłogowy jest zablokowany. Najpierw przygotuj preparat A-17.'
                    )
                    break
                }

                setWidok('platforma')
                break

            case 'drzwi':
                setWidok('drzwi')

                if (stan.drzwiOtwarte) {
                    pokazKomunikat(
                        'Drzwi są odblokowane. Możesz przejść dalej.'
                    )
                } else {
                    pokazKomunikat(
                        'Drzwi są zablokowane. Sprawdź czytnik dostępu.'
                    )
                }
                break

            case 'czytnik':
                if (stan.drzwiOtwarte) {
                    pokazKomunikat(
                        'Czytnik potwierdza odblokowanie drzwi.'
                    )
                } else if (!stan.reaktorUruchomiony) {
                    pokazKomunikat(
                        'Czytnik nieaktywny. Najpierw uruchom reaktor.'
                    )
                } else {
                    pokazKomunikat(
                        'Reaktor działa. Użyj przygotowanego preparatu na czytniku.'
                    )
                }
                break

            case 'wyjscie':
                if (stan.drzwiOtwarte) {
                    setFaza('przejscie')
                    setWidok('pokoj')
                    dodajWpis(
                        'Odblokowano przejście do kolejnego pomieszczenia.'
                    )
                } else {
                    pokazKomunikat(
                        'Nie możesz jeszcze opuścić laboratorium. Drzwi pozostają zamknięte.'
                    )
                }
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
        dodajDoPlecaka,
        otworzNotatke,
    ])

    const wrocDoPokoju = useCallback(() => {
        setWidok('pokoj')
    }, [])

    const zakonczPrzejscie = useCallback(() => {
        if (typeof onEnterNextRoom === 'function') {
            onEnterNextRoom()
        } else {
            pokazKomunikat(
                'Pokój został ukończony. Przejście do kolejnego pokoju nie jest jeszcze podłączone.'
            )
        }
    }, [onEnterNextRoom, pokazKomunikat])

    const etap = useMemo(() => {
        if (!stan.kartaZabrana) return 1
        if (!stan.szafkaOtwarta) return 2
        if (!stan.stabilizatorUzyty) return 3
        if (!stan.mieszankaGotowa) return 4
        if (!stan.reaktorUruchomiony) return 5
        if (!stan.drzwiOtwarte) return 6
        return 7
    }, [stan])

    return {
        faza,
        widok,
        stan,

        plecak,
        notatki,
        dziennik,

        panel,
        wybrany,
        wybraneSymbole,
        otwartaNotatka,

        komunikat,
        wiadomosc: komunikat,
        tekstKomunikatu: komunikat,

        etap,

        rozpocznijGre,
        kliknij,
        uzyj,
        wybierzSymbol,
        kliknijSymbolPlatformy,
        dotknijPrzedmiotu,

        przelaczPanel,
        zamknijPanel,

        dodajDoPlecaka,
        usunZPlecaka,

        otworzNotatke,
        zamknijNotatke,

        wrocDoPokoju,
        zakonczPrzejscie,
    }
}