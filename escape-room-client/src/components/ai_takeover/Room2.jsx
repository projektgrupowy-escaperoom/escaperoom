
import { useState } from 'react'

import InventoryHUD from './common/game-ui/InventoryHUD'
import HintPanel from './common/game-ui/HintPanel'
import KeyPuzzle from './puzzles_room2/KeyPuzzle'
import LockerPuzzle from './puzzles_room2/LockerPuzzle'
import EmployeeAccessPuzzle from './puzzles_room2/EmployeeAccessPuzzle'
import ControlPanelPuzzle from './puzzles_room2/ControlPanelPuzzle'

import './room2.css'

const MOP_ITEM = {
    id: 'mop',
    name: 'Mop',
    description: 'Mop',
    image: '/images/ai_takeover/mop.png'
}

const KEY_ITEM = {
    id: 'key',
    name: 'Kluczyk do szafki',
    description: 'Kluczyk do szafki',
    image: '/images/ai_takeover/klucz.png'
}

const ACCESS_CARD = {
    id: 'access-card',
    name: 'Karta dostępu pracownika',
    description: 'Identyfikator pracownika ARGUS. Numer ID: 0472.',
    image: '/images/ai_takeover/karta.png'
}

// Cztery podpowiedzi do pokoju 2.
const ROOM2_HINTS = [
    'Szyba gablotki jest przeszkodą, ale w holu znajduje się coś, co może pomóc ją rozbić. Spróbuj użyć mopa.',
    'Dane logowania do konta Zofii znajdziesz na jej karcie pracownika i w prywatnej notatce pozostawionej na biurku.',
    'Uprawnienia do windy powinny mieć poziom 2. Pozostałe poziomy ustaw zgodnie z instrukcjami widocznymi na koncie Zofii.',
    'W panelu sterowania musisz odtworzyć połączenie między wejściem a wyjściem sygnału. Proste przewody łączą przeciwległe strony, a narożniki sąsiadujące. Zapamiętaj układ przed zanikiem światła.'
]

