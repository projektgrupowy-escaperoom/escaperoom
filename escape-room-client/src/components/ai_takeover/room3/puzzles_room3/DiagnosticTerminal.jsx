// Pokój 3 -> terminal diagnostyczny: kod autoryzacji z dziennika + dwa właściwe tryby diagnostyki
import { useState } from 'react'
import Keypad from './Keypad'
import { IMAGES, MESSAGES, TERMINAL_DIAGNOSTICS, TERMINAL_LOGS, TERMINAL_MODES } from '../data'
import { validateTerminal } from '../room3Logic'
import './puzzlesRoom3.css'

const TABS = [
    { id: 'diagnostics', label: 'DIAGNOSTYKA' },
    { id: 'logs', label: 'LOGI' },
    { id: 'config', label: 'KONFIGURACJA' }
]

const INITIAL_MODES = Object.fromEntries(TERMINAL_MODES.map((mode) => [mode.id, false]))

export default function DiagnosticTerminal({ onSuccess, onClose }) {
    const [tab, setTab] = useState('diagnostics')
    const [modes, setModes] = useState(INITIAL_MODES)
    const [code, setCode] = useState('')
    const [feedback, setFeedback] = useState('')

    function toggleMode(modeId) {
        setModes((current) => ({ ...current, [modeId]: !current[modeId] }))
        setFeedback('')
    }

    function submit() {
        if (validateTerminal(code, modes)) {
            onSuccess()
            return
        }
        setFeedback(MESSAGES.terminalError)
        setCode('')
    }

    return (
        <div className="ai3-overlay" onClick={onClose}>
            <div
                className="ai3-window ai3-terminal"
                style={{ '--ai3-window-bg': `url(${IMAGES.console})` }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Terminal diagnostyczny"
            >
                <button type="button" className="ai3-close" onClick={onClose} aria-label="Zamknij terminal">
                    ×
                </button>

                <header className="ai3-terminal-header">
                    <div>
                        <p className="ai3-label">ARGUS TECHNOLOGIES // OD-7142</p>
                        <h2>TERMINAL BEZPIECZEŃSTWA I DIAGNOSTYKI</h2>
                    </div>
                    <span className="ai3-online">ONLINE</span>
                </header>

                <div className="ai3-terminal-grid">
                    <section className="ai3-screen">
                        <nav className="ai3-tabs">
                            {TABS.map(({ id, label }) => (
                                <button
                                    type="button"
                                    key={id}
                                    className={tab === id ? 'active' : ''}
                                    onClick={() => setTab(id)}
                                >
                                    {label}
                                </button>
                            ))}
                        </nav>

                        {tab === 'diagnostics' && (
                            <ul className="ai3-diagnostics">
                                {TERMINAL_DIAGNOSTICS.map((row) => (
                                    <li key={row.name} className={row.error ? 'error' : ''}>
                                        <span>{row.name}</span>
                                        <strong>{row.status}</strong>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {tab === 'logs' && (
                            <ul className="ai3-logs">
                                {TERMINAL_LOGS.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        )}

                        {tab === 'config' && (
                            <ul className="ai3-modes">
                                {TERMINAL_MODES.map((mode) => (
                                    <li key={mode.id}>
                                        <div>
                                            <strong>{mode.label}</strong>
                                            <span>{mode.description}</span>
                                        </div>
                                        <button
                                            type="button"
                                            className={modes[mode.id] ? 'ai3-switch on' : 'ai3-switch'}
                                            onClick={() => toggleMode(mode.id)}
                                            aria-pressed={modes[mode.id]}
                                        >
                                            {modes[mode.id] ? 'WŁ.' : 'WYŁ.'}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="ai3-auth">
                        <div className="ai3-cartridge-status">
                            <span>ACCESS CARTRIDGE</span>
                            <strong>KARTRIDŻ DIAGNOSTYCZNY WŁOŻONY</strong>
                        </div>

                        <p className="ai3-auth-title">KONSOLA AUTORYZACJI</p>
                        <p className="ai3-auth-text">Wprowadź 4-cyfrowy kod bufora śluzy i zatwierdź ENT.</p>

                        <Keypad
                            value={code}
                            onChange={(next) => {
                                setCode(next)
                                setFeedback('')
                            }}
                            onSubmit={submit}
                        />

                        {feedback && <p className="ai3-feedback error">{feedback}</p>}
                    </section>
                </div>
            </div>
        </div>
    )
}
