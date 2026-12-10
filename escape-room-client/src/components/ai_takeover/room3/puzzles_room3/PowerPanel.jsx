// Pokój 3 -> panel zasilania śluzy: karta dostępu, moduł przekaźnikowy (drag & drop),
// 4 pary przewodów i przełączniki obwodów ustawiające napięcie magistrali
import { useState } from 'react'
import { BREAKERS, BUS_LIMIT_VOLTS, IMAGES, LEFT_WIRES, MESSAGES, RIGHT_WIRES } from '../data'
import { sumVolts, validatePowerPanel } from '../room3Logic'
import { ITEM_DRAG_TYPE } from '../Room3Inventory'
import './puzzlesRoom3.css'

const INITIAL_BREAKERS = Object.fromEntries(BREAKERS.map((breaker) => [breaker.id, false]))

const allowDrop = (event) => event.preventDefault()

export default function PowerPanel({
    hasKeycard,
    hasRelay,
    cardApplied,
    moduleInstalled,
    onApplyCard,
    onInstallModule,
    onSuccess,
    onClose
}) {
    const [wires, setWires] = useState({})
    const [selectedWire, setSelectedWire] = useState(null)
    const [breakers, setBreakers] = useState(INITIAL_BREAKERS)
    const [feedback, setFeedback] = useState(null)

    const busReady = cardApplied && moduleInstalled
    const volts = sumVolts(breakers)
    const overload = volts > BUS_LIMIT_VOLTS
    const connectedCount = Object.keys(wires).length

    function info(text) {
        setFeedback({ text, error: false })
    }
    function error(text) {
        setFeedback({ text, error: true })
    }

    // ---------- Etap 1: karta i moduł ----------

    function applyCard() {
        if (cardApplied) return
        if (!hasKeycard) return error('Brak karty dostępu do serwerowni w ekwipunku.')
        onApplyCard()
        info('Karta zaakceptowana. Gniazdo modułu przekaźnikowego odblokowane.')
    }

    function installModule() {
        if (moduleInstalled) return
        if (!cardApplied) return error('Gniazdo jest zablokowane. Najpierw przyłóż kartę dostępu do czytnika.')
        if (!hasRelay) return error('Brak modułu przekaźnikowego w ekwipunku.')
        onInstallModule()
        info('Moduł przekaźnikowy wpięty w SLOT B. Magistrala czeka na połączenia.')
    }

    function dropOn(target) {
        return (event) => {
            event.preventDefault()
            const itemId = event.dataTransfer.getData(ITEM_DRAG_TYPE)
            if (target === 'reader' && itemId === 'keycard') return applyCard()
            if (target === 'slot' && itemId === 'relay') return installModule()
            error(MESSAGES.wrongItem)
        }
    }

    // ---------- Etap 2: przewody i przełączniki ----------

    function connectWire(rightId, leftId = selectedWire) {
        if (!busReady) return
        if (!leftId) return error('Najpierw wybierz przewód z lewej strony.')

        setWires((current) => {
            const next = Object.fromEntries(Object.entries(current).filter(([, target]) => target !== rightId))
            next[leftId] = rightId
            return next
        })
        setSelectedWire(null)
        setFeedback(null)
    }

    function toggleBreaker(breakerId) {
        if (!busReady) return
        setBreakers((current) => ({ ...current, [breakerId]: !current[breakerId] }))
        setFeedback(null)
    }

    function resetAttempt() {
        setWires({})
        setSelectedWire(null)
        setBreakers(INITIAL_BREAKERS)
    }

    function stabilize() {
        if (validatePowerPanel({ moduleInstalled, wires, breakers })) {
            onSuccess()
            return
        }
        resetAttempt()
        error(MESSAGES.panelError)
    }

    return (
        <div className="ai3-overlay" onClick={onClose}>
            <div
                className="ai3-window ai3-panel"
                style={{ '--ai3-window-bg': `url(${IMAGES.powerPanel})` }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Panel zasilania śluzy"
            >
                <button type="button" className="ai3-close" onClick={onClose} aria-label="Zamknij panel">
                    ×
                </button>

                <p className="ai3-label">ARGUS TECHNOLOGIES // POWER &amp; ACCESS CONTROL</p>
                <h2>PANEL ZASILANIA ŚLUZY SR-1</h2>

                <div className="ai3-lamps">
                    <span className={moduleInstalled ? 'on' : ''}>ZASILANIE</span>
                    <span className={overload ? 'alert' : ''}>STABILNOŚĆ</span>
                    <span className={cardApplied ? 'on' : 'warn'}>DOSTĘP</span>
                </div>

                <div className="ai3-panel-top">
                    <button
                        type="button"
                        className={`ai3-dropzone ${cardApplied ? 'done' : ''}`}
                        onDragOver={allowDrop}
                        onDrop={dropOn('reader')}
                        onClick={applyCard}
                    >
                        <strong>CZYTNIK KART</strong>
                        <span>{cardApplied ? 'KARTA ZAAKCEPTOWANA' : 'Przeciągnij tu kartę dostępu (lub kliknij)'}</span>
                    </button>

                    <button
                        type="button"
                        className={`ai3-dropzone ${moduleInstalled ? 'done' : ''} ${cardApplied ? '' : 'locked'}`}
                        onDragOver={allowDrop}
                        onDrop={dropOn('slot')}
                        onClick={installModule}
                    >
                        <strong>RELAY MODULE (SLOT B)</strong>
                        <span>{moduleInstalled ? 'MODUŁ WPIĘTY' : 'Przeciągnij tu moduł przekaźnikowy (lub kliknij)'}</span>
                    </button>
                </div>

                <fieldset className="ai3-bus" disabled={!busReady}>
                    <legend>{busReady ? 'MAGISTRALA ŚLUZY' : 'MAGISTRALA ZABLOKOWANA - przyłóż kartę i wepnij moduł'}</legend>

                    <div className="ai3-wires">
                        <div className="ai3-wire-column">
                            {LEFT_WIRES.map((wire) => (
                                <button
                                    type="button"
                                    key={wire.id}
                                    draggable={busReady}
                                    className={`ai3-wire ${selectedWire === wire.id ? 'selected' : ''} ${wires[wire.id] ? 'connected' : ''}`}
                                    onClick={() => setSelectedWire(wire.id)}
                                    onDragStart={(event) => {
                                        event.dataTransfer.setData('application/x-ai3-wire', wire.id)
                                        setSelectedWire(wire.id)
                                    }}
                                >
                                    <i style={{ backgroundColor: wire.color }} />
                                    {wire.name}
                                </button>
                            ))}
                        </div>

                        <div className="ai3-wire-column">
                            {RIGHT_WIRES.map((socket) => {
                                const source = LEFT_WIRES.find((wire) => wires[wire.id] === socket.id)
                                return (
                                    <button
                                        type="button"
                                        key={socket.id}
                                        className={`ai3-wire ai3-socket ${source ? 'connected' : ''}`}
                                        onDragOver={allowDrop}
                                        onDrop={(event) => {
                                            event.preventDefault()
                                            const leftId = event.dataTransfer.getData('application/x-ai3-wire')
                                            if (leftId) connectWire(socket.id, leftId)
                                        }}
                                        onClick={() => connectWire(socket.id)}
                                    >
                                        <i style={{ backgroundColor: socket.color }} />
                                        {socket.name}
                                        <small>{source ? `← ${source.name}` : 'wolne'}</small>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                    <p className="ai3-muted">Połączone pary: {connectedCount}/4</p>

                    <div className="ai3-breakers">
                        {BREAKERS.map((breaker) => (
                            <button
                                type="button"
                                key={breaker.id}
                                className={breakers[breaker.id] ? 'ai3-breaker on' : 'ai3-breaker'}
                                onClick={() => toggleBreaker(breaker.id)}
                                aria-pressed={breakers[breaker.id]}
                            >
                                <strong>{breaker.code}</strong>
                                <span>{breaker.name}</span>
                                <i />
                                <small>{breaker.volts} V</small>
                            </button>
                        ))}
                    </div>

                    <div className={`ai3-meter ${overload ? 'overload' : ''}`}>
                        <span>NAPIĘCIE MAGISTRALI</span>
                        <strong>{volts} V</strong>
                        <span>{overload ? 'PRZECIĄŻENIE!' : `limit magistrali: ${BUS_LIMIT_VOLTS} V`}</span>
                    </div>
                </fieldset>

                {feedback && <p className={`ai3-feedback ${feedback.error ? 'error' : ''}`}>{feedback.text}</p>}

                <div className="ai3-actions">
                    <button type="button" className="ai3-secondary" onClick={resetAttempt} disabled={!busReady}>
                        WYCZYŚĆ
                    </button>
                    <button
                        type="button"
                        className="ai3-primary"
                        onClick={stabilize}
                        disabled={!busReady || connectedCount < LEFT_WIRES.length}
                    >
                        STABILIZUJ ZASILANIE
                    </button>
                </div>
            </div>
        </div>
    )
}
