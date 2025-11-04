export default function RightChatBar({ open = false, onToggle = () => {} }){
  return (
    <div className={`chatbar ${open ? 'open' : 'collapsed'}`}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3 style={{margin:0}}>Chat</h3>
        <button onClick={onToggle} aria-label={open ? 'Close chat' : 'Open chat'} className="toggle-chat-small" style={{background:'transparent',border:0,cursor:'pointer'}}>
          {/* small x / close icon */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      <div className="chat-placeholder">Chat pane placeholder. Add chat UI here.</div>
      <button className="chat-btn">New Chat</button>
    </div>
  )
}
