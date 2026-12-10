// Pokój 3 -> szafka zabezpieczeń: zamek szyfrowy, kod z dziennika i oznaczeń na piętrze
import { useState } from 'react'
import Keypad from './Keypad'
import { CABINET_DIGIT_LABELS, MESSAGES } from '../data'
import { validateCabinet } from '../room3Logic'
import './puzzlesRoom3.css'

export default function SecurityCabinet({ onSuccess, onClose }) {
    const [code, setCode] = useState('')
    const [feedback, setFeedback] = useState('')

    function submit() {
        if (validateCabinet(code)) {
            onSuccess()
            return
        }
        setFeedback(MESSAGES.cabinetError)
        setCode('')
    }

    return (
        <div className="ai3-overlay" onClick={onClose}>
            <div
                className="ai3-window ai3-cabinet"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Szafka zabezpieczeń"
            >
                <button type="button" className="ai3-close" onClick={onClose} aria-label="Zamknij szafkę">
                    ×
                </button>

                <p className="ai3-label">ARGUS TECHNOLOGIES // SECURITY CABINET</p>
                <h2>SZAFKA ZABEZPIECZEŃ</h2>
                <p className="ai3-description">
                    Zamek sekwencyjny przyjmuje 4 cyfry. Pod każdym polem wygrawerowano skrót oznaczenia.
                </p>

                <Keypad
                    value={code}
                    labels={CABINET_DIGIT_LABELS}
                    onChange={(next) => {
                        setCode(next)
                        setFeedback('')
                    }}
                    onSubmit={submit}
                />

                {feedback && <p className="ai3-feedback error">{feedback}</p>}
            </div>
        </div>
    )
}
