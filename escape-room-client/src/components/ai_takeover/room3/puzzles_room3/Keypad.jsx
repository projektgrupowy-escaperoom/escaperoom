// Pokój 3 -> klawiatura numeryczna (terminal i szafka zabezpieczeń); obsługuje też cyfry z klawiatury fizycznej
import { useEffect, useRef } from 'react'

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'ENT']

function pressKey(key, { value, onChange, onSubmit, maxLength }) {
    if (key === 'CLR') return onChange('')
    if (key === 'ENT') return onSubmit()
    if (value.length < maxLength) onChange(value + key)
}

export default function Keypad({ value, onChange, onSubmit, maxLength = 4, labels }) {
    // Aktualne wartości w ref, aby nasłuch klawiatury rejestrować tylko raz
    const latest = useRef({ value, onChange, onSubmit, maxLength })
    useEffect(() => {
        latest.current = { value, onChange, onSubmit, maxLength }
    })

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.target instanceof HTMLInputElement) return
            const current = latest.current

            if (/^\d$/.test(event.key)) {
                pressKey(event.key, current)
            } else if (event.key === 'Enter') {
                // Enter na przycisku i tak wywoła jego kliknięcie
                if (event.target instanceof HTMLButtonElement) return
                event.preventDefault()
                pressKey('ENT', current)
            } else if (event.key === 'Backspace') {
                current.onChange(current.value.slice(0, -1))
            } else if (event.key === 'Delete') {
                pressKey('CLR', current)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <div className="ai3-keypad">
            <div className="ai3-keypad-display" aria-live="polite">
                {Array.from({ length: maxLength }, (_, index) => (
                    <div key={index} className="ai3-keypad-digit">
                        <strong>{value[index] ?? '_'}</strong>
                        {labels?.[index] && <span>{labels[index]}</span>}
                    </div>
                ))}
            </div>

            <div className="ai3-keypad-grid">
                {KEYS.map((key) => (
                    <button
                        type="button"
                        key={key}
                        className={key === 'ENT' ? 'ai3-key ai3-key-enter' : key === 'CLR' ? 'ai3-key ai3-key-clear' : 'ai3-key'}
                        onClick={() => pressKey(key, { value, onChange, onSubmit, maxLength })}
                    >
                        {key}
                    </button>
                ))}
            </div>
        </div>
    )
}
