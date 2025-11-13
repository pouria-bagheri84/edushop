import { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Lock, Check, AlertCircle, ArrowRight, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Checkout({ cart, clearCart }) {
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    email: '',
    phone: ''
  })
  const [errors, setErrors] = useState({})
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const validateForm = () => {
    const newErrors = {}

    if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) 
      newErrors.cardNumber = 'شماره کارت باید ۱۶ رقم باشد'
    if (!formData.cardName.trim()) 
      newErrors.cardName = 'نام دارنده کارت الزامی است'
    if (!/^\d{2}\/\d{2}$/.test(formData.expiry)) 
      newErrors.expiry = 'فرمت تاریخ: MM/YY'
    if (!/^\d{3,4}$/.test(formData.cvv)) 
      newErrors.cvv = 'CVV باید ۳ یا ۴ رقم باشد'
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) 
      newErrors.email = 'ایمیل معتبر وارد کنید'
    if (!/^09\d{9}$/.test(formData.phone)) 
      newErrors.phone = 'شماره موبایل معتبر وارد کنید'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsProcessing(true)
    // شبیه‌سازی پرداخت
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setShowSuccess(true)
    setTimeout(() => {
      clearCart()
    }, 3000)
  }

  const formatCardNumber = (value) => {
    return value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim()
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">پرداخت موفق!</h2>
          <p className="text-gray-600 mb-6">
            دوره(ها) با موفقیت خریداری شد. لینک دسترسی به ایمیل شما ارسال شد.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary-dark transition"
          >
            بازگشت به خانه
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ChevronLeft className="w-5 h-5" />
          بازگشت به فروشگاه
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* فرم پرداخت */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-8 h-8 text-primary" />
                <h2 className="text-xl font-bold">اطلاعات پرداخت</h2>
              </div>

              <form onSubmit={handlePayment} className="space-y-5">
                {/* شماره کارت */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    شماره کارت
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength="19"
                      value={formatCardNumber(formData.cardNumber)}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-xl pr-12 focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.cardNumber ? 'border-red-500 gór' : 'border-gray-300'
                      }`}
                      placeholder="1234 5678 9012 3456"
                    />
                    <CreditCard className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                  {errors.cardNumber && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.cardNumber}
                    </p>
                  )}
                </div>

                {/* نام دارنده */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    نام دارنده کارت
                  </label>
                  <input
                    type="text"
                    value={formData.cardName}
                    onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent ${
                      errors.cardName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="پوریا باقری"
                  />
                  {errors.cardName && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.cardName}
                    </p>
                  )}
                </div>

                {/* تاریخ انقضا و CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      تاریخ انقضا
                    </label>
                    <input
                      type="text"
                      maxLength="5"
                      value={formData.expiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '')
                        if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2, 4)
                        setFormData({ ...formData, expiry: val })
                      }}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.expiry ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="MM/YY"
                    />
                    {errors.expiry && (
                      <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      maxLength="4"
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, '') })}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.cvv ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="123"
                    />
                    {errors.cvv && (
                      <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>
                    )}
                  </div>
                </div>

                {/* ایمیل و موبایل */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ایمیل
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="example@gmail.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      موبایل
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="09123456789"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* دکمه پرداخت */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      در حال پردازش...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      پرداخت امن {total.toLocaleString()} تومان
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-1">
                  <Lock className="w-4 h-4" />
                  پرداخت شما کاملاً امن است و اطلاعات ذخیره نمی‌شود.
                </p>
              </form>
            </motion.div>
          </div>

          {/* فاکتور */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
            >
              <h3 className="text-lg font-bold mb-4">فاکتور خرید</h3>
              <div className="space-y-3 mb-6">
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.title}</span>
                    <span className="font-medium">{item.price.toLocaleString()} تومان</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>جمع کل:</span>
                  <span className="text-primary">{total.toLocaleString()} تومان</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}