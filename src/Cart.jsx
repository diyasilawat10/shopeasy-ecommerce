function Cart({ cart, removeFromCart, setCurrentPage }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart ({cart.length} items)</h1>
        <button onClick={() => setCurrentPage('products')} className="back-btn">
          ← Back to Products
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-container">
          <p className="empty-cart">Your cart is empty!</p>
          <button onClick={() => setCurrentPage('products')} className="shop-now-btn">
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(index)} 
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-total">
            <h2>Total: ${total.toFixed(2)}</h2>
            <button 
              className="checkout-btn"
              onClick={() => setCurrentPage('checkout')}
            >
              Proceed to Checkout →
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart