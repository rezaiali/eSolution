import Link from 'next/link'

export default function LeftMenu({ collapsed = false, onToggle = () => {} }) {
  return (
    <nav className={`menu ${collapsed ? 'collapsed' : ''}`} aria-expanded={!collapsed}>
      <div className="menu-header">
        <button className="toggle-btn" onClick={onToggle} aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}>
          {/* hamburger icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="logo">{collapsed ? 'ES' : 'eSolution'}</div>
      </div>

      <ul>
         <li className="item">
           <Link href="/" legacyBehavior>
             <a className="menu-link">
               <span className="icon" aria-hidden>
                 {/* home icon */}
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
               </span>
               <span className="label">Home</span>
             </a>
           </Link>
         </li>

        <li className="item">
          <Link href="/products" legacyBehavior>
            <a className="menu-link">
              <span className="icon" aria-hidden>
                {/* shopping bag icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="label">Products</span>
            </a>
          </Link>
        </li>        <li className="item">
          <Link href="/about" legacyBehavior>
            <a className="menu-link">
              <span className="icon" aria-hidden>
                {/* info icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2"/><path d="M12 8v.01M11 12h1v4h1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="label">About</span>
            </a>
          </Link>
        </li>
        <li className="item">
          <Link href="/purchase-list" legacyBehavior>
            <a className="menu-link">
              <span className="icon" aria-hidden>
                {/* list icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M8 9h8M8 13h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="label">Purchase List</span>
            </a>
          </Link>
        </li>
      </ul>

      <div style={{marginTop: '12px', fontSize: '12px', color: 'var(--muted)'}} className="hint">{collapsed ? '' : 'Customize theme from the top bar'}</div>
    </nav>
  )
}
