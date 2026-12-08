
import './game-ui.css'

function InventoryHUD({ items = [], onItemClick }) {
    const slots = Array.from({ length: 6 }, (_, index) => items[index] || null)

    return (
        <section className="ai-inventory">
            <h2>EKWIPUNEK</h2>

            <div className="ai-inventory-grid">
                {slots.map((item, index) => (
                    <button
                        type="button"
                        key={index}
                        className={[
                            'ai-inventory-slot',
                            item ? 'occupied' : ''
                        ].join(' ')}
                        onClick={() => item && onItemClick?.(item)}
                        title={item?.name || 'Pusty slot'}
                    >
                        {item ? (
                            <>
                                {item.image ? (
                                    <img
                                        className="ai-inventory-image"
                                        src={item.image}
                                        alt={item.name}
                                    />
                                ) : (
                                    <span className="ai-inventory-icon">
                                        {item.icon || item.name}
                                    </span>
                                )}

                                <span className="ai-inventory-name">
                                    {item.name}
                                </span>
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

export default InventoryHUD
