
import { useEffect, useRef, useState } from 'react'

const PROG_PRZECIAGANIA = 6
const MIME = 'text/plain'

export const WSPIERA_POINTER =
    typeof window !== 'undefined' && 'PointerEvent' in window

function celPodWskaznikiem(x, y) {
    const element = document.elementFromPoint(x, y)

    return (
        element
            ?.closest('[data-drop-target]')
            ?.getAttribute('data-drop-target') ?? null
    )
}

export function useDragAndDrop({ onDrop, onTap } = {}) {
    const [drag, setDrag] = useState(null)
    const [nadCelem, setNadCelem] = useState(null)

    const sesja = useRef(null)
    const callbacki = useRef({ onDrop, onTap })
    const pominKlikniecie = useRef(false)

    callbacki.current = { onDrop, onTap }

    useEffect(() => {
        const ruch = (event) => {
            const s = sesja.current

            if (!s || event.pointerId !== s.pointerId) return

            const odleglosc = Math.hypot(
                event.clientX - s.sx,
                event.clientY - s.sy
            )

            if (!s.ruch && odleglosc >= PROG_PRZECIAGANIA) {
                s.ruch = true
            }

            if (s.ruch) {
                const cel = celPodWskaznikiem(
                    event.clientX,
                    event.clientY
                )

                setDrag({
                    id: s.id,
                    x: event.clientX,
                    y: event.clientY,
                    ruch: true,
                })

                setNadCelem(cel)
            }
        }

        const koniec = (event, anulowano = false) => {
            const s = sesja.current

            if (!s || event.pointerId !== s.pointerId) return

            sesja.current = null
            setDrag(null)
            setNadCelem(null)

            if (anulowano) return

            pominKlikniecie.current = true

            window.setTimeout(() => {
                pominKlikniecie.current = false
            }, 0)

            if (!s.ruch) {
                callbacki.current.onTap?.(s.id)
                return
            }

            const cel = celPodWskaznikiem(
                event.clientX,
                event.clientY
            )

            if (cel) {
                callbacki.current.onDrop?.(s.id, cel)
            }
        }

        const puszczenie = (event) => koniec(event)
        const anulowanie = (event) => koniec(event, true)

        const zablokujKlikniecie = (event) => {
            if (!pominKlikniecie.current) return

            pominKlikniecie.current = false

            event.preventDefault()
            event.stopPropagation()
            event.stopImmediatePropagation()
        }

        window.addEventListener('pointermove', ruch)
        window.addEventListener('pointerup', puszczenie)
        window.addEventListener('pointercancel', anulowanie)
        window.addEventListener('click', zablokujKlikniecie, true)

        return () => {
            window.removeEventListener('pointermove', ruch)
            window.removeEventListener('pointerup', puszczenie)
            window.removeEventListener('pointercancel', anulowanie)
            window.removeEventListener('click', zablokujKlikniecie, true)
        }
    }, [])

    const propsPrzedmiotu = (id) => ({
        draggable: !WSPIERA_POINTER,

        onPointerDown: (event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) {
                return
            }

            if (!event.isPrimary) return

            event.preventDefault()

            pominKlikniecie.current = false

            sesja.current = {
                id,
                pointerId: event.pointerId,
                sx: event.clientX,
                sy: event.clientY,
                ruch: false,
            }

            setDrag({
                id,
                x: event.clientX,
                y: event.clientY,
                ruch: false,
            })
        },

        onDragStart: (event) => {
            event.dataTransfer.setData(MIME, id)
            event.dataTransfer.effectAllowed = 'move'
        },

        onDragEnd: () => {
            setDrag(null)
            setNadCelem(null)
        },

        onClick: (event) => {
            if (event.detail === 0) {
                callbacki.current.onTap?.(id)
            } else if (!WSPIERA_POINTER) {
                callbacki.current.onTap?.(id)
            }
        },
    })

    const propsCelu = (id) => ({
        'data-drop-target': id,

        onDragOver: (event) => {
            event.preventDefault()
            event.dataTransfer.dropEffect = 'move'
            setNadCelem(id)
        },

        onDragLeave: () => {
            setNadCelem((poprzedni) =>
                poprzedni === id ? null : poprzedni
            )
        },

        onDrop: (event) => {
            event.preventDefault()

            const przedmiot = event.dataTransfer.getData(MIME)

            setNadCelem(null)

            if (przedmiot) {
                callbacki.current.onDrop?.(przedmiot, id)
            }
        },
    })

    const przeciagany = drag?.ruch ? drag : null

    return {
        trwa: Boolean(przeciagany),
        nadCelem,

        // Dane do wyświetlenia przedmiotu pod kursorem.
        przeciagany,

        // Dodatkowe pola dla podglądu w Room2Scene.
        przeciaganyPrzedmiot: przeciagany?.id ?? null,
        pozycjaKursora: przeciagany
            ? { x: przeciagany.x, y: przeciagany.y }
            : null,

        propsPrzedmiotu,
        propsCelu,
    }
}
