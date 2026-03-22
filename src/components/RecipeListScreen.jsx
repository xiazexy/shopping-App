import { RECIPES } from '../data/recipes'
import { PANTRY_ITEMS } from '../data/pantry'
import RecipeCard from './RecipeCard'

export default function RecipeListScreen({ onBack, onSelectRecipe }) {
  const urgentNames = PANTRY_ITEMS
    .filter(i => i.zone === 'red' && i.status !== 'used')
    .map(i => i.name)

  return (
    <>
      <div className="recipe-list-header">
        <button className="pantry-back-btn" onClick={onBack}>←</button>
        <div>
          <div className="recipe-list-title">Recipe Ideas</div>
          <div className="recipe-list-sub">AI-matched to your pantry</div>
        </div>
      </div>

      {urgentNames.length > 0 && (
        <div className="recipe-context-bar">
          <span>🌿</span>
          <span>
            Prioritising <strong>{urgentNames.join(' & ')}</strong> — expiring soon
          </span>
        </div>
      )}

      <div className="recipe-list-scroll">
        {RECIPES.map(recipe => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onClick={() => onSelectRecipe(recipe)}
          />
        ))}
      </div>
    </>
  )
}
