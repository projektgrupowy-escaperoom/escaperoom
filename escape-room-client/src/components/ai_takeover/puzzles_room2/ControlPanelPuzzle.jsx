
import { useState } from 'react'
import './controlPanelPuzzle.css'

const INITIAL_BOARD = [
    [
        { type: 'corner', rotation: 0 },
        { type: 'straight', rotation: 0 },
        { type: 'corner', rotation: 0 },
        { type: 'straight', rotation: 0 }
    ],
    [
        { type: 'straight', rotation: 0 },
        { type: 'straight', rotation: 0 },
        { type: 'corner', rotation: 0 },
        { type: 'corner', rotation: 0 }
    ],
    [
        { type: 'corner', rotation: 0 },
        { type: 'straight', rotation: 0 },
        { type: 'straight', rotation: 0 },
        { type: 'corner', rotation: 0 }
    ],
    [
        { type: 'straight', rotation: 0 },
        { type: 'corner', rotation: 0 },
        { type: 'corner', rotation: 0 },
        { type: 'straight', rotation: 0 }
    ]
]

const DIRECTIONS = ['N', 'E', 'S', 'W']

const BASE_CONNECTIONS = {
    straight: ['N', 'S'],
    corner: ['N', 'E']
}

function rotateConnections(connections, rotation) {
    return connections.map((direction) => {
        const index = DIRECTIONS.indexOf(direction)
        return DIRECTIONS[(index + rotation) % 4]
    })
}

function getConnections(tile) {
    return rotateConnections(
        BASE_CONNECTIONS[tile.type],
        tile.rotation
    )
}

function checkConnection(board) {
    const rows = board.length
    const columns = board[0].length

    const start = { row: 1, col: 0 }
    const end = { row: 3, col: 3 }

    const visited = new Set()
    const queue = [start]

    const moves = {
        N: { row: -1, col: 0, opposite: 'S' },
        E: { row: 0, col: 1, opposite: 'W' },
        S: { row: 1, col: 0, opposite: 'N' },
        W: { row: 0, col: -1, opposite: 'E' }
    }

    while (queue.length > 0) {
        const current = queue.shift()
        const key = `${current.row}-${current.col}`

        if (visited.has(key)) continue
        visited.add(key)

        const currentTile = board[current.row][current.col]
        const currentConnections = getConnections(currentTile)

        if (
            current.row === end.row &&
            current.col === end.col &&
            currentConnections.includes('E')
        ) {
            return true
        }

        currentConnections.forEach((direction) => {
            const move = moves[direction]

            const nextRow = current.row + move.row
            const nextCol = current.col + move.col

            if (
                nextRow < 0 ||
                nextRow >= rows ||
                nextCol < 0 ||
                nextCol >= columns
            ) {
                return
            }

            const nextTile = board[nextRow][nextCol]
            const nextConnections = getConnections(nextTile)

            if (!nextConnections.includes(move.opposite)) return

            queue.push({
                row: nextRow,
                col: nextCol
            })
        })
    }

    return false
}

