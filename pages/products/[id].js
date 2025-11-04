import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import { products } from '../../data/products'

export default function ProductDetails() {
  const router = useRouter()
  const { id } = router.query
  
  // Find product by id
  const product = products.find(p => p.id === Number(id))
  
  if (!product) {
    return (
      <Layout>
        <div className="product-details">
          <div className="not-found">Product not found</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="product-details">
        <h1>{product.name}</h1>
        
        <div className="product-images">
          {product.images?.length > 0 ? (
            <div className="main-image">
              <img src={product.images[0]} alt={product.name} />
            </div>
          ) : (
            <div className="placeholder-large">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M4 18l4-4 2 2 6-6 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="9" r="1" fill="currentColor"/>
              </svg>
            </div>
          )}
          
          {product.images?.length > 1 && (
            <div className="thumbnail-grid">
              {product.images.map((img, index) => (
                <div key={index} className="thumbnail">
                  <img src={img} alt={`${product.name} view ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="product-sections">
          <section className="description">
            <h2>Description</h2>
            <p>{product.description}</p>
          </section>

          <section className="details">
            <h2>Product Details</h2>
            <p>{product.details}</p>
            <div className="price-tag">
              ${product.price.toFixed(2)}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  )
}