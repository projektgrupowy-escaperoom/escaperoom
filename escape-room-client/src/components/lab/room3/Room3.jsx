
import './room3.css'

import lab3Power from './lab3-power.png'
import lab3Instrukcja from './lab3-instrukcja.png'
import lab3Usb from './lab3-usb.png'
import Room3Ventilation from './Room3Ventilation'
import Room3Terminal from './Room3Terminal'

import {
    OBWODY,
    LIMIT_MOCY,
    PODPOWIEDZI_ZASILANIE as PODPOWIEDZI
} from './data'

import { useRoom3 } from './useRoom3'
import { Room3Scene } from './Room3Scene'
import Room3Monitoring from './Room3Monitoring'
import Room3Hud from './Room3Hud'

const OPISY_PRZEDMIOTOW = {
    instrukcja: {
        nazwa: 'Raport techniczny z awarii',
        obraz: lab3Instrukcja,
        opis: 'Raport z kontroli systemu bezpieczeństwa. Zawiera informacje dotyczące niezależnych czujników oraz podejrzenia manipulacji nagraniami. Zabierz dokument do ekwipunku, aby móc go później przeczytać.'
    },
    nagranie: {
        nazwa: 'Zabezpieczony nośnik autoryzacyjny USB',
        obraz: lab3Usb,
        opis: 'Nośnik zawiera zaszyfrowany klucz dostępu do terminala bezpieczeństwa. Został zabezpieczony po wykryciu ingerencji w monitoring.'
    }
}

