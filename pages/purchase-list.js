import Layout from '../components/Layout'
import { usePurchaseList } from '../context/PurchaseListContext'
import { useRouter } from 'next/router'

export default function PurchaseListPage() {
  const { purchaseList, removeFromList, clearList } = usePurchaseList()
  const router = useRouter()

  const handleBuy = () => {
    alert('Purchase successful!')
    clearList()
    router.push('/products')
  }

  return (
    <Layout>
      <div className="purchase-list-container">
        <h1>Purchase List</h1>
        {purchaseList.length === 0 ? (
          <div className="empty-list">Your purchase list is empty.</div>
        ) : (
          <>
            <ul className="purchase-list">
              {purchaseList.map(item => (
                <li key={item.id} className="purchase-list-item">
                  <div className="item-img">
                    {item.image ? <img src={item.image} alt={item.name} /> : <div className="placeholder" style={{width:40,height:40}}></div>}
                  </div>
                  <div className="item-info">
                    <div className="item-name">{item.name}</div>
                    <div className="item-price">${item.price.toFixed(2)}</div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromList(item.id)} aria-label="Remove from list">&times;</button>
                </li>
              ))}
            </ul>
            <button className="buy-btn" onClick={handleBuy} disabled={purchaseList.length === 0}>Buy</button>
          </>
        )}
      </div>
    </Layout>
  )
}
