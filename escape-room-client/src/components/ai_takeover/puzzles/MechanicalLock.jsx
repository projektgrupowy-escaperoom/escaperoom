
import { useEffect, useRef, useState } from 'react'
import './puzzles.css'

const CORRECT_SEQUENCE = [1, 3, 0, 5, 4, 2]
const PIN_COUNT = 6

function MechanicalLock({ onSuccess, onClose }) {
    const [position, setPosition] = useState(0)
    const [progress, setProgress] = useState(0)
    const [feedback, setFeedback] = useState(
        'Użyj A/D, aby przesuwać wytrych. W, aby uderzyć.'
    )
    const [error, setError] = useState(false)
    const successTimer = useRef(null)

    function moveLeft() {
        setPosition(current => Math.max(0, current - 1))
    }

    function moveRight() {
        setPosition(current => Math.min(PIN_COUNT - 1, current + 1))
    }

    function strike() {
        if (progress >= CORRECT_SEQUENCE.length) return

        if (position === CORRECT_SEQUENCE[progress]) {
            const nextProgress = progress + 1

            setProgress(nextProgress)
            setError(false)

            if (nextProgress === CORRECT_SEQUENCE.length) {
                setFeedback('Mechanizm został odblokowany.')
                successTimer.current = setTimeout(() => {
                    onSuccess()
                }, 600)
                return
            }

            setFeedback(
                `Zapadka ${position} odbita poprawnie. ${nextProgress}/6`
            )
        } else {
            setProgress(0)
            setError(true)
            setFeedback('BŁĘDNA ZAPADKA! Mechanizm został zresetowany.')
        }
    }

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.repeat) return

            const key = event.key.toLowerCase()

            if (key === 'a') {
                event.preventDefault()
                moveLeft()
            } else if (key === 'd') {
                event.preventDefault()
                moveRight()
            } else if (key === 'w') {
                event.preventDefault()
                strike()
            } else if (key === 'escape') {
                onClose()
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [position, progress, onClose, onSuccess])

    useEffect(() => {
        return () => {
            clearTimeout(successTimer.current)
        }
    }, [])

    return (
        <div className="ai-puzzle-overlay">
            <div className="ai-puzzle-window ai-lock-window">
                <button
                    className="ai-close-button"
                    onClick={onClose}
                    type="button"
                    aria-label="Zamknij"
                >
                    ×
                </button>

                <p className="ai-puzzle-label">ARGUS TECHNOLOGIES</p>
                <h2>MECHANICZNA KŁÓDKA</h2>

                <p className="ai-lock-description">
                    Sześć zapadek blokuje mechanizm. Użyj wytrycha,
                    aby odbić je w odpowiedniej kolejności.
                </p>

                <div className="ai-lock-machine">
                    <div className="ai-lock-pin-grid">
                        {Array.from({ length: PIN_COUNT }, (_, index) => {
                            const completed = CORRECT_SEQUENCE
                                .slice(0, progress)
                                .includes(index)

                            return (
                                <div
                                    key={index}
                                    className={[
                                        'ai-lock-pin',
                                        position === index ? 'active' : '',
                                        completed ? 'completed' : ''
                                    ].join(' ')}
                                >
                                    <span className="ai-lock-pin-number">
                                        {index}
                                    </span>

                                    <div className="ai-lock-spring">
                                        {Array.from(
                                            { length: 5 },
                                            (_, springIndex) => (
                                                <span key={springIndex} />
                                            )
                                        )}
                                    </div>

                                    <div className="ai-lock-pin-body">
                                        <div className="ai-lock-pin-head" />
                                        <div className="ai-lock-pin-lower" />
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    <div className="ai-lock-pick-track">
                        <div
                            className="ai-lock-pick"
                            style={{
                                left: `${(position / (PIN_COUNT - 1)) * 100}%`
                            }}
                        >
                            <div className="ai-lock-pick-tip" />
                        </div>
                    </div>
                </div>

                <div className="ai-lock-progress">
                    <span>POSTĘP: {progress}/6</span>

                    <div className="ai-lock-progress-bar">
                        <div
                            style={{
                                width: `${(progress / PIN_COUNT) * 100}%`
                            }}
                        />
                    </div>
                </div>

                <p
                    className={[
                        'ai-lock-feedback',
                        error ? 'error' : '',
                        progress === PIN_COUNT ? 'success' : ''
                    ].join(' ')}
                    aria-live="polite"
                >
                    {feedback}
                </p>

                <div className="ai-lock-controls">
                    <button type="button" onClick={moveLeft}>
                        A
                        <span>LEWO</span>
                    </button>

                    <button
                        type="button"
                        className="ai-lock-hit"
                        onClick={strike}
                    >
                        W
                        <span>UDERZ</span>
                    </button>

                    <button type="button" onClick={moveRight}>
                        D
                        <span>PRAWO</span>
                    </button>
                </div>

                <p className="ai-lock-instructions">
                    A / D – przesuwanie wytrycha | W – uderzenie | ESC – zamknij
                </p>
            </div>
        </div>
    )
}

export default MechanicalLock
