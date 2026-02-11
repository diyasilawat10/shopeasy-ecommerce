function Checkout({ cart, setCurrentPage, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const handlePlaceOrder = () => {
  alert('🎉 Order placed successfully! Thank you for shopping with us!')
  setCart([])
  localStorage.removeItem('shopeasy-cart')
  setCurrentPage('home')
}

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <button onClick={() => setCurrentPage('cart')} className="back-btn">
          ← Back to Cart
        </button>
      </div>

      <div className="checkout-content">
        <div className="checkout-form">
          <h2>Shipping Information</h2>
          <form>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="+1 234 567 8900" required />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input type="text" placeholder="123 Main St" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input type="text" placeholder="New York" required />
              </div>
              <div className="form-group">
                <label>Zip Code</label>
                <input type="text" placeholder="10001" required />
              </div>
            </div>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cart.map((item, index) => (
              <div key={index} className="summary-item">
                <img src={item.image} alt={item.title} />
                <div className="summary-item-details">
                  <p>{item.title.substring(0, 30)}...</p>
                  <p className="summary-price">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Shipping:</span>
              <span>$5.00</span>
            </div>
            <div className="total-row grand-total">
              <span>Total:</span>
              <span>${(total + 5).toFixed(2)}</span>
            </div>
          </div>
          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout