import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Navbar() {
  const { cartCount } = useContext(CartContext)

  return (
    <nav>
      <h2>ShopEasy</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  )
}

export default Navbar