
import { useState } from 'react'

import lab3Background from './lab3-background.png'
import lab3Instrukcja from './lab3-instrukcja.png'
import lab3Tabliczka from './lab3-tabliczka.png'
import lab3Usb from './lab3-usb.png'

export function Room3Scene({ room }) {
    const plecak = room.plecak ?? []

    const [skrzynkaWidoczna, setSkrzynkaWidoczna] = useState(false)
    const [kod, setKod] = useState('')
    const [blad, setBlad] = useState('')
    const [skrzynkaOtwarta, setSkrzynkaOtwarta] = useState(false)

    const modulZabrany = plecak.includes('modul')

    function otworzSkrzynke() {
        setSkrzynkaWidoczna(true)
        setBlad('')
    }

    function sprawdzKod(event) {
        event.preventDefault()

        if (kod === '317') {
            setSkrzynkaOtwarta(true)
            setBlad('')
        } else {
            setBlad('Nieprawidłowy kod serwisowy.')
        }
    }

    function zabierzModul() {
        room.zabierzPrzedmiot('modul')
        setSkrzynkaWidoczna(false)
    }

    return (
        <section className="lab3-scene lab3-scene--image">
            <img
                src={lab3Background}
                alt="Komora kontroli bezpieczeństwa"
                className="lab3-background"
            />

            {/* ROZDZIELNIA */}
            <button
                type="button"
                className="lab3-hotspot lab3-hotspot--power"
                aria-label="Panel zasilania"
                onClick={() => room.otworzUrzadzenie('zasilanie')}
            />

            {/* MONITORING */}
            <button
                type="button"
                className="lab3-hotspot lab3-hotspot--monitoring"
                aria-label="Monitoring"
                onClick={() => room.otworzUrzadzenie('monitoring')}
            />

            {/* WENTYLACJA */}
            <button
                type="button"
                className="lab3-hotspot lab3-hotspot--ventilation"
                aria-label="System wentylacji"
                onClick={() => room.otworzUrzadzenie('wentylacja')}
            />
            {/* TABLICZKA SERWISOWA NA WENTYLATORZE */}
            <img
                src={lab3Tabliczka}
                alt="Tabliczka znamionowa VT-317"
                className="lab3-vent-plate"
            />
          

            {/* TERMINAL */}
            <button
                type="button"
                className="lab3-hotspot lab3-hotspot--terminal"
                aria-label="Terminal bezpieczeństwa"
                onClick={() => room.otworzUrzadzenie('terminal')}
            />

            {/* SKRZYNKA */}
            <button
                type="button"
                className="lab3-hotspot lab3-hotspot--case"
                aria-label="Otwórz skrzynkę techniczną"
                title="Skrzynka techniczna"
                onClick={otworzSkrzynke}
            />

            {/* DRZWI */}
            <button
                type="button"
                className="lab3-hotspot lab3-hotspot--door"
                aria-label="Drzwi do sektora 04"
                onClick={() => room.otworzUrzadzenie('drzwi')}
            />

            {/* RAPORT NA WÓZKU */}
            {!plecak.includes('instrukcja') && (
                <button
                    type="button"
                    className="lab3-scene-item lab3-scene-item--manual"
                    aria-label="Raport techniczny"
                    title="Raport techniczny"
                    onClick={() => room.otworzPrzedmiot('instrukcja')}
                >
                    <img
                        src={lab3Instrukcja}
                        alt=""
                        className="lab3-collectible-image"
                    />
                </button>
            )}

            {/* USB NA BIURKU */}
            {!plecak.includes('nagranie') && (
                <button
                    type="button"
                    className="lab3-scene-item lab3-scene-item--usb"
                    aria-label="Nośnik danych"
                    title="Nośnik danych"
                    onClick={() => room.otworzPrzedmiot('nagranie')}
                >
                    <img
                        src={lab3Usb}
                        alt=""
                        className="lab3-collectible-image"
                    />
                </button>
            )}

            {/* OKNO SKRZYNKI */}
            {skrzynkaWidoczna && (
                <div className="lab3-case-overlay">
                    <div
                        className="lab3-case-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Skrzynka techniczna"
                    >
                        <p className="lab3-case-kicker">
                            SYSTEM WENTYLACJI · SEKTOR 03
                        </p>

                        <h2>🧰 Skrzynka techniczna</h2>

                        {!skrzynkaOtwarta && !modulZabrany ? (
                            <>
                                <p>
                                    Elektroniczny zamek wymaga
                                    trzycyfrowego kodu serwisowego.
                                </p>

                                <p>
                                    Numer serwisowy znajdziesz
                                    na instalacji wentylacyjnej
                                    w pomieszczeniu.
                                </p>

                                <form onSubmit={sprawdzKod}>
                                    <label
                                        htmlFor="lab3-case-code"
                                        className="lab3-case-label"
                                    >
                                        KOD SERWISOWY
                                    </label>

                                    <input
                                        id="lab3-case-code"
                                        className="lab3-case-input"
                                        type="text"
                                        inputMode="numeric"
                                        autoComplete="off"
                                        maxLength={3}
                                        value={kod}
                                        onChange={(event) => {
                                            setKod(
                                                event.target.value
                                                    .replace(/\D/g, '')
                                                    .slice(0, 3)
                                            )
                                            setBlad('')
                                        }}
                                        placeholder="— — —"
                                    />

                                    {blad && (
                                        <p
                                            className="lab3-case-error"
                                            role="alert"
                                        >
                                            {blad}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        className="lab3-case-button"
                                    >
                                        Otwórz skrzynkę
                                    </button>
                                </form>
                            </>
                        ) : modulZabrany ? (
                            <>
                                <p className="lab3-case-success">
                                    ✓ Skrzynka otwarta
                                </p>
                                <p>
                                    Moduł sterujący został już zabrany
                                    do ekwipunku.
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="lab3-case-success">
                                    ✓ Zamek odblokowany!
                                </p>

                                <div className="lab3-case-module">
                                    <span>🔧</span>
                                    <strong>Moduł sterujący VT-03</strong>
                                    <p>
                                        Element potrzebny do uruchomienia
                                        systemu wentylacji.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="lab3-case-button"
                                    onClick={zabierzModul}
                                >
                                    🎒 Zabierz moduł
                                </button>
                            </>
                        )}

                        <button
                            type="button"
                            className="lab3-case-button lab3-case-button--back"
                            onClick={() => setSkrzynkaWidoczna(false)}
                        >
                            Wróć do pomieszczenia
                        </button>
                    </div>
                </div>
            )}
        </section>
    )
}
