import { Star, Users, Clock, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CourseCard({ course, onAddToCart }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      <Link to={`/course/${course.id}`}>
        <div className={`h-48 ${course.image} relative`}>
          {course.badge && (
            <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white ${
              course.badge === 'پرفروش' ? 'bg-orange-500' : 'bg-green-500'
            }`}>
              {course.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="p-6">
        <Link to={`/course/${course.id}`}>
          <h4 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary transition">
            {course.title}
          </h4>
        </Link>
        <p className="text-sm text-gray-600 mb-3">مدرس: {course.instructor}</p>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span>{course.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-primary">
              {course.price.toLocaleString()} تومان
            </span>
            {course.oldPrice && (
              <span className="text-sm text-gray-400 line-through mr-2">
                {course.oldPrice.toLocaleString()}
              </span>
            )}
          </div>
          <span className="inline-flex items-center rounded-md bg-indigo-400/10 px-2 py-1 text-xs font-medium text-indigo-400 inset-ring inset-ring-indigo-400/30">
            {course.level}
          </span>
        </div>

        <button
          onClick={() => onAddToCart(course)}
          className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark transition flex items-center justify-center gap-2"
        >
          افزودن به سبد خرید
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  )
}