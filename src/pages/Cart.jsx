import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal
  } = useContext(CartContext)
  if (cart.length === 0) {
  return (
    <div>
      <h1>Your Cart is Empty</h1>
      <p>You haven't added any products yet.</p>

      <Link to="/">
        Continue Shopping
      </Link>
    </div>
  )
}

  return (
  <div className="cart-container">

    <h1>Shopping Cart</h1>

    {cart.map((item) => (
      <div key={item.id} className="cart-item">

        <img
          src={item.image}
          alt={item.title}
        />

        <div>
          <h3>{item.title}</h3>

          <p>Price: ${item.price}</p>

          <div>
  <button onClick={() => decreaseQuantity(item.id)}>
    -
  </button>

  <span> {item.quantity} </span>

  <button onClick={() => increaseQuantity(item.id)}>
    +
  </button>
</div>
<button onClick={() => removeFromCart(item.id)}>
  Remove
</button>
        </div>

      </div>
        ))}

    <div className="cart-total">
      <h2>Grand Total: ${cartTotal.toFixed(2)}</h2>

      <Link to="/">
        Continue Shopping
      </Link>
    </div>

  </div>
)
}

export default Cart