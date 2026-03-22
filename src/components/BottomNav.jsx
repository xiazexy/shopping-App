// 5-tab bottom nav matching real M&S app: M&S · Shop · Sparks · Wish List · Bag

function MSIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#1A1A1A' : '#999'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  )
}

function ShopIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#1A1A1A' : '#999'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"/>
      <line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/>
      <line x1="3" y1="12" x2="3.01" y2="12"/>
      <line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  )
}

function SparksIcon({ active }) {
  // Star shape
  return (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill={active ? '#1A1A1A' : 'none'}
      stroke={active ? '#1A1A1A' : '#999'} strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )
}

function WishlistIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#1A1A1A' : '#999'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  )
}

function BagIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#1A1A1A' : '#999'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  )
}

const TABS = [
  { id: 'home',     label: 'M&S',       Icon: MSIcon },
  { id: 'shop',     label: 'Shop',      Icon: ShopIcon },
  { id: 'sparks',   label: 'Sparks',    Icon: SparksIcon, badge: '1' },
  { id: 'wishlist', label: 'Wish List', Icon: WishlistIcon },
  { id: 'bag',      label: 'Bag',       Icon: BagIcon },
]

export default function BottomNav({ tab, onTabChange, bagCount = 0 }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(({ id, label, Icon, badge }) => (
        <button
          key={id}
          className={`nav-tab${tab === id ? ' active' : ''}`}
          onClick={() => onTabChange(id)}
        >
          <div className="nav-icon-wrap">
            <Icon active={tab === id} />
            {badge && id === 'sparks' && (
              <span className="nav-badge">{badge}</span>
            )}
            {id === 'bag' && bagCount > 0 && (
              <span className="nav-badge">{bagCount}</span>
            )}
          </div>
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
