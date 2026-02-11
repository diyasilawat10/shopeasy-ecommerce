function Home({ setCurrentPage }) {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to ShopEasy! 🛒</h1>
        <p className="hero-subtitle">Your one-stop shop for everything you need</p>
        <button 
          className="shop-now-btn"
          onClick={() => setCurrentPage('products')}
        >
          Shop Now →
        </button>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">📦</div>
          <h3>Fast Delivery</h3>
          <p>Get your products delivered within 2-3 days</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Secure Payment</h3>
          <p>100% secure payment with multiple options</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔄</div>
          <h3>Easy Returns</h3>
          <p>30-day return policy, no questions asked</p>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to Shop?</h2>
        <p>Explore our amazing collection of products</p>
        <button 
          className="browse-btn"
          onClick={() => setCurrentPage('products')}
        >
          Browse Products
        </button>
      </div>
    </div>
  )
}

export default Home