import './room4.css'

import { useRoom4 } from './useRoom4'
import { useDragAndDrop } from '../room1/useDragAndDrop'

import { Room4Scene } from './Room4Scene'
import Room4Hud from './Room4Hud'
import { Room4Modals } from './Room4Modals'

import { ItemIcon } from '../room1/ImageWithFallback'
import { PRZEDMIOTY } from './data'

function Room4() {
    const room = useRoom4()

    const dnd = useDragAndDrop({
        onDrop: (przedmiot, cel) => {
            room.uzyj(przedmiot, cel)
        },
        onTap: (przedmiot) => {
            room.dotknijPrzedmiotu(przedmiot)
        },
    })

    return (
        <main className={`lab4 ${dnd.trwa ? 'is-dragging' : ''}`}>
            <div className="lab4-frame">
                <Room4Hud
                    room={room}
                    dnd={dnd}
                />

                <Room4Scene
                    room={room}
                    dnd={dnd}
                />

                {dnd.przeciagany &&
                    PRZEDMIOTY[dnd.przeciagany.id] && (
                        <div
                            className="lab4-drag-preview"
                            style={{
                                left: `${dnd.przeciagany.x}px`,
                                top: `${dnd.przeciagany.y}px`,
                            }}
                        >
                            <ItemIcon
                                przedmiot={PRZEDMIOTY[dnd.przeciagany.id]}
                            />

                            <span>
                                {PRZEDMIOTY[dnd.przeciagany.id].nazwa}
                            </span>
                        </div>
                    )}

                <Room4Modals room={room} />
            </div>
        </main>
    )
}

export default Room4