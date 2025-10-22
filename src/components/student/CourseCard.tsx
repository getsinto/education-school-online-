'use client'

import Link from 'next/link'
import { 
  Play, 
  Clock, 
  User, 
  Star,
  BookOpen,
  CheckCircle
} from 'lucide-react'

interface CourseCardProps {
  course: {
    id: string
    title: string
    instructor: string
    thumbnail?: string
    progress?: number
    rating?: number
    price?: number
    duration?: string
    level?: 'Beginner' | 'Intermediate' | 'Advanced'
    enrollment_count?: number
    last_accessed?: string
    status?: 'not_started' | 'in_progress' | 'completed'
  }
  variant?: 'enrolled' | 'browse'
  onEnroll?: (courseId: string) => void
}

export function CourseCard({ course, variant = 'browse', onEnroll }: CourseCardProps) {
  const getLevelColor = (level?: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800'
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'Advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = () => {
    switch (course.status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'in_progress':
        return <Play className="h-4 w-4 text-blue-600" />
      default:
        return <BookOpen className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Course Image */}
      <div className="relative">
        <img
          src={course.thumbnail || '/placeholder-course.jpg'}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        {course.level && (
          <span className={`absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(course.level)}`}>
            {course.level}
          </span>
        )}
        {variant === 'enrolled' && course.status && (
          <div className="absolute top-3 right-3 bg-white rounded-full p-1">
            {getStatusIcon()}
          </div>
        )}
      </div>

      {/* Course Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {course.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
          <User className="h-4 w-4" />
          <span>{course.instructor}</span>
        </div>

        {/* Course Meta */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </div>
          )}
          {course.rating && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span>{course.rating}</span>
            </div>
          )}
          {course.enrollment_count && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{course.enrollment_count} students</span>
            </div>
          )}
        </div>

        {/* Progress Bar (for enrolled courses) */}
        {variant === 'enrolled' && typeof course.progress === 'number' && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Last Accessed (for enrolled courses) */}
        {variant === 'enrolled' && course.last_accessed && (
          <p className="text-xs text-gray-500 mb-4">
            Last accessed {new Date(course.last_accessed).toLocaleDateString()}
          </p>
        )}

        {/* Price (for browse courses) */}
        {variant === 'browse' && (
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-bold text-gray-900">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {variant === 'enrolled' ? (
            <>
              <Link
                href={`/student/courses/${course.id}/learn`}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <Play className="h-4 w-4" />
                {course.status === 'completed' ? 'Review' : 'Continue'}
              </Link>
              <Link
                href={`/student/courses/${course.id}`}
                className="btn-outline"
              >
                Details
              </Link>
            </>
          ) : (
            <>
              <Link
                href={`/student/browse/${course.id}`}
                className="flex-1 btn-outline"
              >
                View Details
              </Link>
              <button
                onClick={() => onEnroll?.(course.id)}
                className="btn-primary"
              >
                Enroll
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}