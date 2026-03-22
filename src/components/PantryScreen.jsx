import { useState } from 'react'
import { PANTRY_ITEMS, getZoneItems, getUrgencyLabel } from '../data/pantry'
import babySpinachImg from '../../image/baby spinach.jpg'
import chickenImg from '../../image/chicken.jpg'
import strawberriesImg from '../../image/Strawberries.jpg'
import yogurtImg from '../../image/yogurt.jpg'
import breadImg from '../../image/bread.jpg'
import riceImg from '../../image/rice.jpg'
import oilImg from '../../image/oil.jpg'

const ITEM_IMAGES = {
  'Baby Spinach': babySpinachImg,
  'Chicken Breast Fillets': chickenImg,
  'Chicken Breast': chickenImg,
  'British Strawberries': strawberriesImg,
  'Whole Milk Yogurt': yogurtImg,
  'Sourdough Bread': breadImg,
  'Basmati Rice': riceImg,
  'Extra Virgin Olive Oil': oilImg,
}

const TABS = [
  { zone: 'red',    label: 'Use First',      badgeColor: '#EF4444' },
  { zone: 'yellow', label: 'Plan This Week', badgeColor: '#D97706' },
  { zone: 'green',  label: 'Well Stocked',   badgeColor: '#059669' },
]

function PantryItem({ item, onMarkUsed }) {
  const tab = TABS.find(t => t.zone === item.zone)
  return (
    <div className="pi-row">
      <div className="pi-img">
        {ITEM_IMAGES[item.name]
          ? <img src={ITEM_IMAGES[item.name]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          : item.emoji}
      </div>
      <div className="pi-main">
        <div className="pi-name">{item.name}</div>
        <div className="pi-variant">{item.variant}</div>
        <span className="pi-badge" style={{ color: tab.badgeColor }}>
          ⏱ {getUrgencyLabel(item.daysLeft)}
        </span>
        {item.discount && (
          <span className="pi-badge" style={{ marginLeft: 6, color: '#D97706' }}>
            Save £{item.discount.saved.toFixed(2)}
          </span>
        )}
      </div>
      <button className="mark-used-btn" onClick={() => onMarkUsed(item.id)}>
        Used ✓
      </button>
    </div>
  )
}

export default function PantryScreen({ onBack, onGetRecipes }) {
  const [items, setItems] = useState(PANTRY_ITEMS)
  const [activeZone, setActiveZone] = useState('red')

  function handleMarkUsed(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'used' } : i))
  }

  const zoneItems = {
    red:    getZoneItems(items, 'red'),
    yellow: getZoneItems(items, 'yellow'),
    green:  getZoneItems(items, 'green'),
  }
  const syncedCount = items.filter(i => i.status !== 'used').length
  const activeItems = zoneItems[activeZone]

  return (
    <>
      <div className="pantry-app-header">
        <button className="pantry-back-btn" onClick={onBack}>←</button>
        <div className="pantry-header-text">
          <div className="pantry-header-title">My Digital Pantry</div>
          <div className="pantry-header-sub">{syncedCount} items · auto-synced via Sparks</div>
        </div>
      </div>

      {/* Horizontal tab bar */}
      <div className="pantry-tabs">
        {TABS.map(tab => (
          <button
            key={tab.zone}
            className={`pantry-tab${activeZone === tab.zone ? ' active' : ''}`}
            onClick={() => setActiveZone(tab.zone)}
          >
            {tab.label} ({zoneItems[tab.zone].length})
          </button>
        ))}
      </div>

      <div className="screen-scroll">
        {activeItems.length > 0 ? (
          activeItems.map(item => (
            <PantryItem key={item.id} item={item} onMarkUsed={handleMarkUsed} />
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '48px 24px', color: '#999' }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>✓</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1A1A1A', marginBottom: 4 }}>All clear!</div>
            <div style={{ fontSize: 13 }}>No items in this category</div>
          </div>
        )}

        {activeItems.length > 0 && (
          <div className="zone-cta">
            <button className="zone-cta-btn" onClick={onGetRecipes}>
              🍳 Generate recipe with these
            </button>
          </div>
        )}

        <div style={{ height: 16 }} />
      </div>
    </>
  )
}
