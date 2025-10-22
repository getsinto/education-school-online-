'use client'

import Link from 'next/link'
import { 
  User, 
  BookOpen, 
  TrendingUp, 
  Calendar,
  Eye
} from 'lucide-react'

interface ChildCardProps {
  child: {
    id: string
    full_name: string
    avatar_url?: string
    age?: number
    grade_level?: string
    enrolled_courses_count: number
    overall_progress: number
    last_active?: string
    status: 'active' | 'inactive'
  }
}

export function ChildCard({ child }: ChildCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500'
    if (progress >= 60) return 'bg-blue-500'
    if (progress >= 40) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {child.avatar_url ? (
              <img
                src={child.avatar_url}
                alt={child.full_name}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
                <User className="h-8 w-8 text-primary-600" />
              </div>
            )}
          </div>

          {/* Child Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{child.full_name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {child.age && (
                    <span className="text-sm text-gray-600">Age {child.age}</span>
                  )}
                  {child.grade_level && (
                    <>
                      {child.age && <span className="text-gray-300">•</span>}
                      <span className="text-sm text-gray-600">Grade {child.grade_level}</span>
                    </>
                  )}
                </div>
              </div>
              
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(child.status)}`}>
                {child.status}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{child.enrolled_courses_count}</p>
                  <p className="text-xs text-gray-600">Enrolled Courses</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{child.overall_progress}%</p>
                  <p className="text-xs text-gray-600">Overall Progress</p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Overall Progress</span>
                <span>{child.overall_progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(child.overall_progress)}`}
                  style={{ width: `${child.overall_progress}%` }}
                />
              </div>
            </div>

            {/* Last Active */}
            {child.last_active && (
              <div className="flex items-center gap-1 mt-3 text-xs text-gray-500">
                <Calendar className="h-3 w-3" />
                <span>Last active {new Date(child.last_active).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Student ID: {child.id.slice(0, 8)}...
          </div>
          
          <Link
            href={`/parent/children/${child.id}`}
            className="btn-primary text-sm flex items-center gap-1"
          >
            <Eye className="h-3 w-3" />
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}