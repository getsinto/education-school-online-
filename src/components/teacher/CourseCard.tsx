import Link from 'next/link'
import { Users, Clock, Edit, Eye, MoreHorizontal, BookOpen } from 'lucide-react'
import type { CourseWithDetails } from '@/types'

interface CourseCardProps {
  course: CourseWithDetails
  onEdit?: (course: CourseWithDetails) => void
  onDelete?: (course: CourseWithDetails) => void
}

export function CourseCard({ course, onEdit, onDelete }: CourseCardProps) {
  const getStatusBadge = (status: string) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      archived: 'bg-gray-100 text-gray-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status as keyof typeof colors]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden hover:shadow-medium transition-shadow">
      {/* Thumbnail */}
      <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
        {course.thumbnail_url ? (
          <img
            src={course.thumbnail_url}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <BookOpen className="h-16 w-16 text-primary-600" />
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {course.title}
          </h3>
          <div className="relative">
            <button className="p-1 rounded-full hover:bg-gray-100">
              <MoreHorizontal className="h-4 w-4 text-gray-400" />
            </button>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {course.enrollment_count || 0} students
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {course.duration_weeks} weeks
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          {getStatusBadge(course.status)}
          <span className="text-sm text-gray-500">
            {course.category?.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/teacher/courses/${course.id}`}
            className="flex-1 btn-outline text-center"
          >
            <Eye className="h-4 w-4 mr-2" />
            View
          </Link>
          <Link
            href={`/teacher/courses/${course.id}/edit`}
            className="flex-1 btn-primary text-center"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Link>
        </div>
      </div>
    </div>
  )
}