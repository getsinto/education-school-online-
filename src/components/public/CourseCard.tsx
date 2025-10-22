'use client'

import Link from 'next/link'
import { 
  Star, 
  Users, 
  Clock, 
  Heart,
  Play,
  BookOpen
} from 'lucide-react'

interface CourseCardProps {
  course: {
    id: string
    title: string
    instructor: string
    thumbnail: string
    rating: number
    students: number
    price: number
    originalPrice?: number
    duration?: string
    lessons?: number
    level?: string
    category?: string
    isNew?: boolean
    isBestSeller?: boolean
  }
  showWishlist?: boolean
}

export function CourseCard({ course, showWishlist = true }: CourseCardProps) {
  const discount = course.originalPrice 
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault()
    // Handle wishlist functionality
    console.log('Add to wishlist:', course.id)
  }

  return (
    <div className="bg-white rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Course Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.thumbnail || '/placeholder-course.jpg'}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {course.category && (
            <span className="bg-primary-600 text-white text-xs font-medium px-2 py-1 rounded-full">
              {course.category}
            </span>
          )}
          {course.isNew && (
            <span className="bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full">
              New
            </span>
          )}
          {course.isBestSeller && (
            <span className="bg-orange-600 text-white text-xs font-medium px-2 py-1 rounded-full">
              Best Seller
            </span>
          )}
        </div>

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        {showWishlist && (
          <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
          >
            <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
          </button>
        )}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
            <Play className="h-6 w-6 text-primary-600" />
          </div>
        </div>

        {/* Level Badge */}
        {course.level && (
          <div className="absolute bottom-3 left-3">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
              course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {course.level}
            </span>
          </div>
        )}
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {course.title}
        </h3>

        {/* Instructor */}
        <p className="text-sm text-gray-600 mb-3">by {course.instructor}</p>

        {/* Rating and Students */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(course.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">{course.rating}</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
        </div>

        {/* Course Meta */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </div>
          )}
          {course.lessons && (
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>{course.lessons} lessons</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {course.price === 0 ? (
              <span className="text-xl font-bold text-green-600">Free</span>
            ) : (
              <>
                <span className="text-xl font-bold text-gray-900">${course.price}</span>
                {course.originalPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    ${course.originalPrice}
                  </span>
                )}
              </>
            )}
          </div>
          
          <Link
            href={`/courses/${course.id}`}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}