// Pokój 3 -> ekwipunek w stylu wspólnego InventoryHUD (te same klasy CSS),
// rozszerzony o przeciąganie przedmiotów na scenę i do okien zagadek (drag & drop)
import SafeImage from './SafeImage'
import '../common/game-ui/game-ui.css'

export const ITEM_DRAG_TYPE = 'text/plain'

export default function Room3Inventory({ items = [], onItemClick }) {
    const slots = Array.from({ length: 6 }, (_, index) => items[index] || null)

    return (
        <section className="ai-inventory">
            <h2>EKWIPUNEK</h2>
            <p className="ai3-inventory-tip">Kliknij, aby obejrzeć. Przeciągnij, aby użyć.</p>

            <div className="ai-inventory-grid">
                {slots.map((item, index) => (
                    <button
                        type="button"
                        key={item?.id || `empty-${index}`}
                        className={['ai-inventory-slot', item ? 'occupied ai3-draggable' : ''].join(' ')}
                        onClick={() => item && onItemClick?.(item)}
                        title={item?.name || 'Pusty slot'}
                        draggable={Boolean(item)}
                        onDragStart={(event) => {
                            if (!item) return
                            event.dataTransfer.setData(ITEM_DRAG_TYPE, item.id)
                            event.dataTransfer.effectAllowed = 'move'
                        }}
                    >
                        {item ? (
                            <>
                                <SafeImage
                                    className="ai-inventory-image"
                                    src={item.image}
                                    alt={item.name}
                                    fallbackLabel={item.name}
                                    draggable={false}
                                />
                                <span className="ai-inventory-name">{item.name}</span>
                            </>
                        ) : (
                            <span className="ai-inventory-empty">+</span>
                        )}
                    </button>
                ))}
            </div>
        </section>
    )
}
