import { useRouter } from 'next/router'
import { usePurchaseList } from '../context/PurchaseListContext'
import { useState } from 'react'

export default function ProductCard({ id, image, name, price }) {
  const router = useRouter()
  const { addToList } = usePurchaseList()
  const [hovered, setHovered] = useState(false)

  const handleClick = () => {
    router.push(`/products/${id}`)
  }

  const handleAdd = (e) => {
    e.stopPropagation()
    addToList({ id, image, name, price })
  }

  return (
    <div
      className="product-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="image-container" style={{ position: 'relative' }}>
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="placeholder">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M4 18l4-4 2 2 6-6 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="9" cy="9" r="1" fill="currentColor"/>
            </svg>
          </div>
        )}
        {hovered && (
          <button
            className="add-to-list-btn"
            onClick={handleAdd}
            aria-label="Add to purchase list"
            style={{ position: 'absolute', top: 8, right: 8 }}
          >
            <span style={{fontSize:'1.5em', color:'var(--primary)'}}>+</span>
          </button>
        )}
      </div>
      <div className="name">{name}</div>
      <div className="price">${typeof price === 'number' ? price.toFixed(2) : price}</div>
    </div>
  )
}