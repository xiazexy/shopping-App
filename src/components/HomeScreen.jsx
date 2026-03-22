export default function HomeScreen() {
  return (
    <div className="home-screen">
      <div className="ms-search-bar">
        <div className="ms-search-input">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <span>Search M&S</span>
        </div>
        <div className="ms-account-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>

      <div className="home-hero">
        <div className="home-hero-label">New Season<br/>Arrivals</div>
        <button className="home-hero-btn">Shop now</button>
      </div>

      <div style={{ padding: '16px 16px 8px', fontSize: 14, fontWeight: 600, color: '#555' }}>
        Shop by category
      </div>
      <div className="home-category-row">
        {[
          { label: 'Women', emoji: '👗' },
          { label: 'Men', emoji: '👔' },
          { label: 'Food', emoji: '🥗' },
          { label: 'Home', emoji: '🏠' },
        ].map(c => (
          <div key={c.label} className="home-category-card">
            <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-60%)', fontSize: 32 }}>{c.emoji}</span>
            <div className="home-category-label">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
