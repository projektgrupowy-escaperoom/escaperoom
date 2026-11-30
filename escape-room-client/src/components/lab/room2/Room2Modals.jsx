import { TEKSTY } from './data'

function Overlay({ children, wariant = '' }) {
    return (
        <div className={`lab2-overlay lab2-overlay--${wariant}`}>
            <div className="lab2-modal">
                {children}
            </div>
        </div>
    )
}

function IntroModal({ room }) {
    return (
        <Overlay wariant="intro">
            <div className="lab2-intro">
                <p className="lab2-kicker">SEKTOR A-17 · LABORATORIUM</p>

                <div className="lab2-modal-symbol" aria-hidden="true">
                    ⚗
                </div>

                <h1>Komora reakcyjna</h1>

                <p className="lab2-subtitle">
                    Pomieszczenie 2 · Protokół A-17
                </p>

                <div className="lab2-modal-divider" />

                <p className="lab2-story">
                    {TEKSTY.intro}
                </p>

                <div className="lab2-warning">
                    <span aria-hidden="true">⚠</span>
                    <p>
                        W pomieszczeniu może znajdować się niebezpieczna
                        substancja. Nie uruchamiaj urządzeń bez sprawdzenia
                        procedury bezpieczeństwa.
                    </p>
                </div>

                <button
                    type="button"
                    className="lab2-btn lab2-btn--big"
                    onClick={() => room.rozpocznijGre?.()}
                >
                    Rozpocznij badanie
                    <span aria-hidden="true"> →</span>
                </button>
            </div>
        </Overlay>
    )
}

function TransitionModal({ room }) {
    return (
        <Overlay wariant="transition">
            <div className="lab2-transition">
                <div className="lab2-portal" aria-hidden="true">
                    <span>✓</span>
                </div>

                <p className="lab2-kicker">PROTOKÓŁ ZAKOŃCZONY</p>

                <h2>Laboratorium zabezpieczone</h2>

                <p className="lab2-story">
                    Udało Ci się przygotować preparat, uruchomić reaktor
                    i odblokować śluzę bezpieczeństwa.
                </p>

                <div className="lab2-completion-status">
                    <span className="lab2-completion-icon">✓</span>
                    <div>
                        <strong>Pomieszczenie 2 ukończone</strong>
                        <span>Wszystkie cele zostały zrealizowane.</span>
                    </div>
                </div>

                <button
                    type="button"
                    className="lab2-btn lab2-btn--big"
                    onClick={() => room.zakonczPrzejscie?.()}
                >
                    Przejdź dalej
                    <span aria-hidden="true"> →</span>
                </button>
            </div>
        </Overlay>
    )
}

export function Room2Modals({ room }) {
    if (room.faza === 'intro') {
        return <IntroModal room={room} />
    }

    if (room.faza === 'przejscie') {
        return <TransitionModal room={room} />
    }

    return null
}