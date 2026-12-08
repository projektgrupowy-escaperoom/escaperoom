// Podpowiedzi w pomieszczeniu 2 -> kontener klikalnego elementu komnaty Anubisa:
// na hover/focus rysuje złotą ramkę i pokazuje obok przycisk "Podpowiedź?".
// Przycisk jest dzieckiem kontenera (bez szczeliny dzięki paddingowi), a ukrywanie ma małe opóźnienie, więc nic nie miga.
import { useEffect, useRef, useState } from 'react'

const OPOZNIENIE_UKRYCIA_MS = 200

// side: 'right' | 'left' | 'above' | 'below' – po której stronie ramki pojawia się przycisk
// inline: element w treści okna (np. bloki ołtarza) zamiast pozycjonowanego absolutnie punktu na scenie
export function HintSpot({ hint, onHint, side = 'right', inline = false, className = '', style, children }) {
    const [aktywny, setAktywny] = useState(false)
    const timer = useRef(null)

    const pokaz = () => {
        clearTimeout(timer.current)
        setAktywny(true)
    }
    const ukryj = () => {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setAktywny(false), OPOZNIENIE_UKRYCIA_MS)
    }

    useEffect(() => () => clearTimeout(timer.current), [])

    const pokazPodpowiedz = (event) => {
        // Kliknięcie "Podpowiedź?" nie może uruchomić akcji elementu ani zamknąć okna
        event.stopPropagation()
        event.preventDefault()
        onHint(typeof hint === 'function' ? hint() : hint)
    }

    const klasy = ['r2-hint-spot', `r2-hint-${side}`, inline && 'r2-hint-inline', aktywny && 'is-active', className]
        .filter(Boolean)
        .join(' ')

    return (
        <div className={klasy} style={style} onMouseEnter={pokaz} onMouseLeave={ukryj} onFocus={pokaz} onBlur={ukryj}>
            {children}

            <div className="r2-hint-anchor">
                <button type="button" className="r2-hint-button" tabIndex={aktywny ? 0 : -1} onClick={pokazPodpowiedz}>
                    Podpowiedź?
                </button>
            </div>
        </div>
    )
}

// Prosty dymek z treścią podpowiedzi
export function HintBubble({ tekst, onClose }) {
    if (!tekst) return null

    return (
        <div className="r2-hint-bubble" role="status" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="r2-hint-bubble-close" onClick={onClose} aria-label="Zamknij podpowiedź">
                ×
            </button>
            <strong>Podpowiedź</strong>
            <p>{tekst}</p>
        </div>
    )
}
