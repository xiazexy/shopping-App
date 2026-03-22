import { PANTRY_ITEMS } from '../data/pantry'
import stirfryImg from '../../image/Spinach & Chicken Stir-fry.jpg'
import parfaitImg from '../../image/Strawberry Yogurt Parfait.jpg'
import soupImg from '../../image/Chicken & Spinach Soup.jpg'

const RECIPE_IMAGES = {
  'Spinach & Chicken Stir-fry': stirfryImg,
  'Strawberry Yogurt Parfait': parfaitImg,
  'Chicken & Spinach Soup': soupImg,
}

export default function RecipeCard({ recipe, onClick }) {
  const urgentOwned = recipe.ownedIngredients.filter(ing => {
    const item = PANTRY_ITEMS.find(p => p.id === ing.pantryItemId)
    return item && item.daysLeft <= 1
  })

  const pantryCount = recipe.ownedIngredients.length

  return (
    <div className="recipe-card" onClick={onClick} role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}>

      {/* ── Image / Hero ── */}
      <div className="rc-image" style={RECIPE_IMAGES[recipe.name] ? { backgroundImage: `url(${RECIPE_IMAGES[recipe.name]})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: recipe.gradient }}>
        {!RECIPE_IMAGES[recipe.name] && <span style={{ fontSize: 72 }}>{recipe.emoji}</span>}

        {/* Badges — bottom-left of image */}
        <div className="rc-badges">
          {urgentOwned.length > 0 && (
            <span className="rc-badge urgent">USE FIRST</span>
          )}
          <span className="rc-badge tag">{recipe.prepTag}</span>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="rc-body">
        {/* Name */}
        <div className="rc-name">{recipe.name}</div>

        {/* Subtitle */}
        <div className="rc-subtitle">{recipe.subtitle}</div>

        {/* Metadata row: time · calories · servings */}
        <div className="rc-meta">
          <span className="rc-meta-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {recipe.cookTime}
          </span>
          <span className="rc-meta-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
            </svg>
            {recipe.calories} Cal
          </span>
          <span className="rc-meta-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            {recipe.servings} servings
          </span>
        </div>

        {/* Prep tag pill */}
        <div className="rc-tags">
          <span className="rc-tag">{recipe.prepTag}</span>
        </div>
      </div>

      {/* ── Status line ── */}
      <div className="rc-status">
        <div className="rc-status-tick">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
            stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <span>
          Uses <strong>{pantryCount}</strong> pantry item{pantryCount !== 1 ? 's' : ''} you already have
          {urgentOwned.length > 0 && (
            <span style={{ color: '#B91C1C', marginLeft: 4 }}>
              · {urgentOwned.length} expiring today
            </span>
          )}
        </span>
      </div>
    </div>
  )
}