export default function ControlPanelPuzzle({
    hasCard,
    accessRestored,
    powerAlreadyRestored = false,
    onPowerRestored,
    onClose
}) {
    const [screen, setScreen] = useState(
        powerAlreadyRestored ? 'success' : 'access'
    )

    const [board, setBoard] = useState(INITIAL_BOARD)
    const [blackout, setBlackout] = useState(false)
    const [message, setMessage] = useState('')

    function applyCard() {
        if (!hasCard) {
            setMessage('BŁĄD: NIE WYKRYTO KARTY PRACOWNIKA.')
            return
        }

        if (!accessRestored) {
            setMessage(
                'ODMOWA DOSTĘPU: BRAK UPRAWNIEŃ DO STEROWANIA WINDĄ.'
            )
            return
        }

        setMessage('')
        setScreen('hacking')
    }

    function rotateTile(row, col) {
        if (!blackout) {
            setBlackout(true)
        }

        setBoard((currentBoard) =>
            currentBoard.map((boardRow, rowIndex) =>
                boardRow.map((tile, colIndex) => {
                    if (rowIndex !== row || colIndex !== col) {
                        return tile
                    }

                    return {
                        ...tile,
                        rotation: (tile.rotation + 1) % 4
                    }
                })
            )
        )
    }

    function selectRotation(row, col, rotation) {
        setBoard((currentBoard) =>
            currentBoard.map((boardRow, rowIndex) =>
                boardRow.map((tile, colIndex) => {
                    if (rowIndex !== row || colIndex !== col) {
                        return tile
                    }

                    return {
                        ...tile,
                        rotation
                    }
                })
            )
        )
    }

    function restorePower() {
        if (checkConnection(board)) {
            setScreen('success')
            onPowerRestored()
            return
        }

        setBoard(INITIAL_BOARD)
        setMessage(
            'BŁĄD POŁĄCZENIA. NIEPRAWIDŁOWA TRASA SYGNAŁU. KONFIGURACJA ZOSTAŁA ZRESETOWANA.'
        )
    }

    return (
        <div className="control-panel-overlay" onClick={onClose}>
            <div
                className="control-panel-window"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="control-panel-close"
                    onClick={onClose}
                >
                    ×
                </button>

                <p className="control-panel-label">
                    ARGUS CORPORATION // SYSTEM STEROWANIA
                </p>

                {screen === 'access' && (
                    <>
                        <h2>PANEL STEROWANIA WINDĄ</h2>

                        <p className="control-panel-description">
                            System wymaga autoryzacji pracownika.
                            Przyłóż kartę dostępu do czytnika.
                        </p>

                        <div className="control-panel-card-reader">
                            <div className="control-panel-reader-light" />
                            <span>CZYTNIK KART</span>
                        </div>

                        {message && (
                            <p className="control-panel-error">
                                {message}
                            </p>
                        )}

                        <button
                            type="button"
                            className="control-panel-button"
                            onClick={applyCard}
                        >
                            PRZYŁÓŻ KARTĘ
                        </button>
                    </>
                )}

                {screen === 'hacking' && (
                    <>
                        <h2>PRZEJĘCIE STEROWANIA WINDĄ</h2>

                        {!blackout ? (
                            <>
                                <p className="control-panel-description">
                                    Połącz serwer ARGUS ze sterownikiem windy.
                                    Zapamiętaj układ przewodów. Pierwsza ingerencja
                                    spowoduje aktywację procedury bezpieczeństwa.
                                </p>

                                <p className="control-panel-status">
                                    PODGLĄD UKŁADU – OŚWIETLENIE AKTYWNE
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="control-panel-warning">
                                    WYKRYTO NIEAUTORYZOWANĄ INGERENCJĘ.
                                    <br />
                                    SYSTEM OŚWIETLENIA WYŁĄCZONY.
                                    <br />
                                    PROCEDURA ZABEZPIECZAJĄCA AKTYWOWANA.
                                </p>

                                <p className="control-panel-description">
                                    Wybierz właściwy kąt obrotu każdego przewodu.
                                    Układ połączeń jest niewidoczny.
                                </p>
                            </>
                        )}

                        <div className={`control-panel-board ${blackout ? 'is-dark' : ''}`}>
                            {board.map((row, rowIndex) =>
                                row.map((tile, colIndex) => (
                                    <div
                                        className="control-panel-tile"
                                        key={`${rowIndex}-${colIndex}`}
                                    >
                                        {!blackout ? (
                                            <button
                                                type="button"
                                                className="control-panel-wire"
                                                onClick={() => rotateTile(rowIndex, colIndex)}
                                                aria-label={`Obróć przewód ${rowIndex + 1}, ${colIndex + 1}`}
                                            >
                                                <span
                                                    className={`wire-shape wire-${tile.type}`}
                                                    style={{
                                                        transform: `rotate(${tile.rotation * 90}deg)`
                                                    }}
                                                />
                                            </button>
                                        ) : (
                                            <div className="control-panel-rotation-options">
                                                {[0, 1, 2, 3].map((rotation) => (
                                                    <button
                                                        type="button"
                                                        key={rotation}
                                                        className={
                                                            tile.rotation === rotation
                                                                ? 'rotation-option selected'
                                                                : 'rotation-option'
                                                        }
                                                        onClick={() =>
                                                            selectRotation(
                                                                rowIndex,
                                                                colIndex,
                                                                rotation
                                                            )
                                                        }
                                                    >
                                                        {rotation * 90}°
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {rowIndex === 1 && colIndex === 0 && (
                                            <span className="control-panel-endpoint source">
                                                SERWER
                                            </span>
                                        )}

                                        {rowIndex === 3 && colIndex === 3 && (
                                            <span className="control-panel-endpoint destination">
                                                WINDA
                                            </span>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>

                        {blackout && (
                            <p className="control-panel-dark-info">
                                ŚWIATŁO WYŁĄCZONE – WYBIERZ KĄT OBROTU
                            </p>
                        )}

                        {message && (
                            <p className="control-panel-error">
                                {message}
                            </p>
                        )}

                        <button
                            type="button"
                            className="control-panel-button"
                            onClick={restorePower}
                            disabled={!blackout}
                        >
                            PRZYWRÓĆ ZASILANIE
                        </button>
                    </>
                )}

                {screen === 'success' && (
                    <>
                        <h2 className="control-panel-success-title">
                            ZASILANIE PRZYWRÓCONE
                        </h2>

                        <div className="control-panel-success">
                            <p>SYSTEM ZASILANIA: AKTYWNY</p>
                            <p>STEROWNIK WINDY: ZASILANY</p>
                            <p>POŁĄCZENIE Z ARGUS: OGRANICZONE</p>
                        </div>

                        <p className="control-panel-description">
                            Zasilanie windy zostało przywrócone.
                            Możesz teraz skorzystać z panelu windy.
                        </p>

                        <button
                            type="button"
                            className="control-panel-button"
                            onClick={onClose}
                        >
                            ZAMKNIJ PANEL
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}
