
// TASK-04: Utworzenie interfejsu rozpoczynania gry -> stan ekranu startowego
import { useState } from 'react'

// EPIC 2 TASK 03: Utworzenie mechanizmu rozpoczynania gry -> useSearchParams do odczytu sesji
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { rooms } from '../data/rooms'
import '../styles/game.css'
import Room1 from '../components/pharaon/room1/Room1'

// US 06: renderPharaon przekazywany z App.jsx -> wyświetla pokój 2 gry faraona
function Game({ renderPharaon }) {
    const { id } = useParams()

    // EPIC 2 TASK 03: Utworzenie mechanizmu rozpoczynania gry -> identyfikator sesji utworzonej przyciskiem „Zacznij grę”
    const [searchParams] = useSearchParams()
    const sessionId = searchParams.get('session')

    // TASK-04: Utworzenie interfejsu rozpoczynania gry -> przed kliknięciem START tło jest przyciemnione
    const [started, setStarted] = useState(false)

    // TASK-05: Utworzenie widoku zagadki -> zarządzanie otwartymi oknami interfejsu
    const [activePanel, setActivePanel] = useState(null)

    // TASK-05: Utworzenie widoku zagadki -> zapamiętanie odnalezionych obiektów
    const [foundObjects, setFoundObjects] = useState([])
    // US 06: Rozwiązywanie zagadek pomieszczenie 2
    const [chamber, setChamber] = useState('entrance')

    const room = rooms.find((item) => item.id === Number(id))

    if (!room) {
        return (
            <section className="rooms-section">
                <h1>Nie znaleziono pokoju</h1>
                <Link to="/rooms" className="back-button">
                    ← Wróć do listy pokoi
                </Link>
            </section>
        )
    }

    // TASK-05: Utworzenie widoku zagadki -> otwieranie wybranego okna
    const openPanel = (panel) => {
        setActivePanel(panel)
    }

    // TASK-05: Utworzenie widoku zagadki -> zamykanie aktualnego okna
    const closePanel = () => {
        setActivePanel(null)
    }

    // EPIC 2 TASK 03: Utworzenie mechanizmu rozpoczynania gry -> rozgrywka z aktywną sesją zajmuje całe okno karty
    if (sessionId && room.gameImage) {
        return (
            <section className="game-fullscreen">
                <div className="game-main-frame">

                    {chamber === 'entrance' && (
                        <Room1
                            roomImage={room.gameImage}
                            started={started}
                            setFoundObjects={setFoundObjects}
                            onPassage={() => setChamber('intro')}
                        />
                    )}

                    {chamber !== 'entrance' &&
                        renderPharaon?.({ chamber, setChamber, setFoundObjects })}


                    {/* EPIC 2 TASK 03: Utworzenie mechanizmu rozpoczynania gry -> animowany ogień na pochodniach */}
                    {chamber === 'entrance' && (
                        <>
                            <span className="torch-fire torch-fire-left" aria-hidden="true">
                                <span className="torch-glow" />
                                <span className="torch-flame" />
                                <span className="torch-flame torch-flame-inner" />
                            </span>

                            <span className="torch-fire torch-fire-right" aria-hidden="true">
                                <span className="torch-glow" />
                                <span className="torch-flame" />
                                <span className="torch-flame torch-flame-inner" />
                            </span>
                        </>
                    )}

                    {/* TASK-05: Utworzenie widoku zagadki -> interfejs dostępny po rozpoczęciu gry */}
                    {started && (
                        <div className="game-ui">

                            {/* TASK-05: Utworzenie widoku zagadki -> przycisk otwierania zadań */}
                            <button
                                type="button"
                                className="game-ui-button game-tasks-button"
                                title="Zadania"
                                aria-label="Otwórz zadania"
                                onClick={() => openPanel('tasks')}
                            >
                                ☷
                            </button>

                            {/* TASK-05: Utworzenie widoku zagadki -> przycisk otwierania dziennika */}
                            <button
                                type="button"
                                className="game-ui-button game-journal-button"
                                title="Dziennik"
                                aria-label="Otwórz dziennik"
                                onClick={() => openPanel('journal')}
                            >
                                📜
                            </button>

                            {/* TASK-05: Utworzenie widoku zagadki -> przycisk otwierania ekwipunku */}
                            <button
                                type="button"
                                className="game-ui-button game-inventory-button"
                                title="Ekwipunek"
                                aria-label="Otwórz ekwipunek"
                                onClick={() => openPanel('inventory')}
                            >
                                🎒
                                {foundObjects.length > 0 && (
                                    <span className="inventory-count">
                                        {foundObjects.length}
                                    </span>
                                )}
                            </button>

                          

                            {/* TASK-05: Utworzenie widoku zagadki -> otwierane okna interfejsu */}
                            {activePanel && (
                                <div
                                    className="game-panel-overlay"
                                    onClick={closePanel}
                                >
                                    <div
                                        className="game-panel"
                                        onClick={(event) => event.stopPropagation()}
                                    >

                                        {/* TASK-05: Utworzenie widoku zagadki -> przycisk zamykania okna */}
                                        <button
                                            type="button"
                                            className="game-panel-close"
                                            onClick={closePanel}
                                            aria-label="Zamknij okno"
                                        >
                                            ×
                                        </button>

                                        {/* TASK-05: Utworzenie widoku zagadki -> zawartość ekwipunku */}
                                        {activePanel === 'inventory' && (
                                            <>
                                                <h2>Ekwipunek</h2>

                                                <p>
                                                    Przedmioty odnalezione w komnacie:
                                                </p>

                                                {foundObjects.length === 0 ? (
                                                    <p className="game-empty-message">
                                                        Twój ekwipunek jest pusty.
                                                    </p>
                                                ) : (
                                                    <div className="game-inventory-list">
                                                        {foundObjects.map((item) => (
                                                            <div
                                                                className="game-inventory-item"
                                                                key={item}
                                                            >
                                                                {item === 'scroll'
                                                                    ? '📜 Stary zwój'
                                                                    : item}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        )}

                                        {/* TASK-05: Utworzenie widoku zagadki -> zawartość listy zadań */}
                                        {activePanel === 'tasks' && (
                                            <>
                                                <h2>Twoje zadania</h2>

                                                <div className="game-task-item">
                                                    <span>
                                                        {foundObjects.includes('scroll')
                                                            ? '✓'
                                                            : '○'}
                                                    </span>

                                                    <div>
                                                        <strong>
                                                            Odnalezienie zwoju
                                                        </strong>

                                                        <p>
                                                            {foundObjects.includes('scroll')
                                                                ? 'Zwój został odnaleziony'
                                                                : 'Odnajdź zwój w komnacie'}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="game-task-item">
                                                    <span>🔒</span>

                                                    <div>
                                                        <strong>
                                                            Odczytanie hieroglifów
                                                        </strong>
                                                        <p>Zadanie jeszcze niedostępne</p>
                                                    </div>
                                                </div>

                                                <div className="game-task-item">
                                                    <span>🔒</span>

                                                    <div>
                                                        <strong>
                                                            Otwarcie sarkofagu
                                                        </strong>
                                                        <p>Zadanie zablokowane</p>
                                                    </div>
                                                </div>

                                                <div className="game-task-item">
                                                    <span>🔒</span>

                                                    <div>
                                                        <strong>
                                                            Zdobycie trzech kluczy
                                                        </strong>
                                                        <p>Zadanie zablokowane</p>
                                                    </div>
                                                </div>

                                                <div className="game-task-item">
                                                    <span>🔒</span>

                                                    <div>
                                                        <strong>
                                                            Otwarcie przejścia
                                                        </strong>
                                                        <p>Zadanie zablokowane</p>
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        {/* TASK-05: Utworzenie widoku zagadki -> zawartość dziennika */}
                                        {activePanel === 'journal' && (
                                            <>
                                                <h2>Dziennik odkrywcy</h2>

                                                <p>
                                                    Znajdujesz się w starożytnej
                                                    komnacie faraona.
                                                </p>

                                                <p>
                                                    Przed Tobą znajduje się
                                                    tajemniczy sarkofag.
                                                </p>

                                                <p>
                                                    Ściany komnaty pokryte są
                                                    hieroglifami.
                                                </p>

                                                <p>
                                                    Po lewej stronie znajduje się
                                                    przejście zabezpieczone kratą.
                                                </p>

                                                {foundObjects.includes('scroll') && (
                                                    <p>
                                                        Odnalazłeś stary zwój.
                                                        Jego tajemnica czeka
                                                        na rozwiązanie.
                                                    </p>
                                                )}
                                            </>
                                        )}


                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* TASK-04: Utworzenie interfejsu rozpoczynania gry -> przyciemnione tło i przycisk START na środku; kliknięcie tylko je ukrywa (logika rozgrywki do zaimplementowania) */}
                    {!started && (
                        <div className="game-start-overlay">
                            <button
                                type="button"
                                className="game-start-button"
                                onClick={() => setStarted(true)}
                            >
                                START
                            </button>
                        </div>
                    )}
                </div>
            </section>
        )
    }

    return (
        <section className="rooms-section">
            <Link to={`/rooms/${room.id}`} className="back-button">
                ← Wróć do opisu pokoju
            </Link>

            <div className="selected-room">
                <p className="eyebrow">
                    ROZGRYWKA • POKÓJ {room.number}
                </p>

                <div className="selected-symbol">{room.symbol}</div>

                <h1>{room.title}</h1>

                <p className="rooms-intro">
                    Przygotuj się na wyzwanie. Twoim zadaniem będzie
                    rozwiązanie zagadek i znalezienie drogi do wyjścia.
                </p>

                <div className="room-story">
                    <h2>Twoja przygoda zaczyna się tutaj.</h2>

                    <p className="room-story-text">
                        Wybrany pokój: {room.title}
                    </p>

                    <p className="coming-soon">
                        SYSTEM ZAGADEK — W PRZYGOTOWANIU
                    </p>
                </div>

                <Link to="/rooms" className="back-button">
                    Wybierz inny pokój
                </Link>
            </div>
        </section>
    )
}

export default Game
