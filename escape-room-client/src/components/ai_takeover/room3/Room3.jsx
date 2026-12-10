// Pokój 3 (AI Takeover) -> piętro techniczne tuż przed główną serwerownią ARGUS.
// Kolejność: regał (kartridż) -> dziennik -> terminal (7316 + tryby) -> szafka (5824) -> panel śluzy -> śluza.
import { useState } from 'react'
import HintPanel from '../common/game-ui/HintPanel'
import Room3Inventory, { ITEM_DRAG_TYPE } from './Room3Inventory'
import SafeImage from './SafeImage'
import DiagnosticTerminal from './puzzles_room3/DiagnosticTerminal'
import SecurityCabinet from './puzzles_room3/SecurityCabinet'
import PowerPanel from './puzzles_room3/PowerPanel'
import { HINTS, HOTSPOTS, IMAGES, ITEMS, MESSAGES } from './data'
import './room3.css'

export default function Room3({ onEnterServerRoom }) {
    const [items, setItems] = useState([])
    const [message, setMessage] = useState({ title: 'PIĘTRO TECHNICZNE', text: MESSAGES.start, button: 'ROZPOCZNIJ' })
    const [previewItem, setPreviewItem] = useState(null)
    const [activePuzzle, setActivePuzzle] = useState(null)
    const [backgroundMissing, setBackgroundMissing] = useState(false)

    // Postęp pokoju
    const [cartridgeTaken, setCartridgeTaken] = useState(false)
    const [terminalAuthorized, setTerminalAuthorized] = useState(false)
    const [cabinetOpened, setCabinetOpened] = useState(false)
    const [cardApplied, setCardApplied] = useState(false)
    const [moduleInstalled, setModuleInstalled] = useState(false)
    const [powerStable, setPowerStable] = useState(false)
    const [completed, setCompleted] = useState(false)

    const hasItem = (itemId) => items.some((item) => item.id === itemId)

    const addItems = (...newItems) =>
        setItems((current) => [...current, ...newItems.filter((item) => !current.some((c) => c.id === item.id))])

    const removeItem = (itemId) => setItems((current) => current.filter((item) => item.id !== itemId))

    const showMessage = (title, text, extra = {}) => setMessage({ title, text, ...extra })

    // ---------- Hotspoty ----------

    function searchShelf() {
        if (cartridgeTaken) return showMessage('Regał techniczny', MESSAGES.shelfEmpty)
        setCartridgeTaken(true)
        addItems(ITEMS.cartridge)
        showMessage('Regał techniczny', MESSAGES.cartridgeFound)
    }

    function readJournal() {
        showMessage('Dziennik inżyniera piętra', MESSAGES.journal)
    }

    function openTerminal() {
        if (!hasItem('cartridge')) return showMessage('Terminal diagnostyczny', MESSAGES.terminalNoCartridge)
        if (terminalAuthorized) return showMessage('Terminal diagnostyczny', MESSAGES.terminalDone)
        setActivePuzzle('terminal')
    }

    function openCabinet() {
        if (!terminalAuthorized) return showMessage('Szafka zabezpieczeń', MESSAGES.cabinetLocked)
        if (cabinetOpened) return showMessage('Szafka zabezpieczeń', MESSAGES.cabinetEmpty)
        setActivePuzzle('cabinet')
    }

    function openPanel() {
        if (powerStable) return showMessage('Panel zasilania śluzy', MESSAGES.panelDone)
        if (!terminalAuthorized || !hasItem('keycard')) {
            return showMessage('Panel zasilania śluzy', MESSAGES.panelLocked)
        }
        setActivePuzzle('panel')
    }

    function checkDoor() {
        if (!powerStable) return showMessage('Śluza do serwerowni', MESSAGES.doorLocked)
        showMessage('Śluza do serwerowni', MESSAGES.doorOpen, {
            action: {
                label: onEnterServerRoom ? 'WEJDŹ DO SERWEROWNI' : 'ZAKOŃCZ ETAP',
                onClick: finishRoom
            }
        })
    }

    const HOTSPOT_ACTIONS = {
        shelf: searchShelf,
        journal: readJournal,
        terminal: openTerminal,
        cabinet: openCabinet,
        panel: openPanel,
        door: checkDoor
    }

    // Przedmiot z ekwipunku upuszczony na scenie
    function applyItemTo(hotspotId, itemId) {
        if (!hasItem(itemId)) return
        if (hotspotId === 'terminal' && itemId === 'cartridge') return openTerminal()
        if (hotspotId === 'panel' && (itemId === 'keycard' || itemId === 'relay')) return openPanel()
        showMessage('Ekwipunek', MESSAGES.wrongItem)
    }

    // ---------- Wyniki zagadek ----------

    function handleTerminalSuccess() {
        setTerminalAuthorized(true)
        setActivePuzzle(null)
        showMessage('Autoryzacja diagnostyczna', MESSAGES.terminalSuccess)
    }

    function handleCabinetSuccess() {
        setCabinetOpened(true)
        setActivePuzzle(null)
        addItems(ITEMS.relay, ITEMS.keycard)
        showMessage('Szafka zabezpieczeń', MESSAGES.cabinetSuccess)
    }

    function handleModuleInstalled() {
        setModuleInstalled(true)
        removeItem('relay')
    }

    function handlePowerStable() {
        setPowerStable(true)
        setActivePuzzle(null)
        showMessage('Zasilanie śluzy', MESSAGES.panelSuccess)
    }

    function finishRoom() {
        setMessage(null)
        setCompleted(true)
        onEnterServerRoom?.()
    }

    return (
        <main className={`ai3-room ${backgroundMissing ? 'ai3-room--no-bg' : ''} ${powerStable ? 'ai3-room--powered' : ''}`}>
            <section className="ai3-scene">
                <SafeImage
                    className="ai3-background"
                    src={IMAGES.background}
                    alt="Piętro techniczne przed główną serwerownią ARGUS"
                    fallbackLabel="Brak grafiki bg_room3.png - piętro techniczne"
                    onError={() => setBackgroundMissing(true)}
                />

                <div className="ai3-hotspots">
                    {HOTSPOTS.map((hotspot) => (
                        <button
                            type="button"
                            key={hotspot.id}
                            className={`ai3-hotspot ${hotspot.tooltip === 'below' ? 'ai3-hotspot--tip-below' : ''}`}
                            style={hotspot.style}
                            title={hotspot.title}
                            aria-label={hotspot.title}
                            onClick={HOTSPOT_ACTIONS[hotspot.id]}
                            onDragOver={(event) => event.preventDefault()}
                            onDrop={(event) => {
                                event.preventDefault()
                                applyItemTo(hotspot.id, event.dataTransfer.getData(ITEM_DRAG_TYPE))
                            }}
                        />
                    ))}
                </div>

                {activePuzzle === 'terminal' && (
                    <DiagnosticTerminal onSuccess={handleTerminalSuccess} onClose={() => setActivePuzzle(null)} />
                )}

                {activePuzzle === 'cabinet' && (
                    <SecurityCabinet onSuccess={handleCabinetSuccess} onClose={() => setActivePuzzle(null)} />
                )}

                {activePuzzle === 'panel' && (
                    <PowerPanel
                        hasKeycard={hasItem('keycard')}
                        hasRelay={hasItem('relay')}
                        cardApplied={cardApplied}
                        moduleInstalled={moduleInstalled}
                        onApplyCard={() => setCardApplied(true)}
                        onInstallModule={handleModuleInstalled}
                        onSuccess={handlePowerStable}
                        onClose={() => setActivePuzzle(null)}
                    />
                )}

                {message && (
                    <div className="ai3-overlay ai3-message-overlay" onClick={() => setMessage(null)}>
                        <div
                            className="ai3-window ai3-message"
                            role="dialog"
                            aria-modal="true"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <p className="ai3-label">ARGUS SECURITY // PIĘTRO TECHNICZNE</p>
                            <h2>{message.title}</h2>
                            <p>{message.text}</p>

                            <div className="ai3-actions">
                                {message.action && (
                                    <button type="button" className="ai3-primary" onClick={message.action.onClick}>
                                        {message.action.label}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className={message.action ? 'ai3-secondary' : 'ai3-primary'}
                                    onClick={() => setMessage(null)}
                                >
                                    {message.button || 'ZAMKNIJ'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            <aside className="ai3-sidebar">
                <Room3Inventory items={items} onItemClick={setPreviewItem} />
                <HintPanel hints={HINTS} />
                {completed && <p className="ai3-complete">POKÓJ UKOŃCZONY</p>}
            </aside>

            {previewItem && (
                <div className="ai3-preview-overlay" onClick={() => setPreviewItem(null)}>
                    <div
                        className="ai3-window ai3-preview"
                        role="dialog"
                        aria-modal="true"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="ai3-close"
                            onClick={() => setPreviewItem(null)}
                            aria-label="Zamknij podgląd"
                        >
                            ×
                        </button>
                        <p className="ai3-label">{previewItem.label}</p>
                        <h2>{previewItem.name}</h2>
                        <SafeImage className="ai3-preview-image" src={previewItem.image} alt={previewItem.name} />
                        <p>{previewItem.description}</p>

                        {previewItem.details && (
                            <div className="ai3-preview-details">
                                <h3>{previewItem.detailsTitle}</h3>
                                <ul>
                                    {previewItem.details.map((line) => (
                                        <li key={line}>{line}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </main>
    )
}
