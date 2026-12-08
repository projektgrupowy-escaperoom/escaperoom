import { useState } from 'react'
import './puzzles.css'

const FILES = [
    {
        id: 'system',
        name: 'system.log',
        content: `08.07.2089 02:14:03
Uruchomiono lokalne środowisko serwisowe.
Data systemowa: 08.07.2089
Kopie zapasowe wykonywane są każdego 10. dnia miesiąca.`
    },
    {
        id: 'access',
        name: 'access.log',
        content: `04.04.2088 | Kopia archiwalna
Kod odzyskiwania: 040488

10.01.2089 | Kopia wykonana poprawnie
Kod odzyskiwania: 100189

10.07.2089 | Kopia zaplanowana
Oczekiwanie na termin wykonania.`
    },
    {
        id: 'backup',
        name: 'backup.log',
        content: `Dostępne kopie lokalne:

04.2088 – archiwum
01.2089 – wykonana
07.2089 – termin wykonania: 10.07.2089

Ostatnia wykonana kopia przed bieżącym miesiącem:
01.2089`
    }
]

export default function TerminalPuzzle({ onClose, onSuccess }) {
    const [openedFile, setOpenedFile] = useState(null)
    const [programOpen, setProgramOpen] = useState(false)
    const [code, setCode] = useState('')
    const [feedback, setFeedback] = useState('')

    function submitCode(event) {
        event.preventDefault()

        if (code.trim() === '100189') {
            onSuccess?.()
            return
        }

        setFeedback('Nieprawidłowy kod odzyskiwania.')
    }

    function closeProgram() {
        setProgramOpen(false)
        setCode('')
        setFeedback('')
    }

    return (
        <div className="ai-puzzle-overlay ai-terminal-overlay">
            <div className="ai-puzzle-window ai-terminal-window">
                <div className="ai-terminal-topbar">
                    <div className="ai-terminal-brand">
                        <span className="ai-terminal-status-dot" />
                        <div>
                            <strong>ARGUS TECHNOLOGIES</strong>
                            <span>LOKALNE ŚRODOWISKO SERWISOWE</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="ai-terminal-close"
                        onClick={onClose}
                        aria-label="Zamknij terminal"
                    >
                        ×
                    </button>
                </div>

                <div className="ai-terminal-desktop">
                    <div className="ai-terminal-desktop-info">
                        <div>
                            <span className="ai-terminal-desktop-label">
                                PULPIT SERWISOWY
                            </span>
                            <strong>Pliki lokalne</strong>
                        </div>
                        <div className="ai-terminal-desktop-time">
                            <span>DATA SYSTEMOWA</span>
                            <strong>08.07.2089 · 02:14</strong>
                        </div>
                    </div>

                    <div className="ai-terminal-icons">
                        {FILES.map((file) => (
                            <button
                                type="button"
                                key={file.id}
                                className="ai-terminal-icon"
                                onClick={() => setOpenedFile(file)}
                            >
                                <span className="ai-terminal-file-symbol">
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <span>{file.name}</span>
                            </button>
                        ))}

                        <button
                            type="button"
                            className="ai-terminal-icon"
                            onClick={() => setProgramOpen(true)}
                        >
                            <span className="ai-terminal-app-symbol">A</span>
                            <span>access_recovery.exe</span>
                        </button>
                    </div>

                    {openedFile && (
                        <div className="ai-terminal-file-window">
                            <div className="ai-terminal-window-header">
                                <strong>{openedFile.name}</strong>
                                <button
                                    type="button"
                                    onClick={() => setOpenedFile(null)}
                                    aria-label="Zamknij plik"
                                >
                                    ×
                                </button>
                            </div>
                            <pre>{openedFile.content}</pre>
                        </div>
                    )}

                    {programOpen && (
                        <form
                            className="ai-terminal-program-window"
                            onSubmit={submitCode}
                        >
                            <div className="ai-terminal-window-header">
                                <strong>Odzyskiwanie dostępu</strong>
                                <button
                                    type="button"
                                    onClick={closeProgram}
                                    aria-label="Zamknij program"
                                >
                                    ×
                                </button>
                            </div>

                            <p>
                                Wprowadź kod odzyskiwania zapisany w lokalnych logach.
                            </p>
                            <label htmlFor="recovery-code">KOD ODZYSKIWANIA</label>
                            <input
                                id="recovery-code"
                                value={code}
                                onChange={(event) => {
                                    setCode(event.target.value)
                                    setFeedback('')
                                }}
                                autoComplete="off"
                                spellCheck="false"
                            />

                            {feedback && (
                                <p className="ai-terminal-feedback error">
                                    {feedback}
                                </p>
                            )}

                            <button type="submit" className="ai-terminal-submit">
                                URUCHOM ODZYSKIWANIE
                            </button>
                        </form>
                    )}
                </div>

                <div className="ai-terminal-footer">
                    <span>POŁĄCZENIE LOKALNE</span>
                    <span>TRYB SERWISOWY</span>
                </div>
            </div>
        </div>
    )
}
