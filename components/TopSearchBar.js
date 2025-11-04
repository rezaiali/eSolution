import { useContext, useState } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export default function TopSearchBar({ onToggleChat = () => {}, chatOpen = false }) {
  const { primary, setPrimary, bg, setBg } = useContext(ThemeContext)
  const [q, setQ] = useState('')

  return (
    <div className="topbar">
      <div className="search">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search..." />
      </div>

      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <div className="theme-controls">
          <label className="color-label">Primary
            <input type="color" value={primary} onChange={e => setPrimary(e.target.value)} />
          </label>
          <label className="color-label">Background
            <input type="color" value={bg} onChange={e => setBg(e.target.value)} />
          </label>
        </div>

        <button className={`chat-toggle ${chatOpen ? 'active' : ''}`} onClick={onToggleChat} aria-pressed={chatOpen} aria-label={chatOpen ? 'Close chat' : 'Open chat'}>
          {/* chat icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
