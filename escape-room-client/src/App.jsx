
import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import RoomDetails from './pages/RoomDetails'
import Register from './pages/Register' // EPIC 1 US-01 TASK-02: Utworzenie formularza rejestracji -> import strony rejestracji
import Login from './pages/Login'
import Game from './pages/Game'
// US 06: Gra faraona (pokój 2)
import Pharaon from './components/pharaon'
// US-06: Rozwiązywanie zagadek pomieszczenie 1 labolatorium -> Klatka Reakcyjna
import LabRoom1 from './components/lab/room1'
import LaboratoryGame from './components/lab/LaboratoryGame'

// AI Takeover – pokoje 1–3
import Room1 from './components/ai_takeover/Room1'
import AiRoom2 from './components/ai_takeover/Room2'
import AiRoom3 from './components/ai_takeover/room3'

import './App.css'


function App() {
    const location = useLocation()
    const navigate = useNavigate()
    const isAiTakeover = location.pathname.startsWith('/game/ai-takeover')

    const [gameInfo, setGameInfo] = useState(null)
    const [error, setError] = useState('')

    // EPIC 1 US-01 TASK-07: Stan zalogowanego użytkownika
    const [user, setUser] = useState(null)
    const [checkingSession, setCheckingSession] = useState(true)

    // EPIC 1 US-01 TASK-07: Sprawdzanie sesji
    async function checkSession() {
        try {
            const response = await fetch('/api/auth/me', {
                credentials: 'include'
            })

            if (response.ok) {
                const data = await response.json()
                setUser(data)
            } else {
                setUser(null)
            }
        } catch {
            setUser(null)
        } finally {
            setCheckingSession(false)
        }
    }

    useEffect(() => {
        // EPIC 1 US-01 TASK-07: Odczyt sesji po odświeżeniu
        checkSession()

        const handleAuthChange = () => checkSession()

        window.addEventListener('auth-changed', handleAuthChange)

        return () => {
            window.removeEventListener('auth-changed', handleAuthChange)
        }
    }, [])

    // EPIC 1 US-01 TASK-07: Wylogowanie użytkownika
    async function logout() {
        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include'
            })

            if (response.ok) {
                setUser(null)
            } else {
                alert('Nie udało się wylogować.')
            }
        } catch {
            alert('Brak połączenia z serwerem.')
        }
    }

    useEffect(() => {
        fetch('/api/game/info')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Nie udało się pobrać danych gry.')
                }
                return response.json()
            })
            .then(setGameInfo)
            .catch(() => {
                setError(
                    'Nie udało się połączyć z API. Sprawdź adres backendu i czy serwer działa.'
                )
            })
    }, [])

    return (
        <main className="app">
            {!isAiTakeover && (
                <nav className="navbar">
                    <Link to="/" className="logo logo-button">
                        ESC<span>APE</span>
                    </Link>

                    <div style={{ display: 'flex', gap: 28 }}>
                        <Link to="/rooms" className="nav-label nav-link">
                            MYSTERY ROOMS
                        </Link>

                        {/* EPIC 1 US-01 TASK-07: Menu zależne od sesji */}
                        {!checkingSession && (
                            user ? (
                                <>
                                    <span className="nav-label">
                                        WITAJ, {user.username}
                                    </span>

                                    <button
                                        type="button"
                                        className="nav-label nav-link"
                                        onClick={logout}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            font: 'inherit',
                                            color: 'inherit'
                                        }}
                                    >
                                        WYLOGUJ SIĘ
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="nav-label nav-link">
                                        ZALOGUJ SIĘ
                                    </Link>

                                    {/* EPIC 1 US-01 TASK-02: Utworzenie formularza rejestracji -> link w menu */}
                                    <Link to="/register" className="nav-label nav-link">
                                        ZAŁÓŻ KONTO
                                    </Link>
                                </>
                            )
                        )}
                    </div>
                </nav>
            )}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/rooms/:id" element={<RoomDetails />} />
                { }
                <Route path="/game/1" element={<LaboratoryGame />} />

                {/* AI Takeover – osobna trasa */}
                <Route
                    path="/game/ai-takeover/room1"
                    element={<Room1 onGoToRoom2={() => navigate('/game/ai-takeover/room2')} />}
                />
                <Route
                    path="/game/ai-takeover/room2"
                    element={<AiRoom2 onGoToRoom3={() => navigate('/game/ai-takeover/room3')} />}
                />
                <Route
                    path="/game/ai-takeover/room3"
                    element={<AiRoom3 />}
                />

                <Route
                    path="/game/:id"
                    element={<Game renderPharaon={(props) => <Pharaon {...props} />} />}
                />

                {/* EPIC 1 US-01 TASK-02: Utworzenie formularza rejestracji -> adres strony */}
                <Route path="/register" element={<Register />} />

                {/* EPIC 1 US-01 TASK-05: Utworzenie formularza logowania -> adres strony */}
                <Route path="/login" element={<Login />} />

                <Route
                    path="*"
                    element={
                        <section className="rooms-section">
                            <h1>404 - Nie znaleziono strony</h1>
                            <Link to="/" className="back-button">
                                ← Wróć na stronę główną
                            </Link>
                        </section>
                    }
                />
            </Routes>

            {!isAiTakeover && (
                <section className="api-status">
                    <span className={`status-dot ${gameInfo ? 'online' : ''}`} />
                    {gameInfo
                        ? `API ONLINE - ${gameInfo.name}: ${gameInfo.status}`
                        : error || 'Łączenie z serwerem gry...'}
                </section>
            )}
        </main>
    )
}

export default App
