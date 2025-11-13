import { useState, useEffect } from 'react'
import CourseCard from '../components/CourseCard'
import CourseFilters from '../components/CourseFilters'
import { motion } from 'framer-motion'
import { fallbackCourses } from '../data/courses' // ایمپورت مستقیم

export default function Home({ addToCart }) {
  const [courses, setCourses] = useState([])
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    level: ''
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const categories = ['فرانت‌اند', 'بک‌اند', 'طراحی', 'موبایل']

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch('http://localhost:3001/courses')
        if (!res.ok) throw new Error('API failed')
        const data = await res.json()
        setCourses(data)
        setError(false)
      } catch (err) {
        console.warn('API در دسترس نیست، استفاده از fallback')
        setCourses(fallbackCourses) // استفاده مستقیم
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(filters.search.toLowerCase())
    const matchesCategory = !filters.category || course.category === filters.category
    const matchesLevel = !filters.level || course.level.includes(filters.level)
    return matchesSearch && matchesCategory && matchesLevel
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-lg">در حال بارگذاری دوره‌ها...</div>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            آینده‌ات رو با یادگیری بساز
          </motion.h2>
          <p className="text-xl mb-8 text-indigo-100">
            بیش از ۱۰۰ دوره حرفه‌ای با تخفیف ویژه
          </p>
          {error && (
            <p className="text-sm bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg inline-block">
              از داده‌های آفلاین استفاده شد
            </p>
          )}
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <CourseFilters filters={filters} setFilters={setFilters} categories={categories} />
            </div>
            <div className="lg:col-span-3">
              <div className="mb-6 flex justify-between items-center">
                <h3 className="text-2xl font-bold">دوره‌های موجود ({filteredCourses.length})</h3>
              </div>
              {filteredCourses.length === 0 ? (
                <p className="text-center text-gray-500 py-8">دوره‌ای یافت نشد</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} onAddToCart={addToCart} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}