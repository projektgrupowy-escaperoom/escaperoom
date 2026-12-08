
import { useState } from 'react'
import lab3Ventilation from './lab3-ventilation.png'

const PODPOWIEDZI = [
    'Porównaj stężenie oparów w laboratorium z sąsiednimi strefami. Najważniejsze jest niedopuszczenie do rozprzestrzenienia skażenia.',

    'Obieg zamknięty tylko miesza powietrze. Nawiew może wypchnąć opary poza laboratorium. Potrzebny jest sposób ich usunięcia.',

    'Wybierz odciąg przez filtry, zamknij dodatkowy dopływ powietrza i utrzymaj niższe ciśnienie w laboratorium.'
]

export default function Room3Ventilation({
    onClose,
    onComplete,
    ukonczone = false
}) {
    const [tryb, setTryb] = useState('')
    const [doplyw, setDoplyw] = useState('')
    const [cisnienie, setCisnienie] = useState('')

    const [proceduraOtwarta, setProceduraOtwarta] = useState(false)
    const [liczbaPodpowiedzi, setLiczbaPodpowiedzi] = useState(0)
    const [proby, setProby] = useState(0)
    const [komunikat, setKomunikat] = useState('')
    const [sukces, setSukces] = useState(ukonczone)

    const gotowe = ukonczone || sukces

    function zmienTryb(wartosc) {
        setTryb(wartosc)
        setKomunikat('')
    }

    function zmienDoplyw(wartosc) {
        setDoplyw(wartosc)
        setKomunikat('')
    }

    function zmienCisnienie(wartosc) {
        setCisnienie(wartosc)
        setKomunikat('')
    }

    function sprawdzKonfiguracje() {
        if (gotowe) return

        if (!tryb || !doplyw || !cisnienie) {
            setKomunikat(
                'BŁĄD: Najpierw ustaw wszystkie trzy parametry instalacji.'
            )
            return
        }

        setProby((poprzednie) => poprzednie + 1)

        const poprawne =
            tryb === 'odciag' &&
            doplyw === 'zamkniety' &&
            cisnienie === 'ujemne'

        if (poprawne) {
            setSukces(true)

            setKomunikat(
                '✓ DEKONTAMINACJA ZAKOŃCZONA! Poziom oparów został obniżony. Blokada sanitarna sektora 04 została zwolniona.'
            )

            onComplete?.()
            return
        }

        if (tryb === 'obieg') {
            setKomunikat(
                'BŁĄD: Obieg zamknięty nie usuwa oparów ze skażonej strefy.'
            )
            return
        }

        if (tryb === 'nawiew') {
            setKomunikat(
                'BŁĄD: Nawiew może wypchnąć skażone powietrze do sąsiednich stref.'
            )
            return
        }

        if (doplyw === 'otwarty') {
            setKomunikat(
                'BŁĄD: Dodatkowy dopływ powietrza zakłóca izolację skażonej strefy.'
            )
            return
        }

        setKomunikat(
            'BŁĄD: Wyrównanie ciśnienia może spowodować rozprzestrzenienie oparów.'
        )
    }

    function resetuj() {
        if (gotowe) return

        setTryb('')
        setDoplyw('')
        setCisnienie('')
        setKomunikat('')
    }

    function pokazPodpowiedz() {
        setLiczbaPodpowiedzi((poprzednie) =>
            Math.min(poprzednie + 1, PODPOWIEDZI.length)
        )
    }

    return (
        <div className="lab3-overlay">
            <section
                className="lab3-puzzle lab3-vent-image-modal"
                role="dialog"
                aria-modal="true"
                aria-label="System wentylacji VT-03"
            >
                {}
                <div className="lab3-vent-image-board">
                    <img
                        src={lab3Ventilation}
                        className="lab3-vent-main-image"
                        alt="Panel diagnostyczny systemu wentylacji VT-03"
                    />

                    {}
                    <select
                        className="lab3-vent-select lab3-vent-select--mode"
                        value={tryb}
                        onChange={(event) =>
                            zmienTryb(event.target.value)
                        }
                        disabled={gotowe}
                        aria-label="Tryb pracy wentylacji"
                    >
                        <option value="">
                            Wybierz tryb...
                        </option>

                        <option value="obieg">
                            Obieg zamknięty
                        </option>

                        <option value="nawiew">
                            Nawiew świeżego powietrza
                        </option>

                        <option value="odciag">
                            Odciąg przez filtry
                        </option>
                    </select>

                    {}
                    <select
                        className="lab3-vent-select lab3-vent-select--air"
                        value={doplyw}
                        onChange={(event) =>
                            zmienDoplyw(event.target.value)
                        }
                        disabled={gotowe}
                        aria-label="Dopływ powietrza"
                    >
                        <option value="">
                            Wybierz ustawienie...
                        </option>

                        <option value="otwarty">
                            Otwórz dopływ
                        </option>

                        <option value="zamkniety">
                            Zamknij dopływ
                        </option>
                    </select>

                    {}
                    <select
                        className="lab3-vent-select lab3-vent-select--pressure"
                        value={cisnienie}
                        onChange={(event) =>
                            zmienCisnienie(event.target.value)
                        }
                        disabled={gotowe}
                        aria-label="Regulacja ciśnienia"
                    >
                        <option value="">
                            Wybierz ustawienie...
                        </option>

                        <option value="wyrownaj">
                            Wyrównaj ciśnienie
                        </option>

                        <option value="ujemne">
                            Niższe ciśnienie w laboratorium
                        </option>
                    </select>

                    {}
                    <button
                        type="button"
                        className="lab3-vent-image-button lab3-vent-image-button--procedure"
                        onClick={() =>
                            setProceduraOtwarta(true)
                        }
                        aria-label="Otwórz procedurę bezpieczeństwa"
                        title="Otwórz procedurę"
                    />

                    {}
                    <button
                        type="button"
                        className="lab3-vent-image-button lab3-vent-image-button--hint"
                        onClick={pokazPodpowiedz}
                        disabled={liczbaPodpowiedzi >= 3}
                        aria-label="Pokaż podpowiedź"
                        title={`Podpowiedź ${liczbaPodpowiedzi}/3`}
                    />

                    {}
                    <button
                        type="button"
                        className="lab3-vent-image-button lab3-vent-image-button--reset"
                        onClick={resetuj}
                        disabled={gotowe}
                        aria-label="Resetuj konfigurację"
                        title="Resetuj"
                    />

                    {}
                    <button
                        type="button"
                        className="lab3-vent-image-button lab3-vent-image-button--start"
                        onClick={sprawdzKonfiguracje}
                        disabled={gotowe}
                        aria-label="Uruchom dekontaminację"
                        title="Uruchom dekontaminację"
                    />

                    {}
                    <button
                        type="button"
                        className="lab3-vent-image-button lab3-vent-image-button--back"
                        onClick={onClose}
                        aria-label="Wróć do pokoju"
                        title="Wróć do pokoju"
                    />
                </div>

                {}
                <div className="lab3-vent-image-status">
                    <p>
                        Stan systemu:{' '}
                        <strong>
                            {gotowe
                                ? 'DEKONTAMINACJA ZAKOŃCZONA'
                                : 'OCZEKIWANIE NA KONFIGURACJĘ'}
                        </strong>
                    </p>

                    <p>Liczba prób: {proby}</p>

                    {komunikat && (
                        <p
                            role="status"
                            className={
                                gotowe
                                    ? 'lab3-vent-result-success'
                                    : 'lab3-vent-result-error'
                            }
                        >
                            {komunikat}
                        </p>
                    )}

                    {gotowe && (
                        <p className="lab3-vent-result-success">
                            ✓ Wentylacja działa prawidłowo.
                            Możesz kontynuować autoryzację
                            przy terminalu bezpieczeństwa.
                        </p>
                    )}

                    {PODPOWIEDZI
                        .slice(0, liczbaPodpowiedzi)
                        .map((podpowiedz, indeks) => (
                            <div
                                key={indeks}
                                className="lab3-hint"
                            >
                                <strong>
                                    💡 Podpowiedź {indeks + 1}
                                </strong>

                                <p>{podpowiedz}</p>
                            </div>
                        ))}

                    {liczbaPodpowiedzi < 3 && !gotowe && (
                        <p className="lab3-vent-hint-counter">
                            Odkryte podpowiedzi:
                            {' '}
                            {liczbaPodpowiedzi}/3
                        </p>
                    )}
                </div>

                {}
                {proceduraOtwarta && (
                    <div className="lab3-vent-procedure-overlay">
                        <div
                            className="lab3-vent-procedure-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Procedura dekontaminacji VT-03"
                        >
                            <p className="lab3-vent-procedure-kicker">
                                DOKUMENTACJA SYSTEMU VT-03
                            </p>

                            <h2>📋 Procedura dekontaminacji</h2>

                            <p>
                                System wykrył podwyższone stężenie
                                oparów w laboratorium. Należy
                                zabezpieczyć sąsiednie sektory.
                            </p>

                            <h3>1. Tryby pracy</h3>

                            <p>
                                <strong>Obieg zamknięty</strong>
                                {' — '}
                                miesza istniejące powietrze,
                                nie usuwając oparów.
                            </p>

                            <p>
                                <strong>Nawiew</strong>
                                {' — '}
                                wtłacza świeże powietrze
                                do pomieszczenia.
                            </p>

                            <p>
                                <strong>Odciąg przez filtry</strong>
                                {' — '}
                                kieruje skażone powietrze
                                do instalacji oczyszczającej.
                            </p>

                            <h3>2. Izolacja strefy</h3>

                            <p>
                                Podczas usuwania skażenia należy
                                odciąć dodatkowy dopływ powietrza.
                                Zapobiega to zaburzeniom
                                przepływu w instalacji.
                            </p>

                            <h3>3. Ciśnienie</h3>

                            <p>
                                W skażonym laboratorium należy
                                utrzymywać niższe ciśnienie
                                niż w sąsiednich strefach,
                                aby ograniczyć przemieszczanie oparów.
                            </p>

                            <p>
                                Po ustawieniu parametrów
                                uruchom automatyczną dekontaminację.
                            </p>

                            <button
                                type="button"
                                className="lab3-vent-close-procedure"
                                onClick={() =>
                                    setProceduraOtwarta(false)
                                }
                            >
                                Zamknij procedurę
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    )
}
