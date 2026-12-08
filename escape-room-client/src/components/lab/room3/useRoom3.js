
import { useState } from 'react'
import {
    OBWODY,
    LIMIT_MOCY,
    PODPOWIEDZI_ZASILANIE as PODPOWIEDZI
} from './data'

export function useRoom3(onEnterNextRoom) {
    const [faza, setFaza] = useState('intro')
    const [komunikat, setKomunikat] = useState(
        'System bezpieczeństwa jest zablokowany. Sprawdź urządzenia w pomieszczeniu.'
    )
    const [aktywnaZagadka, setAktywnaZagadka] = useState(null)

    const [plecak, setPlecak] = useState([])
    const [aktywnyPrzedmiot, setAktywnyPrzedmiot] = useState(null)

    const [przelaczniki, setPrzelaczniki] = useState([])
    const [zasilanieGotowe, setZasilanieGotowe] = useState(false)
    const [liczbaPodpowiedzi, setLiczbaPodpowiedzi] = useState(0)
    const [bladZasilania, setBladZasilania] = useState('')
    const [proby, setProby] = useState(0)


    const [monitoringGotowy, setMonitoringGotowy] = useState(false)


    const [wentylacjaGotowa, setWentylacjaGotowa] = useState(false)

    const [usbPodlaczone, setUsbPodlaczone] = useState(false)
    const [terminalGotowy, setTerminalGotowy] = useState(false)

    const sumaMocy = OBWODY
        .filter((obwod) => przelaczniki.includes(obwod.id))
        .reduce((suma, obwod) => suma + obwod.moc, 0)


    function otworzPrzedmiot(id) {
        if (plecak.includes(id)) {
            return
        }

        if (id === 'instrukcja') {
            setAktywnyPrzedmiot('instrukcja')
            return
        }

        if (id === 'nagranie') {
            if (!monitoringGotowy) {
                setKomunikat(
                    'Nośnik autoryzacyjny jest zabezpieczony. Najpierw zakończ analizę monitoringu.'
                )
                return
            }

            setAktywnyPrzedmiot('nagranie')
        }
    }

    function zamknijPrzedmiot() {
        setAktywnyPrzedmiot(null)
    }

    function zabierzPrzedmiot(id) {
        if (!['instrukcja', 'nagranie', 'modul'].includes(id)) {
            return
        }

        if (id === 'nagranie' && !monitoringGotowy) {
            return
        }

        setPlecak((poprzednie) =>
            poprzednie.includes(id)
                ? poprzednie
                : [...poprzednie, id]
        )

        setAktywnyPrzedmiot(null)

        const komunikaty = {
            instrukcja:
                '📄 Raport techniczny został dodany do ekwipunku.',
            nagranie:
                '💾 Nośnik autoryzacyjny USB został dodany do ekwipunku.',
            modul:
                '🔧 Moduł sterujący został dodany do ekwipunku.'
        }

        setKomunikat(komunikaty[id])
    }


    function zmienPrzelacznik(id) {
        if (zasilanieGotowe) return

        setPrzelaczniki((poprzednie) =>
            poprzednie.includes(id)
                ? poprzednie.filter((obwod) => obwod !== id)
                : [...poprzednie, id]
        )

        setBladZasilania('')
    }

    function resetujPrzelaczniki() {
        if (zasilanieGotowe) return

        setPrzelaczniki([])
        setBladZasilania('')
    }

    function pokazKolejnaPodpowiedz() {
        setLiczbaPodpowiedzi((poprzednie) =>
            Math.min(poprzednie + 1, PODPOWIEDZI.length)
        )
    }

    function sprawdzZasilanie() {
        if (zasilanieGotowe) return

        setProby((poprzednie) => poprzednie + 1)

        const ma = (id) => przelaczniki.includes(id)

        if (sumaMocy > LIMIT_MOCY) {
            setBladZasilania(
                'ALARM: Przeciążenie rozdzielni! Zabezpieczenia odłączyły wszystkie obwody.'
            )
            setPrzelaczniki([])
            return
        }

        if (przelaczniki.length !== 4) {
            setBladZasilania(
                'BŁĄD 04: Procedura awaryjna wymaga dokładnie czterech aktywnych obwodów.'
            )
            return
        }

        if (sumaMocy !== LIMIT_MOCY) {
            setBladZasilania(
                'BŁĄD 09: Bilans energetyczny nie odpowiada procedurze awaryjnej.'
            )
            return
        }

        if (!ma('A') || !ma('D') || !ma('F')) {
            setBladZasilania(
                'BŁĄD SYNCHRONIZACJI: Monitoring nie otrzymuje wszystkich wymaganych sygnałów.'
            )
            return
        }

        if (ma('B') && ma('E')) {
            setBladZasilania(
                'BŁĄD KONFLIKTU: Obwody B oraz E nie mogą pracować jednocześnie.'
            )
            return
        }

        if (ma('C') && !ma('F')) {
            setBladZasilania(
                'BŁĄD STEROWANIA: Reaktor wymaga aktywnego sterownika.'
            )
            return
        }

        setZasilanieGotowe(true)
        setAktywnaZagadka(null)
        setBladZasilania('')

        setKomunikat(
            '✓ Zasilanie przywrócone! System monitoringu jest teraz dostępny.'
        )
    }


    function zakonczMonitoring() {
        if (!zasilanieGotowe) return

        setMonitoringGotowy(true)

        setKomunikat(
            '✓ Monitoring przeanalizowany. Wykryto sfałszowane nagranie. Możesz teraz odzyskać nośnik autoryzacyjny USB z biurka.'
        )
    }


    function zakonczWentylacje() {
        if (!plecak.includes('modul')) return

        setWentylacjaGotowa(true)

        setKomunikat(
            '✓ Dekontaminacja zakończona! Usunięto blokadę sanitarną. Pozostała autoryzacja w terminalu bezpieczeństwa.'
        )
    }


    function podlaczUsb() {
        if (!plecak.includes('nagranie')) {
            return 'BRAK NOŚNIKA: Najpierw odzyskaj USB z laboratorium.'
        }

        if (!monitoringGotowy) {
            return 'BŁĄD: Najpierw zakończ analizę monitoringu.'
        }

        if (usbPodlaczone) {
            return '✓ Nośnik USB jest już podłączony.'
        }

        setUsbPodlaczone(true)

        return '✓ Klucz autoryzacyjny został odczytany z nośnika USB.'
    }

    function autoryzujTerminal() {
        if (terminalGotowy) {
            return '✓ Terminal jest już autoryzowany.'
        }

        if (!zasilanieGotowe) {
            return 'BŁĄD: Najpierw przywróć zasilanie.'
        }

        if (!monitoringGotowy) {
            return 'BŁĄD: Najpierw zakończ analizę monitoringu.'
        }

        if (!usbPodlaczone) {
            return 'BŁĄD: Podłącz nośnik autoryzacyjny USB.'
        }

        if (!wentylacjaGotowa) {
            return 'BŁĄD: Najpierw zakończ dekontaminację.'
        }

        setTerminalGotowy(true)

        setKomunikat(
            '✓ DOSTĘP AUTORYZOWANY! Drzwi do sektora 04 zostały odblokowane.'
        )

        return '✓ AUTORYZACJA ZAKOŃCZONA. SEKTOR 04 ODBLOKOWANY.'
    }


    function otworzUrzadzenie(id) {
        setBladZasilania('')

        if (id === 'zasilanie') {
            setAktywnaZagadka('zasilanie')
            return
        }

        if (id === 'monitoring') {
            if (!zasilanieGotowe) {
                setKomunikat(
                    'Brak połączenia z kamerami. Najpierw przywróć zasilanie awaryjne.'
                )
                return
            }

            setAktywnaZagadka('monitoring')
            return
        }

        if (id === 'wentylacja') {
            if (!plecak.includes('modul')) {
                setKomunikat(
                    'System wentylacji VT-03 nie odpowiada. Brakuje modułu sterującego.'
                )
                return
            }

            setAktywnaZagadka('wentylacja')
            return
        }

        if (id === 'terminal') {
            setAktywnaZagadka('terminal')
            return
        }

        if (id === 'skrzynka') {
            setKomunikat(
                'Skrzynka techniczna jest zamknięta. W środku znajduje się moduł sterujący.'
            )
            return
        }

        if (id === 'drzwi') {
            if (!terminalGotowy) {
                setKomunikat(
                    'Drzwi do sektora 04 są zablokowane. Najpierw ukończ diagnostykę i autoryzuj dostęp w terminalu.'
                )
                return
            }

            setKomunikat(
                '✓ Drzwi sektora 04 otwarte. Przechodzisz do następnego pomieszczenia.'
            )

            if (typeof onEnterNextRoom === 'function') {
                onEnterNextRoom()
            }

            return
        }
    }

    return {
        faza,
        setFaza,
        komunikat,
        aktywnaZagadka,
        setAktywnaZagadka,

        plecak,
        aktywnyPrzedmiot,
        otworzPrzedmiot,
        zamknijPrzedmiot,
        zabierzPrzedmiot,

        przelaczniki,
        zasilanieGotowe,
        liczbaPodpowiedzi,
        bladZasilania,
        proby,
        sumaMocy,
        zmienPrzelacznik,
        resetujPrzelaczniki,
        pokazKolejnaPodpowiedz,
        sprawdzZasilanie,

        monitoringGotowy,
        zakonczMonitoring,

        wentylacjaGotowa,
        zakonczWentylacje,

        usbPodlaczone,
        terminalGotowy,
        podlaczUsb,
        autoryzujTerminal,

        otworzUrzadzenie
    }
}
