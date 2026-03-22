export default function RewardScreen({ recipe, onDone }) {
  const pd = recipe?.portionData || { savedGrams: 440, savedMoney: 7.30, co2Saved: 1.5 }

  return (
    <div className="reward-screen">
      {/* Hero with confetti */}
      <div className="reward-hero">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="confetti-piece" style={{ top: -10 }} />
        ))}
        <div className="reward-emoji">🎉</div>
        <div className="reward-title">Well done, Sarah!</div>
        <div className="reward-sub">
          You rescued food that would have gone to waste
        </div>
      </div>

      {/* Stats cards */}
      <div className="reward-stats">
        <div className="reward-stat-card">
          <div className="reward-stat-icon">🥬</div>
          <div className="reward-stat-value">{pd.savedGrams}g</div>
          <div className="reward-stat-label">food saved</div>
        </div>
        <div className="reward-stat-card">
          <div className="reward-stat-icon">🌍</div>
          <div className="reward-stat-value">{pd.co2Saved}kg</div>
          <div className="reward-stat-label">CO₂ reduced</div>
        </div>
        <div className="reward-stat-card">
          <div className="reward-stat-icon">💰</div>
          <div className="reward-stat-value">£{pd.savedMoney.toFixed(2)}</div>
          <div className="reward-stat-label">money saved</div>
        </div>
      </div>

      {/* Sparks points */}
      <div className="reward-sparks-card">
        <div className="sparks-star-large">★</div>
        <div className="reward-sparks-text">
          <div className="reward-sparks-points">+15 Green Sparks</div>
          <div className="reward-sparks-label">earned for cooking with near-expiry food</div>
          <div className="reward-sparks-link">View your Sparks balance →</div>
        </div>
      </div>

      {/* Impact message */}
      <div style={{ margin: '14px 14px 0', background: '#fff', borderRadius: 12, padding: '14px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#999', marginBottom: 6 }}>
          Your impact this month
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 24 }}>🌳</span>
          <div style={{ fontSize: 13, color: '#555', lineHeight: 1.4 }}>
            Your actions have contributed to planting <strong>1 tree</strong> with the Woodland Trust. <span style={{ color: '#006B54', fontWeight: 600 }}>2,848 trees planted this month.</span>
          </div>
        </div>
      </div>

      {/* Back button */}
      <button className="reward-back-btn" onClick={onDone}>
        Back to Sparks
      </button>
    </div>
  )
}
