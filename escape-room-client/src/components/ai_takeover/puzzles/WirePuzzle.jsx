
import { useState } from 'react'
import './puzzles.css'

const LEFT_WIRES = [
    { id: 'white', name: 'Biały', color: '#eeeeee', target: 'purple' },
    { id: 'yellow', name: 'Żółty', color: '#e9d52d', target: 'red' },
    { id: 'pink', name: 'Różowy', color: '#e64bd4', target: 'black' },
    { id: 'blue', name: 'Niebieski', color: '#315be8', target: 'cyan' }
]

const RIGHT_WIRES = [
    { id: 'cyan', name: 'Jasnoniebieski', color: '#55c8e8' },
    { id: 'purple', name: 'Fioletowy', color: '#8739bd' },
    { id: 'black', name: 'Czarny', color: '#25282d' },
    { id: 'red', name: 'Czerwony', color: '#df3939' }
]

export default function WirePuzzle({ onClose, onSuccess }) {
    const [connections, setConnections] = useState({})
    const [selectedWire, setSelectedWire] = useState(null)
    const [feedback, setFeedback] = useState('')

    const connectedCount = Object.keys(connections).length
    const allConnected = connectedCount === LEFT_WIRES.length

    function connectWire(rightId, leftId = selectedWire) {
        if (!leftId) {
            setFeedback('Najpierw wybierz przewód z lewej strony.')
            return
        }

        setConnections((currentConnections) => {
            const updatedConnections = { ...currentConnections }

            Object.keys(updatedConnections).forEach((wireId) => {
                if (updatedConnections[wireId] === rightId) {
                    delete updatedConnections[wireId]
                }
            })

            updatedConnections[leftId] = rightId
            return updatedConnections
        })

        setSelectedWire(null)
        setFeedback('')
    }

    function checkConnections() {
        const correct = LEFT_WIRES.every((wire) => {
            return connections[wire.id] === wire.target
        })

        if (correct) {
            onSuccess?.()
            return
        }

        setFeedback(
            'Połączenia nie są jeszcze prawidłowe. Sprawdź kartę serwisanta i popraw przewody.'
        )
    }

    function resetConnections() {
        setConnections({})
        setSelectedWire(null)
        setFeedback('')
    }

    return (
        <div className="ai-puzzle-overlay">
            <div className="ai-puzzle-window ai-wire-window">
                <button
                    type="button"
                    className="ai-close-button"
                    onClick={onClose}
                    aria-label="Zamknij"
                >
                    ×
                </button>

                <p className="ai-puzzle-label">AWARYJNY PANEL ELEKTRYCZNY</p>
                <h2>Połącz przewody</h2>
                <p>
                    Przeciągnij przewód z lewej strony na odpowiednie zakończenie
                    po prawej. Możesz też kliknąć przewód, a następnie jego
                    zakończenie.
                </p>

                <div className="ai-wire-layout">
                    <section className="ai-wire-column">
                        <h3>LEWA STRONA</h3>
                        <div className="ai-wire-list">
                            {LEFT_WIRES.map((wire) => (
                                <button
                                    type="button"
                                    key={wire.id}
                                    draggable
                                    className={`ai-wire ${selectedWire === wire.id ? 'selected' : ''} ${connections[wire.id] ? 'connected' : ''}`}
                                    onClick={() => {
                                        setSelectedWire(wire.id)
                                        setFeedback('')
                                    }}
                                    onDragStart={(event) => {
                                        event.dataTransfer.setData('text/plain', wire.id)
                                        event.dataTransfer.effectAllowed = 'move'
                                        setSelectedWire(wire.id)
                                    }}
                                >
                                    <i style={{ backgroundColor: wire.color }} />
                                    <span className="ai-wire-name">{wire.name}</span>
                                    <span className="ai-wire-state">
                                        {connections[wire.id] ? 'Połączono' : 'Przeciągnij'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="ai-wire-column">
                        <h3>PRAWA STRONA</h3>
                        <div className="ai-wire-sockets">
                            {RIGHT_WIRES.map((wire) => {
                                const sourceId = Object.keys(connections).find(
                                    (leftId) => connections[leftId] === wire.id
                                )
                                const sourceWire = LEFT_WIRES.find(
                                    (leftWire) => leftWire.id === sourceId
                                )

                                return (
                                    <button
                                        type="button"
                                        key={wire.id}
                                        className={`ai-wire-socket ${sourceId ? 'connected' : ''}`}
                                        onDragOver={(event) => event.preventDefault()}
                                        onDrop={(event) => {
                                            event.preventDefault()
                                            const draggedWire = event.dataTransfer.getData('text/plain')
                                            connectWire(wire.id, draggedWire)
                                        }}
                                        onClick={() => connectWire(wire.id)}
                                    >
                                        <i style={{ backgroundColor: wire.color }} />
                                        <span className="ai-wire-name">{wire.name}</span>
                                        <span className="ai-wire-state">
                                            {sourceWire ? sourceWire.name : 'Upuść tutaj'}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>
                    </section>
                </div>

                <p className="ai-wire-progress">
                    Podłączone przewody: {connectedCount}/4
                </p>

                {feedback && (
                    <p className="ai-puzzle-feedback error">{feedback}</p>
                )}

                <div className="ai-wire-actions">
                    <button
                        type="button"
                        className="ai-secondary-button"
                        onClick={resetConnections}
                    >
                        WYCZYŚĆ
                    </button>
                    <button
                        type="button"
                        onClick={checkConnections}
                        disabled={!allConnected}
                    >
                        SPRAWDŹ POŁĄCZENIA
                    </button>
                </div>
            </div>
        </div>
    )
}
