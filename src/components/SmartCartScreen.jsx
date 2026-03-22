import { useState } from 'react'

export default function SmartCartScreen({ recipe, onBack, onAddToBasket }) {
  const [added, setAdded] = useState(new Set())
  const [alreadyHave, setAlreadyHave] = useState(new Set())

  function handleAdd(ing) {
    setAdded(prev => new Set([...prev, ing.name]))
    onAddToBasket(ing)
  }

  function handleAlreadyHave(name) {
    setAlreadyHave(prev => new Set([...prev, name]))
  }

  function handleAddAll() {
    const remaining = recipe.missingIngredients.filter(i => !added.has(i.name) && !alreadyHave.has(i.name))
    if (!remaining.length) return
    remaining.forEach(i => {
      setAdded(prev => new Set([...prev, i.name]))
      onAddToBasket(i)
    })
  }

  const remainingCount = recipe.missingIngredients.filter(i => !added.has(i.name) && !alreadyHave.has(i.name)).length
  const totalMissing   = recipe.missingIngredients
    .filter(i => !alreadyHave.has(i.name))
    .reduce((s, i) => {
      const n = parseFloat(i.price.replace('£', ''))
      return s + (isNaN(n) ? 0 : n)
    }, 0)

  const checkmark = (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
      stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )

  return (
    <>
      <div className="smart-cart-header">
        <button className="pantry-back-btn" onClick={onBack}>←</button>
        <div>
          <div className="smart-cart-title">Smart Shopping List</div>
          <div className="smart-cart-sub">For {recipe.name}</div>
        </div>
      </div>

      <div className="smart-cart-scroll">
        {/* Summary bar */}
        <div style={{ background: '#E8F2EE', borderRadius: 12, margin: '0 0 12px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 20 }}>🌿</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1E5C3A' }}>
              Your fridge has {recipe.ownedIngredients.length + alreadyHave.size} of {recipe.ownedIngredients.length + recipe.missingIngredients.length} ingredients
            </div>
            <div style={{ fontSize: 12, color: '#555', marginTop: 2 }}>
              {remainingCount > 0
                ? `Just ${remainingCount} item${remainingCount !== 1 ? 's' : ''} to pick up · est. £${totalMissing.toFixed(2)}`
                : 'All ingredients accounted for!'}
            </div>
          </div>
        </div>

        {/* Already in pantry */}
        <div className="sc-section-card">
          <div className="sc-section-title">Already in your pantry ✓</div>
          {recipe.ownedIngredients.map(ing => (
            <div key={ing.name} className="sc-owned-row">
              <div className="sc-owned-check">{checkmark}</div>
              <div>
                <div className="sc-owned-name">{ing.name}</div>
                <div className="sc-owned-amount">{ing.amount}</div>
              </div>
            </div>
          ))}
          {[...alreadyHave].map(name => {
            const ing = recipe.missingIngredients.find(i => i.name === name)
            return (
              <div key={name} className="sc-owned-row">
                <div className="sc-owned-check" style={{ background: '#999' }}>{checkmark}</div>
                <div>
                  <div className="sc-owned-name">{ing.name}</div>
                  <div className="sc-owned-amount" style={{ color: '#999' }}>You already have this</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Missing ingredients */}
        {remainingCount > 0 || recipe.missingIngredients.some(i => added.has(i.name)) ? (
          <div className="sc-section-card" style={{ marginTop: 12 }}>
            <div className="sc-section-title">You'll need to pick up</div>
            {recipe.missingIngredients.filter(i => !alreadyHave.has(i.name)).map(ing => {
              const isAdded = added.has(ing.name)
              return (
                <div key={ing.name} className="sc-missing-row">
                  <div className="sc-missing-left">
                    <div className="sc-missing-icon"
                      style={isAdded ? { background: '#DCFCE7', borderColor: '#166534', border: '2px solid #166534' } : {}}>
                      {isAdded && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
                          stroke="#166634" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                          style={{ display: 'block', margin: '3px' }}>
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="sc-missing-name"
                        style={isAdded ? { textDecoration: 'line-through', color: '#999' } : {}}>
                        {ing.name}
                      </div>
                      <div className="sc-missing-price">{ing.amount} · {ing.price}</div>
                    </div>
                  </div>
                  {!isAdded ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                      <button className="add-btn" onClick={() => handleAdd(ing)}>+ Add</button>
                      <button
                        onClick={() => handleAlreadyHave(ing.name)}
                        style={{ fontSize: 11, color: '#999', background: 'none', padding: '2px 0', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                        I already have
                      </button>
                    </div>
                  ) : (
                    <span className="add-btn added">Added ✓</span>
                  )}
                </div>
              )
            })}
          </div>
        ) : null}

        {/* Bulk add */}
        {remainingCount > 0 && (
          <div className="sc-bulk-wrap" style={{ marginTop: 14 }}>
            <button className="sc-bulk-btn" onClick={handleAddAll}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Add all {remainingCount} to M&S Bag
            </button>
          </div>
        )}

        {remainingCount === 0 && (
          <div style={{ marginTop: 14, background: '#E8F2EE', borderRadius: 12, padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>🎉</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1E5C3A' }}>All set!</div>
            <div style={{ fontSize: 12, color: '#555', marginTop: 3 }}>All missing items accounted for</div>
          </div>
        )}
      </div>
    </>
  )
}
