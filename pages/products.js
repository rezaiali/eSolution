import { useState } from 'react'
import Layout from '../components/Layout'
import ProductCard from '../components/ProductCard'
import { products as initialProducts } from '../data/products'

export default function Products() {
  const [sortBy, setSortBy] = useState('default')
  const [products, setProducts] = useState(initialProducts)

  const handleSort = (value) => {
    setSortBy(value)
    let sorted = [...products]
    switch (value) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        sorted = initialProducts
    }
    setProducts(sorted)
  }
  return (
    <Layout>
      <div className="products-container">
        <div className="products-header">
          <h1>Products</h1>
          <div className="sort-control">
            <label>
              Sort by:
              <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>
        <div className="products-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.images?.[0]}
            />
          ))}
        </div>
      </div>
    </Layout>
  )
}