import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import Home from './Home'
import Products from './Products'
import Cart from './Cart'
import Checkout from './Checkout'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem('shopeasy-cart')
  return savedCart ? JSON.parse(savedCart) : []
})
  const [currentPage, setCurrentPage] = useState('home')

  const addToCart = (product) => {
  const newCart = [...cart, product]
  setCart(newCart)
  localStorage.setItem('shopeasy-cart', JSON.stringify(newCart))
  alert(`${product.title} added to cart!`)
}

  const removeFromCart = (index) => {
  const newCart = cart.filter((_, i) => i !== index)
  setCart(newCart)
  localStorage.setItem('shopeasy-cart', JSON.stringify(newCart))
}

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <Navbar 
        cartCount={cart.length} 
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
      
      {currentPage === 'home' && <Home setCurrentPage={setCurrentPage} />}
      
      {currentPage === 'products' && (
        <Products 
          products={products} 
          loading={loading} 
          addToCart={addToCart} 
        />
      )}
      
      {currentPage === 'cart' && (
        <Cart 
          cart={cart} 
          removeFromCart={removeFromCart} 
          setCurrentPage={setCurrentPage}
        />
      )}
      
      {currentPage === 'checkout' && (
        <Checkout 
          cart={cart} 
          setCurrentPage={setCurrentPage}
          setCart={setCart}
        />
      )}
    </div>
  )
}

export default App