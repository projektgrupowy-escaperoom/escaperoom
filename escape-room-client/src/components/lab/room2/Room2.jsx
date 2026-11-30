import './room2.css'

import { useRoom2 } from './useRoom2'
import { useDragAndDrop } from '../room1/useDragAndDrop'

import { Room2Scene } from './Room2Scene'
import Room2Hud from './Room2Hud'
import { Room2Modals } from './Room2Modals'

import { ItemIcon } from '../room1/ImageWithFallback'
import { PRZEDMIOTY } from './data'

function Room2({ onEnterNextRoom }) {
    const room = useRoom2({ onEnterNextRoom })

    const dnd = useDragAndDrop({
        onDrop: (przedmiot, cel) => {
            room.uzyj(przedmiot, cel)
        },
        onTap: (przedmiot) => {
            room.dotknijPrzedmiotu(przedmiot)
        },
    })

    return (
        <main className={`lab2 ${dnd.trwa ? 'is-dragging' : ''}`}>
            <div className="lab2-frame">
                <Room2Hud
                    room={room}
                    dnd={dnd}
                />

                <Room2Scene
                    room={room}
                    dnd={dnd}
                />

                {dnd.przeciagany && PRZEDMIOTY[dnd.przeciagany.id] && (
                    <div
                        className="lab2-drag-preview"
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

                <Room2Modals
                    room={room}
                />
            </div>
        </main>
    )
}

export default Room2