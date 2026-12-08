
import { useState } from 'react'

const PRZEDMIOTY = {
    instrukcja: {
        nazwa: 'Raport techniczny z awarii',
        ikona: '📄',
        opis: 'Dokument dotyczący nieprawidłowości w systemie bezpieczeństwa.'
    },
    nagranie: {
        nazwa: 'Nośnik z nagraniem',
        ikona: '💾',
        opis: 'Odzyskane dane dotyczące sabotażu.'
    },
    modul: {
        nazwa: 'Moduł sterujący',
        ikona: '🔧',
        opis: 'Element systemu zabezpieczeń.'
    }
}

const PODPOWIEDZI = {
    1: [
        'Sprawdź protokół umieszczony na rozdzielni.',
        'Przeanalizuj pobór mocy i zależności między obwodami.',
        'Potrzebujesz obwodów A, D, F oraz jeszcze jednego o mocy 3 jednostek.'
    ],
    2: [
        'Na wózku laboratoryjnym znajduje się dokument dotyczący awarii.',
        'Porównaj nagrania z niezależnymi raportami czujników.',
        'Raport techniczny wyjaśnia kody rejestrowane przez sterownik drzwi.'
    ],
    3: [
        'Przyjrzyj się połączeniom instalacji wentylacyjnej.',
        'Nie wszystkie elementy instalacji muszą prowadzić do wyjścia.',
        'Połącz źródło powietrza z kanałem odprowadzającym.'
    ],
    4: [
        'Końcowy terminal wymaga wcześniejszego ukończenia systemów.',
        'Sprawdź przedmioty zebrane podczas rozwiązywania zagadek.',
        'Wykorzystaj dowody i elementy uzyskane w poprzednich etapach.'
    ]
}

const NAZWY_ETAPOW = {
    1: 'Awaryjne zasilanie',
    2: 'Monitoring laboratorium',
    3: 'System wentylacji',
    4: 'Terminal bezpieczeństwa'
}

