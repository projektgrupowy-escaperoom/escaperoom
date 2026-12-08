
import { useState } from 'react'
import './game-ui.css'

function HintPanel({ hints = [] }) {
    const [level, setLevel] = useState(0)

    const currentHint = hints[Math.min(level - 1, hints.length - 1)]

    function showNextHint() {
        setLevel(current => Math.min(current + 1, Math.min(hints.length, 3)))
    }

    return (
        <section className="ai-hint-panel">
            <h2>PODPOWIEDZI</h2>
            <p className="ai-hint-description">
                Utknęło Cię w trakcie rozgrywki?
            </p>

            {level > 0 && currentHint && (
                <div className="ai-hint-content">
                    <span>POZIOM {level}</span>
                    <p>{currentHint}</p>
                </div>
            )}

            <button
                type="button"
                onClick={showNextHint}
                disabled={level >= Math.min(hints.length, 3)}
            >
                {level === 0
                    ? 'POKAŻ PODPOWIEDŹ'
                    : level >= Math.min(hints.length, 3)
                        ? 'BRAK DALSZYCH PODPOWIEDZI'
                        : 'KOLEJNA PODPOWIEDŹ'}
            </button>
        </section>
    )
}

export default HintPanel
