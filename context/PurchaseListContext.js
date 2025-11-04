import { createContext, useContext, useState, useEffect } from 'react'

const PurchaseListContext = createContext()

export function PurchaseListProvider({ children }) {
  const [purchaseList, setPurchaseList] = useState([])

  // Persist to localStorage
  useEffect(() => {
    const stored = localStorage.getItem('purchaseList')
    if (stored) setPurchaseList(JSON.parse(stored))
  }, [])
  useEffect(() => {
    localStorage.setItem('purchaseList', JSON.stringify(purchaseList))
  }, [purchaseList])

  const addToList = (item) => {
    setPurchaseList((prev) => prev.some(p => p.id === item.id) ? prev : [...prev, item])
  }
  const removeFromList = (id) => {
    setPurchaseList((prev) => prev.filter(p => p.id !== id))
  }
  const clearList = () => setPurchaseList([])

  return (
    <PurchaseListContext.Provider value={{ purchaseList, addToList, removeFromList, clearList }}>
      {children}
    </PurchaseListContext.Provider>
  )
}

export function usePurchaseList() {
  return useContext(PurchaseListContext)
}
