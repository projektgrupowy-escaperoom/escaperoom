import { TEKSTY } from './data'

function Overlay({ children, wariant = '' }) {
    return (
        <div className={`lab4-overlay ${wariant ? `lab4-overlay--${wariant}` : ''}`}>
            <div className="lab4-modal">
                {children}
            </div>
        </div>
    )
}

function IntroModal({ room }) {
    return (
        <Overlay wariant="intro">
            <div className="lab4-intro">
                <div className="lab4-modal-symbol">⌬</div>

                <div className="lab4-kicker">
                    SEKTOR 04 · TAJNE ARCHIWUM EON
                </div>

                <h1>Archiwum projektu EON</h1>

                <p className="lab4-subtitle">
                    Pomieszczenie 4 · Badania nad nieśmiertelnością
                </p>

                <div className="lab4-modal-divider" />

                <div className="lab4-story">
                    {TEKSTY.intro}
                </div>

                <div className="lab4-warning">
                    <span>⚠</span>
                    <p>
                        Uwaga: w archiwum mogą znajdować się materiały
                        objęte tajemnicą oraz informacje o eksperymentach
                        biologicznych.
                    </p>
                </div>

                <button
                    className="lab4-btn"
                    onClick={room.rozpocznijGre}
                >
                    Rozpocznij eksplorację
                </button>
            </div>
        </Overlay>
    )
}

function TransitionModal({ room }) {
    return (
        <Overlay wariant="transition">
            <div className="lab4-transition">
                <div className="lab4-kicker">
                    PROCEDURA AWARYJNA · ZAKOŃCZONA
                </div>

                <div className="lab4-modal-symbol">✓</div>

                <h1>Archiwum zabezpieczone</h1>

                <p className="lab4-subtitle">
                    Śluza wyjściowa została odblokowana.
                </p>

                <div className="lab4-modal-divider" />

                <div className="lab4-story">
                    {TEKSTY.przejscie}
                </div>

                <div className="lab4-recording">
                    <div className="lab4-recording-heading">
                        <span>●</span> OSTATNIE NAGRANIE KIEROWNIKA
                    </div>

                    <p>{TEKSTY.nagranieKierownika}</p>
                </div>

                <div className="lab4-eon-alert">
                    <div className="lab4-eon-alert-heading">
                        ⚠ OSTRZEŻENIE SYSTEMOWE
                    </div>

                    <pre>{TEKSTY.alertKoncowy}</pre>
                </div>

                <button
                    className="lab4-btn"
                    onClick={room.zakonczPrzejscie}
                >
                    Zakończ grę
                </button>
            </div>
        </Overlay>
    )
}

function EndingModal() {
    return (
        <Overlay wariant="ending">
            <div className="lab4-transition">
                <div className="lab4-kicker">
                    PROJEKT EON · SEKTOR 01
                </div>

                <div className="lab4-modal-symbol">⌬</div>

                <h1>KONIEC GRY</h1>

                <p className="lab4-subtitle">
                    Archiwum zostało opuszczone. Nie wszystko jednak
                    zostało zakończone.
                </p>

                <div className="lab4-modal-divider" />

                <div className="lab4-eon-alert lab4-eon-alert--final">
                    <div className="lab4-eon-alert-heading">
                        ⚠ OSTATNI KOMUNIKAT
                    </div>

                    <pre>{TEKSTY.alertKoncowy}</pre>
                </div>

                <p className="lab4-ending-caption">
                    Status projektu EON pozostaje nieznany.
                </p>
            </div>
        </Overlay>
    )
}

export function Room4Modals({ room }) {
    if (room.faza === 'intro') {
        return <IntroModal room={room} />
    }

    if (room.faza === 'przejscie') {
        return <TransitionModal room={room} />
    }

    if (room.faza === 'koniec') {
        return <EndingModal />
    }

    return null
}