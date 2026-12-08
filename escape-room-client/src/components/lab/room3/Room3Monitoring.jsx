
import { useState } from 'react'
import lab3Monitoring from './lab3-monitoring.png'

const KAMERY = [
    {
        id: 'A',
        miejsce: 'Korytarz',
        opis: 'Pracownik przechodzi przez główny korytarz. Czytnik identyfikatorów świeci na zielono.'
    },
    {
        id: 'B',
        miejsce: 'Laboratorium chemiczne',
        opis: 'Naukowiec prowadzi eksperyment. W tle uruchamia się alarm temperatury.'
    },
    {
        id: 'C',
        miejsce: 'Serwerownia',
        opis: 'Na nagraniu widać pracownika otwierającego drzwi serwerowni i wchodzącego do środka.'
    },
    {
        id: 'D',
        miejsce: 'Magazyn',
        opis: 'Pracownik przenosi pojemnik z magazynu do strefy transportowej.'
    }
]

const RAPORTY = [
    {
        id: 'R1',
        tytul: 'Rejestr wejść',
        tresc: '21:14 — karta pracownika została poprawnie odczytana na głównym korytarzu.'
    },
    {
        id: 'R2',
        tytul: 'Czujniki temperatury',
        tresc: '21:16 — w laboratorium chemicznym zarejestrowano wzrost temperatury i alarm.'
    },
    {
        id: 'R3',
        tytul: 'Dziennik sterownika SRV-03',
        tresc: '21:10–21:25 | LOCK: 01 | OPEN_EVT: 000 | OVERRIDE: 000. Interpretacja kodów wymaga dokumentacji technicznej.'
    },
    {
        id: 'R4',
        tytul: 'Ewidencja',
        tresc: '21:19 — zarejestrowano autoryzowane wydanie pojemnika transportowego.'
    }
]

const PODPOWIEDZI = [
    'Porównaj nagrania z raportami. Szukasz wydarzenia, które według niezależnych czujników nie mogło mieć miejsca.',
    'Nie każdy alarm jest dowodem sabotażu. Przyjrzyj się dostępowi do pomieszczeń objętych blokadą.',
    'Sprawdź, czy drzwi serwerowni mogły zostać otwarte podczas nagrania z kamery C.'
]

