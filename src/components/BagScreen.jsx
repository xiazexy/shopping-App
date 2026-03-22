import { ITEM_IMAGES } from '../data/itemImages'

export default function BagScreen({ items, onRemove }) {
  const total = items.reduce((s, i) => {
    const n = parseFloat(i.price.replace('£', ''))
    return s + (isNaN(n) ? 0 : n)
  }, 0)

  if (items.length === 0) {
    return (
      <div className="bag-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none"
          stroke="#CCC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <div className="bag-empty-title">Your bag is empty</div>
        <div className="bag-empty-sub">Add ingredients from a recipe to get started</div>
      </div>
    )
  }

  return (
    <div className="bag-screen">
      <div className="bag-header">
        <div className="bag-header-title">M&S Bag</div>
        <div className="bag-header-sub">{items.length} item{items.length !== 1 ? 's' : ''}</div>
      </div>

      <div className="bag-list">
        {items.map(item => (
          <div key={item.name} className="bag-item-row">
            <div className="bag-item-img">
              {ITEM_IMAGES[item.name]
                ? <img src={ITEM_IMAGES[item.name]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                : <span style={{ fontSize: 24 }}>{item.emoji}</span>}
            </div>
            <div className="bag-item-info">
              <div className="bag-item-name">{item.name}</div>
              <div className="bag-item-meta">{item.amount} · {item.price}</div>
              {item.recipe && (
                <div className="bag-item-recipe">For: {item.recipe}</div>
              )}
            </div>
            <button className="bag-remove-btn" onClick={() => onRemove(item.name)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="bag-total-bar">
        <span className="bag-total-label">Estimated total</span>
        <span className="bag-total-value">£{total.toFixed(2)}</span>
      </div>

      <div style={{ padding: '0 16px 16px' }}>
        <button className="bag-checkout-btn">
          Proceed to Checkout →
        </button>
      </div>
    </div>
  )
}
