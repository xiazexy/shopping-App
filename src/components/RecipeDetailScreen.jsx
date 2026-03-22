import { useState } from 'react'
import { PANTRY_ITEMS } from '../data/pantry'
import stirfryImg from '../../image/Spinach & Chicken Stir-fry.jpg'
import parfaitImg from '../../image/Strawberry Yogurt Parfait.jpg'
import soupImg from '../../image/Chicken & Spinach Soup.jpg'
import { ITEM_IMAGES } from '../data/itemImages'

const RECIPE_IMAGES = {
  'Spinach & Chicken Stir-fry': stirfryImg,
  'Strawberry Yogurt Parfait': parfaitImg,
  'Chicken & Spinach Soup': soupImg,
}

// ── AI Portion Module (unchanged logic, kept as sub-component) ─
function PortionModule({ recipe }) {
  const { portionData } = recipe
  if (!portionData) return null
  const grams = portionData.keyIngredients.reduce((s, i) => s + i.grams, 0)
  return (
    <div className="ai-module-card" style={{ margin: '16px 16px 0' }}>
      <div className="ai-module-row">
        <div className="ai-module-icon">🗓</div>
        <div>
          <div className="ai-module-label">Best cooked</div>
          <div className="ai-module-value">{portionData.bestWindowLabel}</div>
          <div className="ai-module-hint">
            Based on your {portionData.keyIngredients.map(i => i.name).join(' & ')}
          </div>
        </div>
      </div>
      <div className="ai-module-row">
        <div className="ai-module-icon">⚖️</div>
        <div>
          <div className="ai-module-label">Your portion</div>
          <div className="ai-module-value">
            You bought {grams}g total → perfect for {recipe.servings} servings tonight
          </div>
        </div>
      </div>
      {portionData.freezeSuggestion && (
        <div className="ai-module-row">
          <div className="ai-module-icon">💡</div>
          <div>
            <div className="ai-module-label">Smart tip</div>
            <div className="ai-module-hint">{portionData.freezeSuggestion}</div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Shared SVG icon wrapper ─
function MetaIcon({ children }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

// ── Ingredient row ─
function IngRow({ emoji, name, amount, owned, onClaim }) {
  return (
    <div className="rd-ing-row">
      <div className="rd-ing-img">
        {ITEM_IMAGES[name]
          ? <img src={ITEM_IMAGES[name]} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          : <span>{emoji}</span>}
      </div>
      <div className="rd-ing-info">
        <div className="rd-ing-name">{name}</div>
        <div className="rd-ing-amount">{amount}</div>
      </div>
      {owned && (
        <div className="rd-ing-owned-badge">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none"
            stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      )}
      {onClaim && (
        <button onClick={onClaim} style={{
          fontSize: 11, color: '#999', background: 'none',
          cursor: 'pointer', whiteSpace: 'nowrap', padding: '0 0 0 8px',
          lineHeight: 1.4, textAlign: 'right', flexShrink: 0
        }}>
          I already<br/>have this
        </button>
      )}
    </div>
  )
}

export default function RecipeDetailScreen({ recipe, onBack, onFindMissing, onCooked }) {
  const [claimed, setClaimed] = useState(new Set())

  function handleClaim(name) {
    setClaimed(prev => new Set([...prev, name]))
  }

  const urgentOwned = recipe.ownedIngredients.filter(ing => {
    const item = PANTRY_ITEMS.find(p => p.id === ing.pantryItemId)
    return item && item.daysLeft <= 1
  })

  const visibleMissing = recipe.missingIngredients.filter(i => !claimed.has(i.name))

  return (
    <div className="recipe-detail">
      <div className="recipe-detail-scroll">

        {/* ── Hero image ── */}
        <div className="rd-hero" style={RECIPE_IMAGES[recipe.name] ? { backgroundImage: `url(${RECIPE_IMAGES[recipe.name]})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: recipe.gradient }}>
          <button className="back-btn" onClick={onBack}>←</button>
          {!RECIPE_IMAGES[recipe.name] && <span style={{ fontSize: 72 }}>{recipe.emoji}</span>}
          <div className="rc-badges">
            {urgentOwned.length > 0 && (
              <span className="rc-badge urgent">USE FIRST</span>
            )}
            <span className="rc-badge tag">{recipe.prepTag}</span>
          </div>
        </div>

        {/* ── Title block ── */}
        <div className="rd-title-block">
          <div className="rd-title">{recipe.name}</div>
          <div className="rd-subtitle">{recipe.subtitle}</div>
        </div>

        {/* ── 4-column metadata grid ── */}
        <div className="rd-meta-grid">
          <div className="rd-meta-col">
            <div className="rd-meta-label">Total</div>
            <div className="rd-meta-value">
              <MetaIcon><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></MetaIcon>
              {recipe.cookTime}
            </div>
          </div>
          <div className="rd-meta-col">
            <div className="rd-meta-label">Calories</div>
            <div className="rd-meta-value">
              <MetaIcon><path d="M12 2c0 0-5 6-5 10.5a5 5 0 0 0 10 0C17 8 12 2 12 2z"/><path d="M12 12c0 0-2 1.5-1 3.5"/></MetaIcon>
              {recipe.calories} Cal
            </div>
          </div>
          <div className="rd-meta-col">
            <div className="rd-meta-label">Protein</div>
            <div className="rd-meta-value">
              <MetaIcon><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></MetaIcon>
              {recipe.protein}g
            </div>
          </div>
          <div className="rd-meta-col" style={{ borderRight: 'none' }}>
            <div className="rd-meta-label">Difficulty</div>
            <div className="rd-meta-value">
              <MetaIcon><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></MetaIcon>
              {recipe.difficulty}
            </div>
          </div>
        </div>

        {/* Prep tag */}
        <div style={{ padding: '10px 16px' }}>
          <span className="rc-tag">{recipe.prepTag}</span>
        </div>

        {/* ── Description ── */}
        <div style={{ padding: '4px 16px 0', fontSize: 14, color: '#555', lineHeight: 1.5 }}>
          {recipe.description}
        </div>

        {/* ── AI Portion Module ── */}
        <PortionModule recipe={recipe} />

        {/* ── Ingredients header ── */}
        <div className="rd-ingredients-header">
          <div className="rd-ingredients-title">Ingredients</div>
          <div className="rd-ingredients-sub">For {recipe.servings} servings</div>
        </div>

        {/* From your pantry */}
        <div className="rd-divider-label">From your pantry ✓</div>
        <div className="rd-section-card">
          {recipe.ownedIngredients.map(ing => (
            <IngRow key={ing.name} emoji={ing.emoji} name={ing.name} amount={ing.amount} owned />
          ))}
          {[...claimed].map(name => {
            const ing = recipe.missingIngredients.find(i => i.name === name)
            return (
              <IngRow key={name} emoji={ing.emoji} name={ing.name} amount={ing.amount} owned />
            )
          })}
        </div>

        {/* You'll also need */}
        {visibleMissing.length > 0 && (
          <>
            <div className="rd-divider-label">
              You'll also need ({visibleMissing.length} item{visibleMissing.length !== 1 ? 's' : ''})
            </div>
            <div className="rd-section-card">
              {visibleMissing.map(ing => (
                <IngRow key={ing.name} emoji={ing.emoji} name={ing.name}
                  amount={`${ing.amount} · ${ing.price}`}
                  owned={false}
                  onClaim={() => handleClaim(ing.name)} />
              ))}
            </div>
          </>
        )}

        {/* Find missing CTA */}
        {visibleMissing.length > 0 && (
          <button className="find-missing-btn" onClick={() => onFindMissing(recipe)}>
            🛒 Find missing ingredients →
          </button>
        )}

        {/* ── Steps (UNCHANGED) ── */}
        <div className="steps-section" style={{ marginTop: 14 }}>
          <div className="steps-card">
            <div className="steps-title">How to make it</div>
            {recipe.steps.map((step, i) => (
              <div key={i} className="step-item">
                <div className="step-num">{i + 1}</div>
                <div className="step-text">{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* I cooked it */}
        <button className="cooked-btn" onClick={onCooked}>
          🎉 I cooked it!
        </button>

      </div>
    </div>
  )
}
