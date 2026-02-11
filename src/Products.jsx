import { useState } from 'react'
import ProductCard from './ProductCard'

function Products({ products, loading, addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Get unique categories from products
  const categories = ['all', ...new Set(products.map(p => p.category))]

  // Filter products by category AND search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">
      <h1>All Products</h1>
      <p className="products-subtitle">Explore our amazing collection</p>
      
      {/* Search Bar */}
      <div className="search-container">
        <input 
          type="text"
          placeholder="🔍 Search products..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Filter Buttons */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? 'All Products' : category}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <>
          <p className="results-count">
            Showing {filteredProducts.length} of {products.length} products
          </p>
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} addToCart={addToCart} />
              ))
            ) : (
              <p className="no-results">No products found. Try a different search or category.</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Products