export default function Room3Hud({ room }) {
    const [aktywnyPanel, setAktywnyPanel] = useState(null)
    const [wybranyPrzedmiot, setWybranyPrzedmiot] = useState(null)
    const [otwartyDokument, setOtwartyDokument] = useState(false)
    const [pokazanePodpowiedzi, setPokazanePodpowiedzi] = useState({})

    const plecak = room.plecak ?? []

    const cele = [
        {
            nazwa: 'Odnajdź raport techniczny',
            wykonane: plecak.includes('instrukcja')
        },
        {
            nazwa: 'Przywróć zasilanie awaryjne',
            wykonane: room.zasilanieGotowe
        },
        {
            nazwa: 'Zidentyfikuj sfałszowane nagranie',
            wykonane: room.monitoringGotowy
        },
        {
            nazwa: 'Odzyskaj nośnik danych',
            wykonane: plecak.includes('nagranie')
        },
        {
            nazwa: 'Napraw system wentylacji',
            wykonane: room.wentylacjaGotowa ?? false
        },
        {
            nazwa: 'Odblokuj terminal bezpieczeństwa',
            wykonane: room.terminalGotowy ?? false
        }
    ]

    const wykonaneCele = cele.filter(
        (cel) => cel.wykonane
    ).length

    const aktualnyEtap = !room.zasilanieGotowe
        ? 1
        : !room.monitoringGotowy
            ? 2
            : !room.wentylacjaGotowa
                ? 3
                : 4

    const aktualnePodpowiedzi =
        PODPOWIEDZI[aktualnyEtap] ?? []

    const ilePodpowiedzi =
        pokazanePodpowiedzi[aktualnyEtap] ?? 0

    function przelaczPanel(nazwa) {
        setAktywnyPanel((poprzedni) =>
            poprzedni === nazwa ? null : nazwa
        )

        setWybranyPrzedmiot(null)
    }

    function pokazPodpowiedz() {
        setPokazanePodpowiedzi((poprzednie) => ({
            ...poprzednie,
            [aktualnyEtap]: Math.min(
                (poprzednie[aktualnyEtap] ?? 0) + 1,
                aktualnePodpowiedzi.length
            )
        }))
    }

    return (
        <>
            {}
            <header className="lab3-hud">
                <div className="lab3-hud-title">
                    <strong>LABORATORIUM</strong>

                    <span>
                        Pomieszczenie 3 · Sektor bezpieczeństwa
                    </span>
                </div>

                <div className="lab3-hud-tools">
                    <button
                        type="button"
                        className={`lab3-hud-tool ${aktywnyPanel === 'podpowiedzi'
                                ? 'is-active'
                                : ''
                            }`}
                        onClick={() =>
                            przelaczPanel('podpowiedzi')
                        }
                        title="Podpowiedzi i cele misji"
                        aria-label="Otwórz podpowiedzi"
                    >
                        🔎
                    </button>

                    <button
                        type="button"
                        className={`lab3-hud-tool ${aktywnyPanel === 'plecak'
                                ? 'is-active'
                                : ''
                            }`}
                        onClick={() =>
                            przelaczPanel('plecak')
                        }
                        title="Ekwipunek"
                        aria-label="Otwórz ekwipunek"
                    >
                        🎒

                        {plecak.length > 0 && (
                            <span className="lab3-hud-badge">
                                {plecak.length}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            {}
            {aktywnyPanel && (
                <aside className="lab3-hud-panel">
                    <div className="lab3-hud-panel-head">
                        <h2>
                            {aktywnyPanel === 'plecak'
                                ? 'Ekwipunek'
                                : 'Cele misji i podpowiedzi'}
                        </h2>

                        <button
                            type="button"
                            className="lab3-hud-close"
                            onClick={() =>
                                setAktywnyPanel(null)
                            }
                            aria-label="Zamknij panel"
                        >
                            ×
                        </button>
                    </div>

                    {}
                    {aktywnyPanel === 'plecak' && (
                        <div>
                            {plecak.length === 0 ? (
                                <p className="lab3-hud-muted">
                                    Twój ekwipunek jest pusty.
                                    Poszukaj przydatnych przedmiotów
                                    w laboratorium.
                                </p>
                            ) : (
                                <div className="lab3-hud-inventory">
                                    {plecak.map((id) => {
                                        const przedmiot =
                                            PRZEDMIOTY[id]

                                        if (!przedmiot) return null

                                        return (
                                            <button
                                                key={id}
                                                type="button"
                                                className="lab3-hud-item"
                                                onClick={() =>
                                                    setWybranyPrzedmiot(
                                                        wybranyPrzedmiot === id
                                                            ? null
                                                            : id
                                                    )
                                                }
                                            >
                                                <span>
                                                    {przedmiot.ikona}
                                                </span>

                                                <strong>
                                                    {przedmiot.nazwa}
                                                </strong>
                                            </button>
                                        )
                                    })}
                                </div>
                            )}

                            {}
                            {wybranyPrzedmiot &&
                                PRZEDMIOTY[wybranyPrzedmiot] && (
                                    <div className="lab3-hud-description">
                                        <strong>
                                            {
                                                PRZEDMIOTY[
                                                    wybranyPrzedmiot
                                                ].nazwa
                                            }
                                        </strong>

                                        <p>
                                            {
                                                PRZEDMIOTY[
                                                    wybranyPrzedmiot
                                                ].opis
                                            }
                                        </p>

                                        {wybranyPrzedmiot ===
                                            'instrukcja' && (
                                                <button
                                                    type="button"
                                                    className="lab3-action"
                                                    onClick={() =>
                                                        setOtwartyDokument(true)
                                                    }
                                                >
                                                    📄 Przeczytaj raport
                                                </button>
                                            )}
                                    </div>
                                )}
                        </div>
                    )}

                    {}
                    {aktywnyPanel === 'podpowiedzi' && (
                        <div>
                            <h3>Cele misji</h3>

                            <p className="lab3-hud-progress">
                                Ukończono: {wykonaneCele} / {cele.length}
                            </p>

                            <ul className="lab3-hud-objectives">
                                {cele.map((cel, indeks) => (
                                    <li
                                        key={indeks}
                                        className={
                                            cel.wykonane
                                                ? 'is-completed'
                                                : ''
                                        }
                                    >
                                        <span>
                                            {cel.wykonane ? '✓' : '○'}
                                        </span>

                                        {cel.nazwa}
                                    </li>
                                ))}
                            </ul>

                            <h3>Podpowiedzi</h3>

                            <p className="lab3-hud-muted">
                                Aktualny etap:{' '}
                                {NAZWY_ETAPOW[aktualnyEtap]}
                            </p>

                            {aktualnePodpowiedzi
                                .slice(0, ilePodpowiedzi)
                                .map((tekst, indeks) => (
                                    <div
                                        key={indeks}
                                        className="lab3-hud-hint"
                                    >
                                        <strong>
                                            💡 Podpowiedź {indeks + 1}
                                        </strong>

                                        <p>{tekst}</p>
                                    </div>
                                ))}

                            {ilePodpowiedzi <
                                aktualnePodpowiedzi.length && (
                                    <button
                                        type="button"
                                        className="lab3-action"
                                        onClick={pokazPodpowiedz}
                                    >
                                        💡 Pokaż podpowiedź{' '}
                                        {ilePodpowiedzi + 1}
                                    </button>
                                )}
                        </div>
                    )}
                </aside>
            )}

            {}
            {otwartyDokument && (
                <div className="lab3-overlay">
                    <section
                        className="lab3-puzzle"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Raport techniczny z awarii"
                        style={{
                            width: 'min(550px, 92vw)',
                            padding: '25px',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            textAlign: 'left'
                        }}
                    >
                        <p
                            style={{
                                color: '#67e8f9',
                                fontSize: '12px',
                                letterSpacing: '1px'
                            }}
                        >
                            DOKUMENT WEWNĘTRZNY · SEKTOR 03
                        </p>

                        <h2>📄 Raport techniczny z awarii</h2>

                        <p>
                            <strong>Numer:</strong> RT-03/17
                        </p>

                        <p>
                            <strong>Status:</strong> Niezgodności wykryte
                        </p>

                        <hr />

                        <h3>1. Opis zdarzenia</h3>

                        <p>
                            Podczas ostatniej kontroli systemu
                            bezpieczeństwa wykryto nieprawidłowości
                            w archiwum monitoringu.
                        </p>

                        <p>
                            System kamer i rejestr czujników drzwi
                            działają niezależnie. Dane z czujników
                            nie są zapisywane przez serwer monitoringu.
                        </p>

                        <p>
                            W razie podejrzenia manipulacji nagraniami
                            należy porównać obraz z rejestrem dostępu,
                            czujnikami otwarcia drzwi oraz raportami
                            pozostałych urządzeń.
                        </p>

                        <h3>2. Diagnostyka sterownika SRV-03</h3>

                        <p>
                            Sterownik drzwi serwerowni zapisuje stan
                            zabezpieczeń w następujących polach:
                        </p>

                        <div
                            style={{
                                padding: '15px',
                                border: '1px solid #28556a',
                                borderRadius: '8px',
                                background: '#071521'
                            }}
                        >
                            <p>
                                <strong style={{ color: '#67e8f9' }}>
                                    LOCK: 01
                                </strong>
                                {' — '}
                                blokada elektromagnetyczna jest aktywna.
                            </p>

                            <p>
                                <strong style={{ color: '#67e8f9' }}>
                                    LOCK: 00
                                </strong>
                                {' — '}
                                blokada elektromagnetyczna jest wyłączona.
                            </p>

                            <p>
                                <strong style={{ color: '#67e8f9' }}>
                                    OPEN_EVT
                                </strong>
                                {' — '}
                                licznik zdarzeń otwarcia drzwi.
                                Wartość 000 oznacza brak
                                zarejestrowanych otwarć.
                            </p>

                            <p>
                                <strong style={{ color: '#67e8f9' }}>
                                    OVERRIDE
                                </strong>
                                {' — '}
                                licznik awaryjnych odblokowań.
                                Wartość 000 oznacza brak
                                użycia procedury awaryjnej.
                            </p>
                        </div>

                        <h3>3. Procedura weryfikacji nagrań</h3>

                        <p>
                            Jeśli obraz z kamery przedstawia
                            zdarzenie niezgodne z informacjami
                            rejestrowanymi przez sterownik,
                            należy oznaczyć nagranie jako
                            podejrzane i sprawdzić jego autentyczność.
                        </p>

                        <p>
                            Szczególną kontrolą objęto wejścia
                            do pomieszczeń chronionych blokadami
                            bezpieczeństwa.
                        </p>

                        <p
                            style={{
                                marginTop: '22px',
                                color: '#9eb4c3',
                                fontSize: '12px'
                            }}
                        >
                            Technik dyżurny · Dział Bezpieczeństwa
                        </p>

                        <button
                            type="button"
                            className="lab3-action"
                            onClick={() =>
                                setOtwartyDokument(false)
                            }
                        >
                            Zamknij raport
                        </button>
                    </section>
                </div>
            )}
        </>
    )
}
