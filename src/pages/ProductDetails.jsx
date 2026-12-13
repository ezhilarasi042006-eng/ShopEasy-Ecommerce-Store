import { useParams } from 'react-router-dom'
import { useState, useEffect, useContext } from 'react'
import { CartContext } from '../context/CartContext'
function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useContext(CartContext)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
  const fetchProduct = async () => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${id}`
      )

      if (!response.ok) {
        throw new Error('Product not found')
      }

      const data = await response.json()
      setProduct(data)

    } catch (err) {
      setError(err.message)

    } finally {
      setLoading(false)
    }
  }

  fetchProduct()
}, [id])
if (loading) {
  return <h2>Loading product details...</h2>
}

if (error) {
  return <h2>Error: {error}</h2>
}

if (!product) {
  return <h2>Product not found</h2>
}

  return (
  <div className="product-details">

    <img
      src={product.image}
      alt={product.title}
    />

    <div>
      <h1>{product.title}</h1>

      <p>{product.description}</p>

      <h2>${product.price}</h2>

      <p>Category: {product.category}</p>

      <p>
        ⭐ {product.rating.rate} / 5
      </p>

      <p>
        Reviews: {product.rating.count}
      </p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>

  </div>
)
}

export default ProductDetails