export default function Room3Monitoring({
    onClose,
    onComplete,
    ukonczone = false
}) {
    const [kamera, setKamera] = useState(null)
    const [raport, setRaport] = useState(null)
    const [podpowiedzi, setPodpowiedzi] = useState(0)
    const [proby, setProby] = useState(0)
    const [okno, setOkno] = useState(null)
    const [sukces, setSukces] = useState(ukonczone)

    const zakonczone = ukonczone || sukces

    function wybierzKamere(id) {
        const wybrana = KAMERY.find((element) => element.id === id)

        if (!wybrana) return

        if (!zakonczone) {
            setKamera(id)
        }

        setOkno({
            tytul: `Kamera ${id} — ${wybrana.miejsce}`,
            tresc: wybrana.opis,
            typ: 'informacja'
        })
    }

    function wybierzRaport(id) {
        const wybrany = RAPORTY.find((element) => element.id === id)

        if (!wybrany) return

        if (!zakonczone) {
            setRaport(id)
        }

        setOkno({
            tytul: `${id} — ${wybrany.tytul}`,
            tresc: wybrany.tresc,
            typ: 'informacja'
        })
    }

    function resetuj() {
        if (zakonczone) return

        setKamera(null)
        setRaport(null)

        setOkno({
            tytul: 'Konfiguracja wyczyszczona',
            tresc: 'Wybierz nagranie oraz raport, który mu przeczy.',
            typ: 'informacja'
        })
    }

    function zatwierdz() {
        if (zakonczone) {
            setOkno({
                tytul: 'Monitoring ukończony',
                tresc: 'Fałszerstwo nagrania zostało już potwierdzone. Możesz kontynuować misję.',
                typ: 'sukces'
            })
            return
        }

        if (!kamera || !raport) {
            setOkno({
                tytul: 'Brak dowodu',
                tresc: 'Wybierz jedną kamerę oraz jeden raport, zanim zatwierdzisz dowód.',
                typ: 'blad'
            })
            return
        }

        setProby((poprzednie) => poprzednie + 1)

        if (kamera === 'C' && raport === 'R3') {
            setSukces(true)

            setOkno({
                tytul: '✓ DOWÓD POTWIERDZONY',
                tresc: 'Kamera C pokazuje otwarcie drzwi serwerowni, chociaż sterownik SRV-03 zarejestrował ciągłą blokadę i brak otwarć. Nagranie zostało sfałszowane! Monitoring ukończony.',
                typ: 'sukces'
            })

            onComplete?.()
        } else {
            setOkno({
                tytul: 'Nieprawidłowy dowód',
                tresc: 'Ta para nie potwierdza fałszerstwa. Porównaj zdarzenie z nagrania z informacjami zapisanymi w raporcie.',
                typ: 'blad'
            })
        }
    }

    function pokazPodpowiedz() {
        const kolejna = Math.min(podpowiedzi + 1, PODPOWIEDZI.length)

        setPodpowiedzi(kolejna)

        setOkno({
            tytul: `Podpowiedź ${kolejna}/3`,
            tresc: PODPOWIEDZI[kolejna - 1],
            typ: 'informacja'
        })
    }

    return (
        <div className="lab3-overlay">
            <section
                className="lab3-puzzle lab3-monitoring-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Monitoring laboratorium"
            >
                <div className="lab3-monitor-image-board">
                    <img
                        src={lab3Monitoring}
                        alt="Monitoring laboratorium z czterema kamerami, rejestrem bezpieczeństwa i przyciskami sterowania"
                        className="lab3-monitor-main-image"
                    />

                    {}
                    {KAMERY.map((element) => (
                        <button
                            key={element.id}
                            type="button"
                            className={`lab3-monitor-hotspot lab3-monitor-camera--${element.id} ${kamera === element.id ? 'is-selected' : ''
                                }`}
                            onClick={() => wybierzKamere(element.id)}
                            aria-label={`Kamera ${element.id} — ${element.miejsce}`}
                            aria-pressed={kamera === element.id}
                            title={`Kamera ${element.id}`}
                        />
                    ))}

                    {/* RAPORTY */}
                    {RAPORTY.map((element) => (
                        <button
                            key={element.id}
                            type="button"
                            className={`lab3-monitor-hotspot lab3-monitor-report--${element.id} ${raport === element.id ? 'is-selected' : ''
                                }`}
                            onClick={() => wybierzRaport(element.id)}
                            aria-label={`${element.id} — ${element.tytul}`}
                            aria-pressed={raport === element.id}
                            title={`${element.id} — ${element.tytul}`}
                        />
                    ))}

                    {}
                    <button
                        type="button"
                        className="lab3-monitor-hotspot lab3-monitor-button--reset"
                        onClick={resetuj}
                        disabled={zakonczone}
                        aria-label="Resetuj"
                        title="Resetuj"
                    />

                    <button
                        type="button"
                        className="lab3-monitor-hotspot lab3-monitor-button--submit"
                        onClick={zatwierdz}
                        aria-label="Zatwierdź dowód"
                        title="Zatwierdź dowód"
                    />

                    <button
                        type="button"
                        className="lab3-monitor-hotspot lab3-monitor-button--hint"
                        onClick={pokazPodpowiedz}
                        disabled={podpowiedzi >= 3}
                        aria-label={`Podpowiedź ${podpowiedzi}/3`}
                        title={`Podpowiedź ${podpowiedzi}/3`}
                    />

                    <button
                        type="button"
                        className="lab3-monitor-hotspot lab3-monitor-button--back"
                        onClick={onClose}
                        aria-label="Wróć do pokoju"
                        title="Wróć do pokoju"
                    />

                    {}
                    {okno && (
                        <div className="lab3-monitor-popup-backdrop">
                            <div
                                className={`lab3-monitor-popup lab3-monitor-popup--${okno.typ}`}
                                role="dialog"
                                aria-modal="true"
                                aria-label={okno.tytul}
                            >
                                <h2>{okno.tytul}</h2>

                                <p>{okno.tresc}</p>

                                <p className="lab3-monitor-popup-selection">
                                    Nagranie: <strong>{kamera || '—'}</strong>
                                    {' | '}
                                    Raport: <strong>{raport || '—'}</strong>
                                    {' | '}
                                    Próby: <strong>{proby}</strong>
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setOkno(null)}
                                >
                                    Zamknij
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}
