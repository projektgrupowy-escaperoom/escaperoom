// US 06: Rozwiązywanie zagadek pomieszczenie 2 -> komnata Anubisa w całości (wstęp, scena i własne okna)
// Zwraca fragment, bo style w room2.css opierają się na selektorze rodzeństwa (.game-anubis-room ~ ...)
import { useState } from 'react'
import { useRoom2 } from './useRoom2'
import { Room2Intro, Room2Scene } from './Room2Scene'
import { Room2Panels } from './Room2Panels'
import { HintBubble } from './HintSpot'

export default function Room2({ chamber, setChamber, setFoundObjects,onNextRoom }) {
    const [activePanel, setActivePanel] = useState(null)
    // Treść otwartej podpowiedzi (null = dymek ukryty)
    const [podpowiedz, setPodpowiedz] = useState(null)

    const openPanel = (panel) => {
        setPodpowiedz(null)
        setActivePanel(panel)
    }
    const room2 = useRoom2({ openPanel, setFoundObjects })

    const closePanel = () => {
        setPodpowiedz(null)
        setActivePanel(null)
        // Po położeniu serca i pióra na wadze zamknięcie komunikatu pokazuje ostatni obraz komnaty
        room2.poZamknieciuPanelu()
    }

    return (
        <>
            {chamber === 'anubis' && <Room2Scene room2={room2} onNextRoom={onNextRoom} onHint={setPodpowiedz} />}

            {chamber === 'intro' && <Room2Intro onDalej={() => setChamber('anubis')} />}

            {activePanel && (
                <div className="game-panel-overlay" onClick={closePanel}>
                    <div className="game-panel" onClick={(event) => event.stopPropagation()}>
                        <button type="button" className="game-panel-close" onClick={closePanel} aria-label="Zamknij okno">
                            ×
                        </button>

                        <Room2Panels activePanel={activePanel} closePanel={closePanel} room2={room2} onHint={setPodpowiedz} />
                    </div>
                </div>
            )}

            {chamber === 'anubis' && <HintBubble tekst={podpowiedz} onClose={() => setPodpowiedz(null)} />}
        </>
    )
}
