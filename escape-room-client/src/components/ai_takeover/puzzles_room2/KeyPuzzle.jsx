
import { useEffect, useState } from 'react'
import './keyPuzzle.css'

export default function KeyPuzzle({ onKeyFound, onClose }) {
    const [hits, setHits] = useState(0)

    useEffect(() => {
        if (hits !== 3) return

        const timeout = setTimeout(() => {
            onKeyFound()
        }, 1000)

        return () => clearTimeout(timeout)
    }, [hits, onKeyFound])

    function hitGlass() {
        if (hits >= 3) return

        setHits((current) => current + 1)
    }

    return (
        <div className="key-puzzle-overlay" onClick={onClose}>
            <div
                className="key-puzzle-window"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="key-puzzle-close"
                    type="button"
                    onClick={onClose}
                >
                    ×
                </button>

                <p className="key-puzzle-label">ARGUS SECURITY</p>
                <h2>GABLOTKA ZABEZPIECZEŃ</h2>

                <p className="key-puzzle-description">
                    Za szybą znajduje się niewielki kluczyk.
                    Musisz jakoś dostać się do środka.
                </p>

                <div className={`key-puzzle-glass glass-stage-${hits}`}>
                    {hits < 3 ? (
                        <>
                            <div className="key-puzzle-key">
                                <svg viewBox="0 0 120 70" role="img" aria-label="Kluczyk">
                                    <circle cx="29" cy="35" r="15" />
                                    <circle cx="29" cy="35" r="6" />
                                    <path d="M44 35 H101 V43 H91 V51 H81 V43 H44 Z" />
                                </svg>
                            </div>

                            <svg
                                className="key-puzzle-cracks"
                                viewBox="0 0 320 230"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                            >
                                {hits >= 1 && (
                                    <g className="crack-lines crack-stage-one">
                                        <path d="M160 112 L130 80 L119 45 M130 80 L93 87 L68 69 M130 80 L137 45 L151 22" />
                                        <path d="M160 112 L190 83 L213 65 M190 83 L225 91 L250 77" />
                                        <path d="M160 112 L145 148 L119 174 M145 148 L159 180 L151 207" />
                                    </g>
                                )}

                                {hits >= 2 && (
                                    <g className="crack-lines crack-stage-two">
                                        <path d="M160 112 L105 118 L78 139 L47 145 M105 118 L88 102 L65 99" />
                                        <path d="M160 112 L207 130 L235 158 L267 164 M207 130 L230 111 L257 105" />
                                        <path d="M130 80 L104 54 L88 29 M190 83 L211 48 L239 31" />
                                        <path d="M145 148 L112 163 L91 194 M180 145 L205 177 L227 201" />
                                    </g>
                                )}
                            </svg>
                        </>
                    ) : (
                        <div className="key-puzzle-broken">
                            <div className="key-puzzle-key key-puzzle-key-found">
                                <svg viewBox="0 0 120 70" role="img" aria-label="Odnaleziony kluczyk">
                                    <circle cx="29" cy="35" r="15" />
                                    <circle cx="29" cy="35" r="6" />
                                    <path d="M44 35 H101 V43 H91 V51 H81 V43 H44 Z" />
                                </svg>
                            </div>
                            <span>SZYBA ROZBITA</span>
                        </div>
                    )}
                </div>

                <div className="key-puzzle-progress">
                    <span>STAN SZYBY</span>
                    <div className="key-puzzle-progress-bar">
                        <div style={{ width: `${(hits / 3) * 100}%` }} />
                    </div>
                    <span>{hits}/3</span>
                </div>

                {hits < 3 ? (
                    <button
                        type="button"
                        className="key-puzzle-hit-button"
                        onClick={hitGlass}
                    >
                        ZBIJ SZYBĘ
                    </button>
                ) : (
                    <p className="key-puzzle-success">
                        KLUCZYK ZDOBYTY
                    </p>
                )}
            </div>
        </div>
    )
}
