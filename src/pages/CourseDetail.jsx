import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Star, Users, Clock, ChevronLeft, Check, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { fallbackCourses } from '../data/courses' // ایمپورت fallback

export default function CourseDetail({ addToCart }) {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`http://localhost:3001/courses/${id}`)
        if (!res.ok) throw new Error('دوره یافت نشد')
        const data = await res.json()
        setCourse(data)
        setError(false)
      } catch (err) {
        console.warn('API در دسترس نیست، استفاده از fallback')
        const fallback = fallbackCourses.find(c => c.id === parseInt(id))
        if (fallback) {
          setCourse(fallback)
          setError(false)
        } else {
          setError(true)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [id])

  // اگر در حال بارگذاری
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="text-lg text-gray-600">در حال بارگذاری دوره...</div>
      </div>
    )
  }

  // اگر دوره پیدا نشد
  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">دوره یافت نشد</h2>
          <p className="text-gray-600 mb-6">متأسفانه دوره مورد نظر در دسترس نیست.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary-dark transition"
          >
            <ChevronLeft className="w-5 h-5" />
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    )
  }

  // رندر اصلی
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ChevronLeft className="w-5 h-5" />
          بازگشت به دوره‌ها
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* محتوا */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              {/* تصویر دوره */}
              <div className={`h-64 rounded-xl ${course.image} mb-6 shadow-md`} />

              {/* عنوان و توضیحات */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">{course.description}</p>

              {/* اطلاعات آماری */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="font-bold">{course.rating}</span>
                  <span className="text-gray-500">(امتیاز)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{course.students.toLocaleString()} دانشجو</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
              </div>

              {/* سرفصل‌ها */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">سرفصل‌های دوره</h3>
                <ul className="space-y-3">
                  {course.lessons.map((lesson, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 text-gray-700 bg-gray-50 px-4 py-3 rounded-lg"
                    >
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{lesson}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* سایدبار خرید */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
            >
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-primary">
                    {course.price.toLocaleString()} تومان
                  </span>
                  {course.oldPrice && (
                    <span className="text-lg text-gray-400 line-through">
                      {course.oldPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                {course.oldPrice && (
                  <span className="inline-block bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full mt-2">
                    {Math.round(((course.oldPrice - course.price) / course.oldPrice) * 100)}% تخفیف
                  </span>
                )}
              </div>

              <button
                onClick={() => addToCart(course)}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition transform hover:scale-105 mb-4"
              >
                خرید دوره
              </button>

              <div className="text-sm text-gray-600 space-y-3 border-t pt-4">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  دسترسی مادام‌العمر
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  گواهی پایان دوره
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  پشتیبانی ۲۴ ساعته
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  به‌روزرسانی رایگان
                </p>
              </div>

              {error && (
                <p className="mt-4 text-xs text-yellow-600 bg-yellow-50 p-2 rounded">
                  از داده‌های آفلاین استفاده شد
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}