export default function Room3({ onEnterNextRoom }) {
    const {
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

        otworzUrzadzenie,
        wentylacjaGotowa,
        zakonczWentylacje,
        usbPodlaczone,
        terminalGotowy,
        podlaczUsb,
        autoryzujTerminal,
    } = useRoom3(onEnterNextRoom)

    const znalezionyPrzedmiot =
        OPISY_PRZEDMIOTOW[aktywnyPrzedmiot]

    if (faza === 'intro') {
        return (
            <main className="lab3">
                <div className="lab3-frame">
                    <section
                        className="lab3-message"
                        style={{
                            maxWidth: '650px',
                            margin: '12vh auto',
                            padding: '35px',
                            textAlign: 'center'
                        }}
                    >
                        <p style={{ color: '#22d3ee' }}>
                            LABORATORIUM — POMIESZCZENIE 03
                        </p>

                        <h1>Komora Kontroli Bezpieczeństwa</h1>

                        <p>
                            Po opuszczeniu laboratorium chemicznego
                            trafiasz do centrum kontroli.
                            Awaria uruchomiła blokadę bezpieczeństwa.
                        </p>

                        <p>
                            Przywróć działanie systemów i odblokuj
                            przejście do kolejnej części laboratorium.
                        </p>

                        <button
                            type="button"
                            className="lab3-device"
                            style={{
                                minHeight: '50px',
                                padding: '12px 30px',
                                margin: '25px auto 0'
                            }}
                            onClick={() => setFaza('gra')}
                        >
                            Rozpocznij
                        </button>
                    </section>
                </div>
            </main>
        )
    }

    return (
        <main className="lab3">
            <div className="lab3-frame">

                {/* EKWIPUNEK*/}
                <Room3Hud
                    room={{
                        plecak,
                        zasilanieGotowe,
                        monitoringGotowy,
                        wentylacjaGotowa,
                        terminalGotowy
                    }}
                />

                

                {/* SCENA*/}
                <Room3Scene
                    room={{
                        plecak,
                        otworzUrzadzenie,
                        otworzPrzedmiot,
                        zabierzPrzedmiot
                    }}
                />

                {/* KOMUNIKATY */}
                <div className="lab3-message" role="status">
                    {komunikat}
                </div>

                {/* ZAGADKA 1  */}
                {aktywnaZagadka === 'zasilanie' && (
                    <div className="lab3-overlay">
                        <div
                            className="lab3-puzzle"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Awaryjna rozdzielnia"
                            style={{
                                width: 'min(1100px, 96vw)',
                                maxHeight: '92vh',
                                overflowY: 'auto'
                            }}
                        >
                            {zasilanieGotowe ? (
                                <>
                                    <h2>⚡ Awaryjna rozdzielnia</h2>

                                    <p style={{ color: '#34d399' }}>
                                        ✓ Rozdzielnia działa prawidłowo.
                                    </p>

                                    <button
                                        type="button"
                                        className="lab3-action"
                                        onClick={() =>
                                            setAktywnaZagadka(null)
                                        }
                                    >
                                        Wróć do pomieszczenia
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p
                                        style={{
                                            color: '#22d3ee',
                                            fontSize: '12px',
                                            letterSpacing: '2px'
                                        }}
                                    >
                                        SYSTEM AWARYJNY / SEKTOR 03
                                    </p>

                                    <h2>⚡ Awaryjna rozdzielnia</h2>

                                    <p>
                                        Wybierz odpowiednie obwody, aby
                                        uruchomić system bezpieczeństwa.
                                        Błędna konfiguracja może przeciążyć
                                        rozdzielnię.
                                    </p>

                                    <div className="lab3-power-board">
                                        <img
                                            src={lab3Power}
                                            alt="Rozdzielnia awaryjna z sześcioma obwodami"
                                            className="lab3-power-image"
                                        />

                                        {}
                                        {OBWODY.map((obwod, indeks) => {
                                            const wlaczony =
                                                przelaczniki.includes(
                                                    obwod.id
                                                )

                                            return (
                                                <button
                                                    key={obwod.id}
                                                    type="button"
                                                    className={`lab3-power-switch ${wlaczony ? 'is-on' : ''}`}
                                                    style={{
                                                        left: `${5.7 + indeks * 9.75}%`
                                                    }}
                                                    onClick={() =>
                                                        zmienPrzelacznik(
                                                            obwod.id
                                                        )
                                                    }
                                                    aria-label={`Obwód ${obwod.id}: ${obwod.nazwa}, ${wlaczony ? 'włączony' : 'wyłączony'}`}
                                                    aria-pressed={wlaczony}
                                                    title={`${obwod.nazwa} – ${obwod.moc} jednostek`}
                                                >
                                                    <span>
                                                        {wlaczony
                                                            ? 'ON'
                                                            : 'OFF'}
                                                    </span>
                                                </button>
                                            )
                                        })}

                                        {}
                                        <div className="lab3-power-bar">
                                            <div
                                                className={`lab3-power-bar-fill ${sumaMocy > LIMIT_MOCY
                                                    ? 'is-overloaded'
                                                    : ''
                                                    }`}
                                                style={{
                                                    width: `${Math.min(
                                                        (sumaMocy / LIMIT_MOCY) * 100,
                                                        100
                                                    )}%`
                                                }}
                                            />
                                        </div>

                                        {}
                                        <div className="lab3-power-readout">
                                            {sumaMocy} / {LIMIT_MOCY} j.
                                        </div>

                                        {}
                                        <div className="lab3-power-count">
                                            {przelaczniki.length} / 4
                                        </div>

                                        {}
                                        <button
                                            type="button"
                                            className="lab3-power-button lab3-power-button--reset"
                                            aria-label="Resetuj przełączniki"
                                            title="Resetuj przełączniki"
                                            onClick={resetujPrzelaczniki}
                                        />

                                        {}
                                        <button
                                            type="button"
                                            className="lab3-power-button lab3-power-button--start"
                                            aria-label="Uruchom zasilanie"
                                            title="Uruchom zasilanie"
                                            onClick={sprawdzZasilanie}
                                        />

                                        {}
                                        <button
                                            type="button"
                                            className="lab3-power-button lab3-power-button--hint"
                                            aria-label="Pokaż kolejną podpowiedź"
                                            title={`Podpowiedź ${liczbaPodpowiedzi}/3`}
                                            onClick={
                                                pokazKolejnaPodpowiedz
                                            }
                                            disabled={
                                                liczbaPodpowiedzi >=
                                                PODPOWIEDZI.length
                                            }
                                        />

                                        {}
                                        <button
                                            type="button"
                                            className="lab3-power-button lab3-power-button--back"
                                            aria-label="Wróć do pomieszczenia"
                                            title="Wróć do pomieszczenia"
                                            onClick={() =>
                                                setAktywnaZagadka(null)
                                            }
                                        />
                                    </div>

                                    {sumaMocy > LIMIT_MOCY && (
                                        <p style={{ color: '#fb7185' }}>
                                            ⚠ Ostrzeżenie: przekroczono
                                            limit mocy!
                                        </p>
                                    )}

                                    {bladZasilania && (
                                        <p
                                            role="alert"
                                            style={{
                                                color: '#fda4af',
                                                padding: '12px',
                                                background:
                                                    'rgba(159, 18, 57, 0.12)',
                                                borderRadius: '8px'
                                            }}
                                        >
                                            {bladZasilania}
                                        </p>
                                    )}

                                    {liczbaPodpowiedzi > 0 && (
                                        <div
                                            style={{
                                                marginTop: '16px',
                                                textAlign: 'left'
                                            }}
                                        >
                                            <h3 style={{ color: '#22d3ee' }}>
                                                💡 Podpowiedzi:{' '}
                                                {liczbaPodpowiedzi}/3
                                            </h3>

                                            {PODPOWIEDZI
                                                .slice(
                                                    0,
                                                    liczbaPodpowiedzi
                                                )
                                                .map(
                                                    (podpowiedz, indeks) => (
                                                        <p
                                                            key={indeks}
                                                            className="lab3-hint"
                                                        >
                                                            <strong>
                                                                Podpowiedź{' '}
                                                                {indeks + 1}
                                                            </strong>
                                                            {' — '}
                                                            {podpowiedz}
                                                        </p>
                                                    )
                                                )}
                                        </div>
                                    )}

                                    <p
                                        style={{
                                            color: '#8da3b2',
                                            fontSize: '12px',
                                            marginTop: '15px'
                                        }}
                                    >
                                        Liczba prób: {proby}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                )}


                {/* ZAGADKA 2*/}
                {aktywnaZagadka === 'monitoring' && (
                    <Room3Monitoring
                        onClose={() => setAktywnaZagadka(null)}
                        onComplete={zakonczMonitoring}
                        ukonczone={monitoringGotowy}
                    />
                )}

                {/* ZAGADKA 3*/}
                {aktywnaZagadka === 'wentylacja' && (
                    <Room3Ventilation
                        onClose={() => setAktywnaZagadka(null)}
                        onComplete={zakonczWentylacje}
                        ukonczone={wentylacjaGotowa}
                    />
                )}

                {/*TERMINAL */}
                {aktywnaZagadka === 'terminal' && (
                    <Room3Terminal
                        onClose={() => setAktywnaZagadka(null)}
                        onConnectUsb={podlaczUsb}
                        onAuthorize={autoryzujTerminal}
                        zasilanieGotowe={zasilanieGotowe}
                        monitoringGotowy={monitoringGotowy}
                        wentylacjaGotowa={wentylacjaGotowa}
                        maUsb={plecak.includes('nagranie')}
                        usbPodlaczone={usbPodlaczone}
                        terminalGotowy={terminalGotowy}
                    />
                )}

                {/* OKNO ZNALEZIONEGO PRZEDMIOTU */}
                {aktywnyPrzedmiot && znalezionyPrzedmiot && (
                    <div className="lab3-overlay">
                        <section
                            className="lab3-puzzle"
                            role="dialog"
                            aria-modal="true"
                            aria-label={znalezionyPrzedmiot.nazwa}
                            style={{
                                width: 'min(500px, 92vw)',
                                maxHeight: '90vh',
                                overflowY: 'auto',
                                padding: '25px',
                                textAlign: 'center'
                            }}
                        >
                            <p
                                style={{
                                    color: '#67e8f9',
                                    fontSize: '12px',
                                    letterSpacing: '2px'
                                }}
                            >
                                ZNALEZIONY PRZEDMIOT
                            </p>

                            <h2>{znalezionyPrzedmiot.nazwa}</h2>

                            <img
                                src={znalezionyPrzedmiot.obraz}
                                alt={znalezionyPrzedmiot.nazwa}
                                style={{
                                    display: 'block',
                                    width: '100%',
                                    maxWidth: '320px',
                                    maxHeight: '220px',
                                    objectFit: 'contain',
                                    margin: '15px auto'
                                }}
                            />

                            <p>{znalezionyPrzedmiot.opis}</p>

                            <div
                                style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    marginTop: '22px'
                                }}
                            >
                                <button
                                    type="button"
                                    className="lab3-action"
                                    onClick={() =>
                                        zabierzPrzedmiot(aktywnyPrzedmiot)
                                    }
                                >
                                    🎒 Zabierz do ekwipunku
                                </button>

                                <button
                                    type="button"
                                    className="lab3-action"
                                    onClick={zamknijPrzedmiot}
                                >
                                    Zamknij
                                </button>
                            </div>
                        </section>
                    </div>
                )}

            </div>
        </main>
    )
}
