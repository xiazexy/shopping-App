export default function NotificationDemoScreen({ onBack, onViewRecipe }) {
  return (
    <div className="ios-shade">

      {/* ── Simulated wallpaper background ── */}
      <div className="ios-wallpaper" />

      {/* ── Frosted glass overlay ── */}
      <div className="ios-frost">

        {/* Status bar */}
        <div className="ios-status-bar">
          <span className="ios-time">9:41</span>
          <div className="ios-status-icons">
            {/* Signal */}
            <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
              <rect x="0"  y="8" width="3" height="4" rx="0.8" opacity="0.35"/>
              <rect x="4"  y="5" width="3" height="7" rx="0.8" opacity="0.35"/>
              <rect x="8"  y="2.5" width="3" height="9.5" rx="0.8" opacity="0.35"/>
              <rect x="12" y="0" width="3" height="12" rx="0.8"/>
            </svg>
            {/* WiFi */}
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M1 4.5C3.8 1.8 12.2 1.8 15 4.5" opacity="0.35"/>
              <path d="M3.2 6.8C5 5.1 11 5.1 12.8 6.8" opacity="0.35"/>
              <path d="M5.5 9C6.5 8 9.5 8 10.5 9"/>
              <circle cx="8" cy="11.2" r="1" fill="currentColor" stroke="none"/>
            </svg>
            {/* Battery */}
            <div className="ios-battery">
              <div className="ios-battery-fill" />
              <div className="ios-battery-nub" />
            </div>
          </div>
        </div>

        {/* Drag handle */}
        <div className="ios-drag-handle" />

        {/* Notifications header */}
        <div className="ios-notif-header">
          <span className="ios-notif-header-title">Notifications</span>
          <button className="ios-notif-clear" onClick={onBack}>Clear</button>
        </div>

        {/* Scroll area */}
        <div className="ios-notif-scroll">

          {/* ── Collapsed notification ── */}
          <div className="ios-notif-group-label">M&S DIGITAL PANTRY</div>
          <div className="ios-notif-card">
            <div className="ios-notif-card-top">
              <div className="ios-notif-app-icon">M&S</div>
              <span className="ios-notif-app-name">M&S Digital Pantry</span>
              <span className="ios-notif-ts">now</span>
              <button className="ios-notif-x">×</button>
            </div>
            <div className="ios-notif-title">Use your spinach soon</div>
            <div className="ios-notif-sub">Try: Spinach &amp; Chicken Stir-fry tonight</div>
          </div>

          {/* ── Expanded notification ── */}
          <div className="ios-notif-group-label" style={{ marginTop: 16 }}>
            EXPANDED — LONG PRESS TO SEE ACTIONS
          </div>
          <div className="ios-notif-card ios-notif-card-expanded">
            <div className="ios-notif-card-top">
              <div className="ios-notif-app-icon">M&S</div>
              <span className="ios-notif-app-name">M&S Digital Pantry</span>
              <span className="ios-notif-ts">6:45 PM</span>
              <button className="ios-notif-x">×</button>
            </div>
            <div className="ios-notif-title">Use your spinach soon</div>
            <div className="ios-notif-sub">
              Fresh items from your last shop can become tonight's dinner.
            </div>

            {/* Recipe chip */}
            <div className="ios-recipe-chip">
              <span style={{ fontSize: 26 }}>🥘</span>
              <div>
                <div className="ios-recipe-chip-name">Spinach &amp; Chicken Stir-fry</div>
                <div className="ios-recipe-chip-meta">20 min · Easy · 480 Cal</div>
              </div>
            </div>

            {/* Divider */}
            <div className="ios-action-divider" />

            {/* Quick actions */}
            <div className="ios-actions">
              <button className="ios-action-primary" onClick={onViewRecipe}>
                View Recipe
              </button>
              <div className="ios-action-row">
                <button className="ios-action-secondary">Remind Me Later</button>
                <div className="ios-action-sep" />
                <button className="ios-action-secondary">Mark as Planned</button>
              </div>
            </div>
          </div>

          {/* Context note */}
          <div className="ios-context-note">
            <span style={{ fontSize: 13, marginRight: 6 }}>🌱</span>
            <span>Spinach expires in 1 day · Based on your Sparks shop</span>
          </div>

        </div>
      </div>
    </div>
  )
}
