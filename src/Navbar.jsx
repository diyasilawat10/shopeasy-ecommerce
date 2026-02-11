function Navbar({ cartCount, setCurrentPage, currentPage }) {
  return (
    <nav className="navbar">
      <h2 onClick={() => setCurrentPage('home')} style={{cursor: 'pointer'}}>
        🛒 ShopEasy
      </h2>
      <div className="nav-links">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
          className={currentPage === 'home' ? 'active' : ''}
        >
          Home
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('products'); }}
          className={currentPage === 'products' ? 'active' : ''}
        >
          Products
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('cart'); }}
          className={currentPage === 'cart' ? 'active' : ''}
        >
          Cart ({cartCount})
        </a>
      </div>
    </nav>
  )
}

export default Navbar