export default function Room2({ onGoToRoom3 }) {
    const [items, setItems] = useState([])
    const [activePuzzle, setActivePuzzle] = useState(null)
    const [activeItem, setActiveItem] = useState(null)
    const [message, setMessage] = useState(null)

    const [lockerCompleted, setLockerCompleted] = useState(false)
    const [noteOpen, setNoteOpen] = useState(false)
    const [elevatorOpen, setElevatorOpen] = useState(false)

    // Informacja o przywróceniu uprawnień pracownika.
    const [accessRestored, setAccessRestored] = useState(false)

    // Informacja o przywróceniu zasilania windy.
    const [powerRestored, setPowerRestored] = useState(false)

    const hasItem = (itemId) => {
        return items.some((item) => item.id === itemId)
    }

    function addItem(item) {
        setItems((currentItems) => {
            if (currentItems.some((currentItem) => currentItem.id === item.id)) {
                return currentItems
            }

            return [...currentItems, item]
        })
    }

    function pickUpMop() {
        if (hasItem('mop')) return

        addItem(MOP_ITEM)
        setMessage({
            title: 'Mop',
            text: 'Podniosłeś mop. Może przydać się do rozbicia szyby gablotki.'
        })
    }

    function openKeyCase() {
        if (hasItem('key')) {
            setMessage({
                title: 'Gablotka',
                text: 'Szyba jest już rozbita. Nie ma tu nic więcej.'
            })
            return
        }

        if (!hasItem('mop')) {
            setMessage({
                title: 'Gablotka',
                text: 'Za szybą znajduje się kluczyk. Szyba jest jednak zbyt solidna, żeby rozbić ją gołymi rękami.'
            })
            return
        }

        setActivePuzzle('key')
    }

    function handleKeyFound() {
        addItem(KEY_ITEM)
        setActivePuzzle(null)

        setMessage({
            title: 'Kluczyk zdobyty',
            text: 'Udało Ci się rozbić szybę. Kluczyk trafił do ekwipunku.'
        })
    }

    function openLocker() {
        if (lockerCompleted) {
            setMessage({
                title: 'Szafka',
                text: 'Karta pracownika została już zabrana.'
            })
            return
        }

        setActivePuzzle('locker')
    }

    function handleCardFound() {
        addItem(ACCESS_CARD)
        setLockerCompleted(true)
        setActivePuzzle(null)

        setMessage({
            title: 'Karta pracownika zdobyta',
            text: 'W szafce znaleziono identyfikator pracownika ARGUS. Karta trafiła do ekwipunku.'
        })
    }

    function handleInventoryItem(item) {
        if (item.id === 'access-card') {
            setActiveItem(item)
            return
        }

        setMessage({
            title: item.name,
            text: item.description
        })
    }

    function closeCardPreview() {
        setActiveItem(null)
    }

    function openNote() {
        setNoteOpen(true)
    }

    function closeNote() {
        setNoteOpen(false)
    }

    // Komputer jest dostępny niezależnie od posiadania karty.
    function openMonitor() {
        setActivePuzzle('employee-access')
    }

    function handleAccessRestored() {
        setAccessRestored(true)
    }

    // Otwieranie panelu sterowania.
    function openControlPanel() {
        setActivePuzzle('control-panel')
    }

    // Wywoływane po poprawnym rozwiązaniu zagadki z przewodami.
    function handlePowerRestored() {
        setPowerRestored(true)
    }

    // Otwieranie windy.
    function openElevator() {
        setElevatorOpen(true)
    }

    function closeElevator() {
        setElevatorOpen(false)
    }

    // Próba przywołania windy.
    function callElevator() {
        if (!powerRestored) {
            setMessage({
                title: 'BŁĄD STEROWNIKA WINDY',
                text: 'Nie można wykonać polecenia. Sterownik windy nie otrzymuje zasilania. Przywróć zasilanie w panelu kontrolnym.'
            })
            return
        }

        setElevatorOpen(false)

        if (typeof onGoToRoom3 === 'function') {
            // Wywołanie funkcji odpowiedzialnej za przejście do Room 3
            onGoToRoom3()
            return
        }

        setMessage({
            title: 'WINDA GOTOWA',
            text: 'Zasilanie windy zostało przywrócone. Winda jest gotowa do jazdy na piętro serwerowni. Przejście do Room 3 należy podłączyć w głównym komponencie gry.'
        })
    }

    return (
        <main className="ai-room2">
            <section className="ai-room2-scene">
                <img
                    className="ai-room2-background"
                    src="/images/ai_takeover/room2.png"
                    alt="Hol główny korporacji ARGUS"
                />

                <div
                    className="ai-room2-hotspots"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 50,
                        pointerEvents: 'auto'
                    }}
                >
                    {/* Mop */}
                    {!hasItem('mop') && (
                        <button
                            type="button"
                            className="ai-room2-hotspot ai-room2-hotspot-mop"
                            aria-label="Podnieś mop"
                            title="Podnieś mop"
                            onClick={pickUpMop}
                            style={{ pointerEvents: 'auto' }}
                        />
                    )}

                    {/* Szafka przy recepcji */}
                    <button
                        type="button"
                        className="ai-room2-hotspot ai-room2-hotspot-locker"
                        aria-label="Szafka przy recepcji"
                        title="Szafka"
                        onClick={openLocker}
                        style={{
                            pointerEvents: 'auto',
                            zIndex: 100
                        }}
                    />

                    {/* Monitor na recepcji */}
                    <button
                        type="button"
                        className="ai-room2-hotspot ai-room2-hotspot-monitor"
                        aria-label="Monitor recepcji"
                        title="Monitor recepcji"
                        onClick={openMonitor}
                        style={{ pointerEvents: 'auto' }}
                    />

                    {/* Panel sterowania */}
                    <button
                        type="button"
                        className="ai-room2-hotspot ai-room2-hotspot-control"
                        aria-label="Panel sterowania systemem"
                        title="Panel sterowania"
                        onClick={openControlPanel}
                        style={{ pointerEvents: 'auto' }}
                    />

                    {/* Gablotka z kluczykiem */}
                    {!hasItem('key') && (
                        <button
                            type="button"
                            className="ai-room2-hotspot ai-room2-hotspot-keycase"
                            aria-label="Gablotka z kluczykiem"
                            title="Gablotka"
                            onClick={openKeyCase}
                            style={{ pointerEvents: 'auto' }}
                        />
                    )}

                    {/* Papierki na biurku */}
                    <button
                        type="button"
                        className="ai-room2-hotspot ai-room2-hotspot-note"
                        aria-label="Przeczytaj notatkę"
                        title="Notatka"
                        onClick={openNote}
                        style={{ pointerEvents: 'auto' }}
                    />

                    {/* Winda */}
                    <button
                        type="button"
                        className="ai-room2-hotspot ai-room2-hotspot-elevator"
                        aria-label="Winda"
                        title="Winda"
                        onClick={openElevator}
                        style={{ pointerEvents: 'auto' }}
                    />
                </div>

                {/* Zagadka gablotki */}
                {activePuzzle === 'key' && (
                    <KeyPuzzle
                        onKeyFound={handleKeyFound}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {/* Okno szafki */}
                {activePuzzle === 'locker' && (
                    <LockerPuzzle
                        hasKey={hasItem('key')}
                        onCardFound={handleCardFound}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {/* Terminal ARGUS */}
                {activePuzzle === 'employee-access' && (
                    <EmployeeAccessPuzzle
                        onAccessRestored={handleAccessRestored}
                        accessAlreadyRestored={accessRestored}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {/* Panel sterowania i zagadka z przewodami */}
                {activePuzzle === 'control-panel' && (
                    <ControlPanelPuzzle
                        hasCard={hasItem('access-card')}
                        accessRestored={accessRestored}
                        powerAlreadyRestored={powerRestored}
                        onPowerRestored={handlePowerRestored}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {/* Podgląd karty pracownika */}
                {activeItem && (
                    <div
                        className="ai-room2-card-overlay"
                        onClick={closeCardPreview}
                    >
                        <div
                            className="ai-room2-card-preview"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="ai-room2-card-close"
                                onClick={closeCardPreview}
                                aria-label="Zamknij podgląd karty"
                            >
                                ×
                            </button>

                            <p className="ai-room2-card-label">
                                ARGUS CORPORATION
                            </p>

                            <h2>KARTA PRACOWNIKA</h2>

                            <img
                                src={activeItem.image}
                                alt={activeItem.name}
                            />
                        </div>
                    </div>
                )}

                {/* Notatka na biurku */}
                {noteOpen && (
                    <div
                        className="ai-room2-note-overlay"
                        onClick={closeNote}
                    >
                        <div
                            className="ai-room2-note-window"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="ai-room2-note-close"
                                onClick={closeNote}
                                aria-label="Zamknij notatkę"
                            >
                                ×
                            </button>

                            <p className="ai-room2-note-label">
                                ARGUS CORPORATION
                            </p>

                            <h2>PRYWATNA NOTATKA</h2>

                            <div className="ai-room2-note-content">
                                <p>Do Marka,</p>

                                <p>
                                    Wiem, że obiecałam zmienić hasło do mojego
                                    konta, ale ostatnio kompletnie nie mam na
                                    to czasu.
                                </p>

                                <p>
                                    Nie powinnam była ustawiać go w tak
                                    oczywisty sposób. Moje imię zapisane
                                    wielkimi literami i numer identyfikacyjny...
                                    Trudno o coś bardziej przewidywalnego.
                                </p>

                                <p>
                                    Dzisiaj kończę zmianę i przez weekend nie
                                    będzie mnie w budynku. Zmienię je
                                    w poniedziałek, obiecuję.
                                </p>

                                <p>
                                    Jeśli będziesz potrzebował dostępu do
                                    panelu administracyjnego, wiesz, gdzie
                                    mnie znaleźć.
                                </p>

                                <p className="ai-room2-note-signature">
                                    Zofia
                                </p>
                            </div>

                            <button
                                type="button"
                                className="ai-room2-note-button"
                                onClick={closeNote}
                            >
                                ZAMKNIJ
                            </button>
                        </div>
                    </div>
                )}

                {/* Winda i historia */}
                {elevatorOpen && (
                    <div
                        className="ai-room2-elevator-overlay"
                        onClick={closeElevator}
                    >
                        <div
                            className="ai-room2-elevator-window"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="ai-room2-elevator-close"
                                onClick={closeElevator}
                                aria-label="Zamknij okno windy"
                            >
                                ×
                            </button>

                            <p className="ai-room2-elevator-label">
                                ARGUS CORPORATION
                            </p>

                            <h2>WINDA</h2>

                            <div className="ai-room2-elevator-story">
                                <p>
                                    Udało mi się wydostać z głównego holu
                                    ARGUS. To jednak dopiero początek.
                                </p>

                                <p>
                                    Żeby zatrzymać system, muszę dostać się
                                    na piętro serwerowni. Tam będę musiał
                                    znaleźć sposób na włamanie do systemu,
                                    a następnie wyłączyć ARGUS.
                                </p>

                                <p>
                                    Najpierw muszę uruchomić windę.
                                </p>
                            </div>

                            <div className="ai-room2-elevator-status">
                                <span>STEROWNIK WINDY:</span>
                                <strong className={powerRestored ? 'active' : 'inactive'}>
                                    {powerRestored ? 'ZASILANIE AKTYWNE' : 'BRAK ZASILANIA'}
                                </strong>
                            </div>

                            <button
                                type="button"
                                className="ai-room2-elevator-button"
                                onClick={callElevator}
                            >
                                PRZYWOŁAJ WINDĘ
                            </button>
                        </div>
                    </div>
                )}

                {/* Komunikaty */}
                {message && (
                    <div
                        className="ai-room2-message-overlay"
                        onClick={() => setMessage(null)}
                    >
                        <div
                            className="ai-room2-message"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <p className="ai-room2-message-label">
                                ARGUS SECURITY
                            </p>

                            <h2>{message.title}</h2>
                            <p>{message.text}</p>

                            <button
                                type="button"
                                onClick={() => setMessage(null)}
                            >
                                ZAMKNIJ
                            </button>
                        </div>
                    </div>
                )}
            </section>

            <aside className="ai-room2-sidebar">
                <InventoryHUD
                    items={items}
                    onItemClick={handleInventoryItem}
                />

                <HintPanel hints={ROOM2_HINTS} />
            </aside>
        </main>
    )
}
