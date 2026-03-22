export default function Toast({ message }) {
  if (!message) return null

  return (
    <div className="toast" role="alert">
      <div className="toast-check">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
          stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <span>{message}</span>
    </div>
  )
}
