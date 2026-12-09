
import { useState } from 'react'

import InventoryHUD from './common/game-ui/InventoryHUD'
import HintPanel from './common/game-ui/HintPanel'
import MechanicalLock from './puzzles/MechanicalLock'
import TerminalPuzzle from './puzzles/TerminalPuzzle'
import WirePuzzle from './puzzles/WirePuzzle'
import Room2 from './Room2'

import './room1.css'

const USB_ITEM = {
    id: 'usb',
    name: 'Pendrive serwisowy',
    image: '/images/ai_takeover/pendrive.jpg',
    description: 'Serwisowy nośnik danych ARGUS Technologies.'
}

const SERVICE_CARD = {
    id: 'service-card',
    name: 'Karta serwisanta',
    image: '/images/ai_takeover/kartka.png',
    description: 'Pognieciona instrukcja połączeń przewodów.'
}

const HINTS = [
    'Kłódka: Sprawdź datę na odwrocie zdjęcia rodzinnego.',
    'Terminal: Porównaj daty w logach i znajdź ostatnią wykonaną kopię zapasową.',
    'Przewody: Poszukaj karty serwisanta. Zawiera schemat połączeń przewodów.'
]

export default function Room1() {
    const [started, setStarted] = useState(false)
    const [stage, setStage] = useState(0)
    const [items, setItems] = useState([])
    const [activePuzzle, setActivePuzzle] = useState(null)
    const [activeItem, setActiveItem] = useState(null)
    const [message, setMessage] = useState(null)
    const [cardFound, setCardFound] = useState(false)
    const [room2Active, setRoom2Active] = useState(false)

    const darkScene = stage >= 2

    function hasItem(itemId) {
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

    function showMessage(title, text) {
        setMessage({ title, text })
    }

    function inspectPhoto() {
        if (!started) return

        showMessage(
            'ZDJĘCIE RODZINNE',
            'Na odwrocie zdjęcia znajduje się odręczny napis: 13.05.46. Wygląda na datę urodzin córki prezesa.'
        )
    }

    function searchBin() {
        if (cardFound) {
            showMessage('Kosz na śmieci', 'W koszu nie ma już niczego przydatnego.')
            return
        }

        addItem(SERVICE_CARD)
        setCardFound(true)

        showMessage(
            'Znaleziono kartę serwisanta',
            'W koszu leży pognieciona karta z instrukcją połączeń awaryjnego panelu. Dokument trafił do ekwipunku.'
        )
    }

    function openLocker() {
        if (stage >= 1) {
            showMessage('Szafka techniczna', 'Szafka jest już otwarta. Pendrive serwisowy został zabrany.')
            return
        }

        setActivePuzzle('lock')
    }

    function handleLockSuccess() {
        setActivePuzzle(null)
        setStage(1)

        addItem(USB_ITEM)

        showMessage(
            'SZAFKA OTWARTA',
            'Mechanizm zwolnił blokadę. W środku znajduje się pendrive serwisowy. Może umożliwić dostęp do terminala.'
        )
    }

    function openTerminal() {
        if (!hasItem('usb')) {
            showMessage('Terminal ARGUS', 'Terminal wymaga serwisowego pendrive’a.')
            return
        }

        if (stage >= 2) {
            showMessage('Terminal ARGUS', 'Tryb odzyskiwania dostępu jest już aktywny.')
            return
        }

        setActivePuzzle('terminal')
    }

    function handleTerminalSuccess() {
        setStage(2)
        setActivePuzzle(null)

        showMessage(
            'Dostęp serwisowy',
            'Odzyskiwanie dostępu zakończyło się powodzeniem. Panel elektryczny został odblokowany. Oświetlenie w pomieszczeniu zmieniło się — ARGUS wykrył ingerencję.'
        )
    }

    function openElectricalPanel() {
        if (stage < 2) {
            showMessage(
                'Panel elektryczny',
                'Panel jest zabezpieczony. Najpierw uruchom tryb odzyskiwania na terminalu.'
            )
            return
        }

        if (stage >= 3) {
            showMessage('Panel elektryczny', 'Przewody zostały już prawidłowo połączone.')
            return
        }

        if (!hasItem('service-card')) {
            showMessage('Panel elektryczny', 'Brakuje instrukcji serwisanta.')
            return
        }

        setActivePuzzle('wires')
    }

    function handleWireSuccess() {
        setStage(3)
        setActivePuzzle(null)

        showMessage(
            'Zasilanie przywrócone',
            'Wszystkie przewody zostały podłączone prawidłowo. Awaryjny rygiel drzwi został zwolniony.'
        )
    }

    function openExit() {
        if (stage < 3) {
            showMessage(
                'Wyjście zablokowane',
                'Drzwi nadal są zablokowane. Najpierw przywróć działanie awaryjnego panelu elektrycznego.'
            )
            return
        }

        setStage(4)

        showMessage(
            'Drzwi odblokowane',
            'Zamek drzwi zwolnił blokadę. Możesz przejść do kolejnej części budynku.'
        )
    }

    function handleInventoryItem(item) {
        if (item.id === 'service-card') {
            setActiveItem(item)
            return
        }

        showMessage(item.name, item.description)
    }

    // Po wyjściu z pierwszego pokoju przechodzimy do holu ARGUS.
    if (room2Active) {
        return <Room2 />
    }

    return (
        <main className={`ai-room1 ${darkScene ? 'ai-room1--dark' : ''}`}>
            <section className="ai-room1-scene">
                <img
                    className="ai-room1-background"
                    src={
                        darkScene
                            ? '/images/ai_takeover/room1v2.png'
                            : '/images/ai_takeover/room1.png'
                    }
                    alt="Biuro i serwerownia ARGUS Technologies"
                />

                {started && (
                    <div className="ai-room1-hotspots">
                        <button
                            type="button"
                            className="ai-hotspot ai-hotspot-photo"
                            onClick={inspectPhoto}
                            aria-label="Obejrzyj zdjęcie rodzinne"
                            title="Zdjęcie rodzinne"
                        />

                        <button
                            type="button"
                            className="ai-hotspot ai-hotspot-bin"
                            onClick={searchBin}
                            aria-label="Przeszukaj kosz"
                            title="Kosz na śmieci"
                        />

                        <button
                            type="button"
                            className="ai-hotspot ai-hotspot-locker"
                            onClick={openLocker}
                            aria-label="Sprawdź szafkę techniczną"
                            title="Szafka techniczna"
                        />

                        <button
                            type="button"
                            className="ai-hotspot ai-hotspot-terminal"
                            onClick={openTerminal}
                            aria-label="Użyj terminala"
                            title="Terminal ARGUS"
                        />

                        <button
                            type="button"
                            className="ai-hotspot ai-hotspot-panel"
                            onClick={openElectricalPanel}
                            aria-label="Otwórz panel elektryczny"
                            title="Panel elektryczny"
                        />

                        <button
                            type="button"
                            className="ai-hotspot ai-hotspot-exit"
                            onClick={openExit}
                            aria-label="Sprawdź wyjście"
                            title="Wyjście"
                        />
                    </div>
                )}

                {!started && (
                    <div className="ai-room1-start">
                        <div className="ai-room1-start-content">
                            <p>ARGUS TECHNOLOGIES</p>
                            <h1>OSTATNIA ZMIANA</h1>
                            <span>System bezpieczeństwa wykrył nieprawidłowości.</span>

                            <button type="button" onClick={() => setStarted(true)}>
                                ROZPOCZNIJ
                            </button>
                        </div>
                    </div>
                )}

                {message && (
                    <div
                        className="ai-room1-message-overlay"
                        onClick={() => setMessage(null)}
                    >
                        <div
                            className="ai-room1-message"
                            role="dialog"
                            aria-modal="true"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <p className="ai-puzzle-label">ARGUS TECHNOLOGIES</p>
                            <h2>{message.title}</h2>
                            <p>{message.text}</p>

                            <button
                                type="button"
                                onClick={() => {
                                    if (message.title === 'Drzwi odblokowane') {
                                        setMessage(null)
                                        setRoom2Active(true)
                                        return
                                    }

                                    setMessage(null)
                                }}
                            >
                                {message.title === 'Drzwi odblokowane' ? 'PRZEJDŹ DO HOLU' : 'ZAMKNIJ'}
                            </button>
                        </div>
                    </div>
                )}

                {activePuzzle === 'lock' && (
                    <MechanicalLock
                        onSuccess={handleLockSuccess}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {activePuzzle === 'terminal' && (
                    <TerminalPuzzle
                        onSuccess={handleTerminalSuccess}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {activePuzzle === 'wires' && (
                    <WirePuzzle
                        onSuccess={handleWireSuccess}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {activeItem && (
                    <div
                        className="ai-puzzle-overlay ai-card-overlay"
                        onClick={() => setActiveItem(null)}
                    >
                        <div
                            className="ai-puzzle-window ai-card-preview"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="ai-close-button"
                                onClick={() => setActiveItem(null)}
                                aria-label="Zamknij kartę"
                            >
                                ×
                            </button>

                            <p className="ai-puzzle-label">DOKUMENT SERWISOWY</p>
                            <h2>{activeItem.name}</h2>

                            <p>
                                Schemat przedstawia prawidłowe połączenia przewodów
                                w awaryjnym panelu elektrycznym.
                            </p>

                            <img
                                src="/images/ai_takeover/kartka.png"
                                alt="Karta serwisanta ze schematem połączeń"
                            />
                        </div>
                    </div>
                )}
            </section>

            <aside className="ai-room1-sidebar">
                <InventoryHUD
                    items={items}
                    onItemClick={handleInventoryItem}
                />

                <HintPanel hints={HINTS} />

                {stage === 4 && (
                    <p className="ai-room1-complete">POKÓJ UKOŃCZONY</p>
                )}
            </aside>
        </main>
    )
}
