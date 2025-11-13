import { ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ cartCount, toggleCart }) {
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-primary">EduShop</Link>

          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <Link to="/" className="text-gray-700 hover:text-primary transition">دوره‌ها</Link>
            <a href="#" className="text-gray-700 hover:text-primary transition">درباره ما</a>
            <a href="#" className="text-gray-700 hover:text-primary transition">تماس</a>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={toggleCart} className="relative p-2">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2"
            >
              {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-2">
              <Link to="/" className="block py-2 text-gray-700">دوره‌ها</Link>
              <a href="#" className="block py-2 text-gray-700">درباره ما</a>
              <a href="#" className="block py-2 text-gray-700">تماس</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}