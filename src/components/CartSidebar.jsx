import { X, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CartSidebar({ isOpen, toggleCart, cart, removeFromCart, clearCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50"
            onClick={toggleCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">سبد خرید ({cart.length})</h2>
                <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">سبد خرید خالی است</p>
              ) : (
                cart.map((item, i) => (
                  <motion.div
                    key={`${item.id}-${i}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className={`w-16 h-16 rounded-lg ${item.image}`} />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.instructor}</p>
                      <p className="font-bold text-primary mt-1">
                        {item.price.toLocaleString()} تومان
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(i)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t p-6 space-y-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>جمع کل:</span>
                  <span>{total.toLocaleString()} تومان</span>
                </div>
                <button
                  className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark transition"
                >
                  <Link
                    to="/checkout"
                    onClick={toggleCart}
                  >
                      ادامه به پرداخت
                  </Link>
                </button>
                <button
                  onClick={clearCart}
                  className="w-full border border-gray-300 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
                >
                  خالی کردن سبد
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}