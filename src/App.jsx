import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import CartSidebar from './components/CartSidebar'
import Home from './pages/Home'
import CourseDetail from './pages/CourseDetail'
import Checkout from './pages/Checkout'

export default function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('edushop-cart')
    if (saved){ 
      setCart(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('edushop-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (course) => {
    setCart([...cart, { ...course, cartId: Date.now() }])
    setIsCartOpen(true)
  }

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const clearCart = () => setCart([])

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar cartCount={cart.length} toggleCart={() => setIsCartOpen(!isCartOpen)} />
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/course/:id" element={<CourseDetail addToCart={addToCart} />} />
          <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
        </Routes>
        <CartSidebar
          isOpen={isCartOpen}
          toggleCart={() => setIsCartOpen(false)}
          cart={cart}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
        />
      </div>
    </Router>
  )
}