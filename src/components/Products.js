import React  from 'react'
import { Link } from 'react-router-dom'

const Products = ({ products }) => {
  return (
    <div className="container">
          <h1>Our Mobile Collection</h1>
    
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                {/* <img src={product.image} alt={product.name} /> */}
    
                <h3>{product.name}</h3>
    
                <p>₹{product.price}</p>
    
                <Link
                  to={`/products/${product.id}`}
                  className="btn"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
  )
}

export default Products
