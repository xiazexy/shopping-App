import { useState, useEffect } from 'react'

function BatteryIcon() {
  return (
    <svg width="25" height="12" viewBox="0 0 25 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" strokeOpacity="0.35"/>
      <rect x="1.5" y="1.5" width="18" height="9" rx="2.5" fill="currentColor"/>
      <path d="M23 4v4a2 2 0 0 0 0-4z" fill="currentColor" fillOpacity="0.4"/>
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
      <path fillRule="evenodd" d="M8 2.4C5.5 2.4 3.3 3.4 1.7 5L0 3.3C2.1 1.2 5 0 8 0s5.9 1.2 8 3.3L14.3 5C12.7 3.4 10.5 2.4 8 2.4zm0 3.2c-1.6 0-3 .6-4.1 1.7L2.2 5.6C3.7 4.1 5.7 3.2 8 3.2s4.3.9 5.8 2.4L12.1 7.3C11 6.2 9.6 5.6 8 5.6zm0 3.2c-.8 0-1.6.3-2.1.9L8 12l2.1-2.3c-.5-.6-1.3-.9-2.1-.9z"/>
    </svg>
  )
}

export default function PhoneShell({ children }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    function tick() {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="phone-shell">
      <div className="phone-status-bar">
        <span className="status-time">{time}</span>
        <div className="status-icons">
          <WifiIcon />
          <BatteryIcon />
        </div>
      </div>
      {children}
    </div>
  )
}
