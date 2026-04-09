import { useState } from 'react'
import PhoneShell from './components/PhoneShell'
import BottomNav from './components/BottomNav'
import HomeScreen from './components/HomeScreen'
import SparksScreen from './components/SparksScreen'
import PantryScreen from './components/PantryScreen'
import RecipeListScreen from './components/RecipeListScreen'
import RecipeDetailScreen from './components/RecipeDetailScreen'
import SmartCartScreen from './components/SmartCartScreen'
import RewardScreen from './components/RewardScreen'
import BagScreen from './components/BagScreen'
import NotificationDemoScreen from './components/NotificationDemoScreen'
import Toast from './components/Toast'

export default function App() {
  const [tab, setTab] = useState('sparks')
  // screen within sparks flow: 'sparks-home' | 'pantry' | 'recipe-list' | 'recipe-detail' | 'smart-cart' | 'reward'
  const [screen, setScreen] = useState('sparks-home')
  const [activeRecipe, setActiveRecipe] = useState(null)
  const [smartCartRecipe, setSmartCartRecipe] = useState(null)
  const [toast, setToast] = useState(null)
  const [bagItems, setBagItems] = useState([])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  function handleAddToBasket(ing) {
    setBagItems(prev => {
      if (prev.find(i => i.name === ing.name)) return prev
      return [...prev, { ...ing, recipe: smartCartRecipe?.name }]
    })
    showToast(`${ing.name} added to your M&S Bag`)
  }

  function handleRemoveFromBag(name) {
    setBagItems(prev => prev.filter(i => i.name !== name))
  }

  function navigate(to, payload) {
    if (to === 'pantry')       { setScreen('pantry') }
    if (to === 'recipe-list')  { setScreen('recipe-list') }
    if (to === 'recipe-detail'){ setActiveRecipe(payload); setScreen('recipe-detail') }
    if (to === 'smart-cart')   { setSmartCartRecipe(payload); setScreen('smart-cart') }
    if (to === 'reward')       { setScreen('reward') }
    if (to === 'sparks-home')  { setScreen('sparks-home') }
    if (to === 'notify')       { setScreen('notify') }
    setTab('sparks')
  }

  function handleTabChange(t) {
    setTab(t)
    if (t === 'sparks') setScreen('sparks-home')
  }

  function renderSparksFlow() {
    switch (screen) {
      case 'pantry':
        return (
          <PantryScreen
            onBack={() => navigate('sparks-home')}
            onGetRecipes={() => navigate('recipe-list')}
          />
        )
      case 'recipe-list':
        return (
          <RecipeListScreen
            onBack={() => navigate('pantry')}
            onSelectRecipe={r => navigate('recipe-detail', r)}
          />
        )
      case 'recipe-detail':
        return (
          <RecipeDetailScreen
            recipe={activeRecipe}
            onBack={() => navigate('recipe-list')}
            onFindMissing={r => navigate('smart-cart', r)}
            onCooked={() => navigate('reward')}
          />
        )
      case 'smart-cart':
        return (
          <SmartCartScreen
            recipe={smartCartRecipe}
            onBack={() => navigate('recipe-detail', smartCartRecipe)}
            onAddToBasket={handleAddToBasket}
          />
        )
      case 'reward':
        return (
          <RewardScreen
            recipe={activeRecipe}
            onDone={() => navigate('sparks-home')}
          />
        )
      case 'notify':
        return (
          <NotificationDemoScreen
            onBack={() => navigate('sparks-home')}
            onViewRecipe={() => navigate('recipe-list')}
          />
        )
      default:
        return (
          <SparksScreen onOpenPantry={() => navigate('pantry')} onOpenNotify={() => navigate('notify')} />
        )
    }
  }

  return (
    <div className="app-bg">
      <PhoneShell>
        <div className="phone-body">
          {tab === 'home'     && <HomeScreen />}
          {tab === 'shop'     && <div className="placeholder-screen"><div className="placeholder-icon">🛍</div><div className="placeholder-title">Shop</div><div className="placeholder-sub">Coming soon</div></div>}
          {tab === 'sparks'   && renderSparksFlow()}
          {tab === 'wishlist' && <div className="placeholder-screen"><div className="placeholder-icon">♡</div><div className="placeholder-title">Wish List</div><div className="placeholder-sub">Coming soon</div></div>}
          {tab === 'bag'      && <BagScreen items={bagItems} onRemove={handleRemoveFromBag} />}
          <Toast message={toast} />
        </div>
        <BottomNav tab={tab} onTabChange={handleTabChange} bagCount={bagItems.length} />
      </PhoneShell>
    </div>
  )
}
