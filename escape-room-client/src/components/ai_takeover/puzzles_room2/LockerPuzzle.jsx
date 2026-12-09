
import { useState } from 'react'
import './lockerPuzzle.css'

export default function LockerPuzzle({ hasKey, onCardFound, onClose }) {
    const [opened, setOpened] = useState(false)
    const [cardTaken, setCardTaken] = useState(false)

    function openLocker() {
        if (!hasKey) return

        setOpened(true)
    }

    function takeCard() {
        if (!opened || cardTaken) return

        setCardTaken(true)
        onCardFound()
    }

    return (
        <div className="locker-puzzle-overlay" onClick={onClose}>
            <div
                className="locker-puzzle-window"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="locker-puzzle-close"
                    onClick={onClose}
                >
                    ×
                </button>

                <p className="locker-puzzle-label">ARGUS SECURITY</p>

                <h2>SZAFKA PRACOWNICZA</h2>

                <p className="locker-puzzle-description">
                    {opened
                        ? 'W szafce znajduje się karta dostępu pracownika.'
                        : hasKey
                            ? 'Masz odpowiedni kluczyk. Możesz otworzyć szafkę.'
                            : 'Szafka jest zamknięta. Potrzebny klucz, aby ją otworzyć.'}
                </p>

                <div className={`locker-visual ${opened ? 'locker-opened' : ''}`}>
                    <div className="locker-inside">
                        {opened && (
                            <div className="employee-card">
                                <div className="employee-card-header">
                                    ARGUS
                                </div>

                                <div className="employee-card-photo">
                                    <span>EMPLOYEE</span>
                                </div>

                                <div className="employee-card-info">
                                    <strong>EMPLOYEE ACCESS</strong>
                                    <span>ID: 0472</span>
                                    <span>STATUS: ACTIVE</span>
                                </div>

                                <div className="employee-card-footer">
                                    ACCESS CARD
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="locker-door">
                        <div className="locker-door-handle" />
                        <div className="locker-door-label">ARGUS</div>
                    </div>
                </div>

                {!opened ? (
                    <button
                        type="button"
                        className="locker-action-button"
                        onClick={openLocker}
                        disabled={!hasKey}
                    >
                        {hasKey ? 'OTWÓRZ SZAFKĘ' : 'POTRZEBNY KLUCZ'}
                    </button>
                ) : (
                    <button
                        type="button"
                        className="locker-action-button"
                        onClick={takeCard}
                        disabled={cardTaken}
                    >
                        WEŹ KARTĘ
                    </button>
                )}
            </div>
        </div>
    )
}
