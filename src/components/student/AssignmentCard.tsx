'use client'

import Link from 'next/link'
import { 
  Calendar, 
  Clock, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Star,
  Eye
} from 'lucide-react'

interface AssignmentCardProps {
  assignment: {
    id: string
    title: string
    description: string
    course: {
      id: string
      title: string
    }
    due_date: string
    max_marks: number
    status: 'pending' | 'submitted' | 'graded' | 'overdue'
    submission?: {
      id: string
      submitted_at: string
      marks_obtained?: number
      feedback?: string
    }
    created_at: string
  }
}

export function AssignmentCard({ assignment }: AssignmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'submitted':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'graded':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />
      case 'submitted':
        return <FileText className="h-4 w-4" />
      case 'graded':
        return <CheckCircle className="h-4 w-4" />
      case 'overdue':
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getTimeUntilDue = () => {
    const now = new Date()
    const due = new Date(assignment.due_date)
    const diffTime = due.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'Overdue'
    if (diffDays === 0) return 'Due today'
    if (diffDays === 1) return 'Due tomorrow'
    return `${diffDays} days left`
  }

  const getDueDateColor = () => {
    const now = new Date()
    const due = new Date(assignment.due_date)
    const diffTime = due.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'text-red-600'
    if (diffDays <= 1) return 'text-orange-600'
    if (diffDays <= 3) return 'text-yellow-600'
    return 'text-gray-600'
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600'
    if (percentage >= 80) return 'text-blue-600'
    if (percentage >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{assignment.title}</h3>
            <p className="text-sm text-gray-600">{assignment.course.title}</p>
          </div>
          
          <div className={`flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(assignment.status)}`}>
            {getStatusIcon(assignment.status)}
            <span className="capitalize">{assignment.status}</span>
          </div>
        </div>

        <p className="text-sm text-gray-700 mb-4 line-clamp-2">
          {assignment.description}
        </p>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span className={getDueDateColor()}>
              Due {new Date(assignment.due_date).toLocaleDateString()} - {getTimeUntilDue()}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="h-4 w-4 text-gray-400" />
            <span>{assignment.max_marks} marks</span>
          </div>

          {assignment.submission && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>
                Submitted {new Date(assignment.submission.submitted_at).toLocaleDateString()}
              </span>
            </div>
          )}

          {assignment.status === 'graded' && assignment.submission?.marks_obtained !== undefined && (
            <div className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className={`font-medium ${getGradeColor((assignment.submission.marks_obtained / assignment.max_marks) * 100)}`}>
                {assignment.submission.marks_obtained}/{assignment.max_marks} 
                ({Math.round((assignment.submission.marks_obtained / assignment.max_marks) * 100)}%)
              </span>
            </div>
          )}
        </div>

        {/* Progress indicator for submitted assignments */}
        {assignment.status === 'submitted' && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Awaiting grading</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full w-full animate-pulse"></div>
            </div>
          </div>
        )}
      </div>

      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Created {new Date(assignment.created_at).toLocaleDateString()}
          </div>
          
          <div className="flex items-center gap-2">
            {assignment.status === 'pending' ? (
              <Link
                href={`/student/assignments/${assignment.id}/submit`}
                className="btn-primary text-sm"
              >
                Submit Assignment
              </Link>
            ) : (
              <Link
                href={`/student/assignments/${assignment.id}`}
                className="btn-outline text-sm flex items-center gap-1"
              >
                <Eye className="h-3 w-3" />
                View Details
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}