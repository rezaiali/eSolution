import { useState, useEffect } from 'react'
import LeftMenu from './LeftMenu'
import TopSearchBar from './TopSearchBar'
import RightChatBar from './RightChatBar'

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)

  // Auto-collapse for small viewports so the layout is responsive by default
  useEffect(() => {
    function handleResize() {
      if (typeof window === 'undefined') return
      if (window.innerWidth < 900) {
        setCollapsed(true)
      }
    }

    // initial
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Toggle menu and ensure mutual exclusivity with chat
  function toggleMenu() {
    setCollapsed(prev => {
      const next = !prev
      if (!next) {
        // menu is uncollapsed -> ensure chat is closed
        setChatOpen(false)
      }
      return next
    })
  }

  // Toggle chat and ensure mutual exclusivity with menu
  function toggleChat() {
    setChatOpen(prev => {
      const next = !prev
      if (next) {
        // opening chat -> collapse menu
        setCollapsed(true)
      }
      return next
    })
  }

  const leftWidth = collapsed ? '72px' : '240px'
  const rightWidth = chatOpen ? '320px' : '0px'
  const gridStyle = {
    gridTemplateColumns: `${leftWidth} 1fr ${rightWidth}`
  }

  return (
    <div className={`app-layout ${collapsed ? 'collapsed' : ''}`} style={gridStyle}>
      <aside className={`left ${collapsed ? 'collapsed' : ''}`}>
        <LeftMenu collapsed={collapsed} onToggle={toggleMenu} />
      </aside>

      <div className="center">
        <header className="top"><TopSearchBar onToggleChat={toggleChat} chatOpen={chatOpen} /></header>
        <main className="content">{children}</main>
      </div>

      <aside className={`right ${chatOpen ? 'open' : 'collapsed'}`}><RightChatBar open={chatOpen} onToggle={toggleChat} /></aside>
    </div>
  )
}
