// US 06: Rozwiązywanie zagadek pomieszczenie 2 -> widok komnaty Anubisa
// Każdy klikalny element jest owinięty w HintSpot (złota ramka + przycisk "Podpowiedź?" na hover)
import { OBRAZY, POCHODNIE, TEKSTY } from './data'
import { HintSpot } from './HintSpot'
import './room2.css'

// Złote koła (przyciski przejść): pozycja [left %, top %]
const KOLO_MAAT = [4, 58]
const KOLO_SERCE = [94, 58]
const KOLO_POKOJ3 = [63.5, 46]

// Przycisk podpowiedzi po lewej, gdy element leży przy prawej krawędzi ekranu
const strona = (x, w = 0) => (x + w > 75 ? 'left' : 'right')

function ZloteKolo({ pozycja: [x, y], etykieta, onClick, hint, onHint }) {
    return (
        <HintSpot hint={hint} onHint={onHint} side={strona(x)} className="r2-hint-passage" style={{ left: `${x}%`, top: `${y}%` }}>
            <button type="button" className="game-passage-button" aria-label={etykieta} onClick={onClick} />
        </HintSpot>
    )
}

export function Room2Scene({ room2, onNextRoom, onHint }) {
    const { bramaOtwarta, znalezionoPioro, punkty, podpowiedzi, kliknijNisze, kliknijSerce } = room2

    return (
        <>
            <img
                src={bramaOtwarta ? OBRAZY.komnataOtwarta : OBRAZY.komnata}
                alt="Komnata Anubisa"
                className="game-anubis-room"
            />

            {bramaOtwarta ? (
                // Przejście do pomieszczenia 3
                <ZloteKolo
                    pozycja={KOLO_POKOJ3}
                    etykieta="Przejdź do kolejnej komnaty"
                    onClick={onNextRoom}
                    hint={podpowiedzi.przejscie}
                    onHint={onHint}
                />
            ) : (
                <>
                    {/* Animowany ogień na zapalonych pochodniach */}
                    {POCHODNIE.filter((p) => p.plomien).map(({ symbol, plomien: [x, y, skala, opoznienie] }) => (
                        <span
                            key={symbol}
                            className="torch-fire torch-fire-room2"
                            aria-hidden="true"
                            style={{ left: `${x}%`, top: `${y}%`, transform: `scale(${skala})`, '--flame-delay': `${opoznienie}s` }}
                        >
                            <span className="torch-glow" />
                            <span className="torch-flame" />
                            <span className="torch-flame torch-flame-inner" />
                        </span>
                    ))}

                    <ZloteKolo
                        pozycja={KOLO_MAAT}
                        etykieta="Ołtarz bogini Maat"
                        onClick={kliknijNisze}
                        hint={podpowiedzi.oltarz}
                        onHint={onHint}
                    />

                    {znalezionoPioro && (
                        <ZloteKolo
                            pozycja={KOLO_SERCE}
                            etykieta="Serce za kratą"
                            onClick={kliknijSerce}
                            hint={podpowiedzi.serce}
                            onHint={onHint}
                        />
                    )}

                    {punkty.map(([nazwa, x, y, w, h, akcja, podpowiedz], i) => (
                        <HintSpot
                            key={i}
                            hint={podpowiedz}
                            onHint={onHint}
                            side={strona(x, w)}
                            style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                        >
                            <button type="button" className="game-c2-spot" aria-label={nazwa} onClick={akcja} />
                        </HintSpot>
                    ))}
                </>
            )}
        </>
    )
}

// Ekran wejścia do komnaty, wyświetlany po przejściu przez bramę z pokoju 1
export function Room2Intro({ onDalej }) {
    return (
        <div className="game-panel-overlay">
            <div className="game-panel">
                <p>{TEKSTY.wstep}</p>

                <button type="button" className="game-riddle-button" onClick={onDalej}>
                    Dalej
                </button>
            </div>
        </div>
    )
}
