import { PANTRY_ITEMS } from '../data/pantry'
import lemonImg from '../../image/lemon.jpg'
import juiceImg from '../../image/juice.png'
import fruitImg from '../../image/fruit.jpg'

export default function SparksScreen({ onOpenPantry }) {
  const urgentCount = PANTRY_ITEMS.filter(i => i.zone === 'red' && i.status !== 'used').length
  const totalCount  = PANTRY_ITEMS.filter(i => i.status !== 'used').length

  return (
    <div className="screen-scroll">
      {/* SPARKS hero banner — matching real M&S app screenshot */}
      <div className="sparks-hero">
        <div className="sparks-logo-text">
          SP<span className="sparks-star">★</span>RKS
        </div>
        <button className="sparks-expand-btn">↗</button>
      </div>

      {/* Smart Pantry feature card — our feature entry point */}
      <div className="smart-pantry-card" onClick={onOpenPantry} role="button" tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && onOpenPantry()}>
        <div className="smart-pantry-card-header" style={{ backgroundImage: `url(${fruitImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="smart-pantry-card-title">Your Digital Pantry</div>
            <div className="smart-pantry-card-sub">
              Auto-synced from your last Sparks shop
            </div>
          </div>
        </div>
        <div className="smart-pantry-card-footer">
          <div className="smart-pantry-stat">
            <span>📦</span>
            <span>{totalCount} items synced</span>
          </div>
          <div className="smart-pantry-stat">
            <div className="alert-dot" />
            <span style={{ color: '#B91C1C', fontWeight: 600 }}>
              {urgentCount} expire today
            </span>
          </div>
          <div className="smart-pantry-arrow">›</div>
        </div>
      </div>

      {/* Sparks offers (matching screenshot layout) */}
      <div className="sparks-section-title">Sparks offers</div>
      <div className="sparks-section-sub">
        Add your offers to your Sparks card. Tap an offer to see full details and exclusions.
      </div>

      <div className="sparks-offer-card">
        <div className="sparks-offer-img">
          <img src={lemonImg} alt="Fresh Lemons" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px 12px 0 0' }} />
          <div className="sparks-offer-days">17 days to use</div>
        </div>
        <div className="sparks-offer-body">
          <div className="sparks-offer-tag">In store only</div>
          <div className="sparks-offer-text">
            £1 off 500g of Unwaxed Fresh Lemons
          </div>
        </div>
      </div>

      <div className="sparks-offer-card">
        <div className="sparks-offer-img">
          <img src={juiceImg} alt="Soft Drinks & Juices" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px 12px 0 0' }} />
          <div className="sparks-offer-days">9 days to use</div>
        </div>
        <div className="sparks-offer-body">
          <div className="sparks-offer-tag">In store & online</div>
          <div className="sparks-offer-text">
            3 for 2 on selected M&S Soft Drinks & Juices
          </div>
        </div>
      </div>

      {/* This month we're... section */}
      <div style={{ margin: '12px 16px', background: '#4B1675', borderRadius: 12, padding: '18px', color: '#fff' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.7, marginBottom: 6 }}>This month we're</div>
        <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.3 }}>
          Supporting the Woodland Trust 🌳
        </div>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 6, lineHeight: 1.4 }}>
          For every Smart Pantry recipe you complete, we plant a tree. 2,847 trees planted this month.
        </div>
      </div>
    </div>
  )
}
