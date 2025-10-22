'use client'

import Link from 'next/link'
import { 
  Calendar, 
  Users, 
  FileText, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye,
  Clock,
  AlertCircle
} from 'lucide-react'

interface AssignmentCardProps {
  assignment: {
    id: string
    title: string
    course: {
      id: string
      title: string
    }
    due_date: string
    max_marks: number
    submissions_count: number
    pending_grading: number
    status: 'draft' | 'published' | 'closed'
    created_at: string
  }
  onEdit?: (assignmentId: string) => void
  onDelete?: (assignmentId: string) => void
  onViewSubmissions?: (assignmentId: string) => void
}

export function AssignmentCard({ assignment, onEdit, onDelete, onViewSubmissions }: AssignmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800'
      case 'draft':
        return 'bg-orange-100 text-orange-800'
      case 'closed':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const isOverdue = new Date(assignment.due_date) < new Date()
  const daysUntilDue = Math.ceil((new Date(assignment.due_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  const getDueDateColor = () => {
    if (isOverdue) return 'text-red-600'
    if (daysUntilDue <= 3) return 'text-orange-600'
    if (daysUntilDue <= 7) return 'text-yellow-600'
    return 'text-gray-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{assignment.title}</h3>
            <p className="text-sm text-gray-600">{assignment.course.title}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(assignment.status)}`}>
              {assignment.status}
            </span>
            {assignment.pending_grading > 0 && (
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {assignment.pending_grading} pending
              </span>
            )}
            <div className="relative">
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="h-4 w-4 text-gray-500" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span className={`${getDueDateColor()}`}>
              Due {new Date(assignment.due_date).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FileText className="h-4 w-4" />
            <span>{assignment.max_marks} marks</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>{assignment.submissions_count} submissions</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            {isOverdue ? (
              <>
                <AlertCircle className="h-4 w-4 text-red-500" />
                <span className="text-red-600 font-medium">Overdue</span>
              </>
            ) : (
              <>
                <Clock className="h-4 w-4 text-gray-400" />
                <span className={getDueDateColor()}>
                  {daysUntilDue === 0 ? 'Due today' : 
                   daysUntilDue === 1 ? 'Due tomorrow' : 
                   `${daysUntilDue} days left`}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="text-xs text-gray-500 mb-4">
          Created {new Date(assignment.created_at).toLocaleDateString()}
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Submissions</span>
            <span>{assignment.submissions_count} total</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: assignment.submissions_count > 0 
                  ? `${Math.min((assignment.submissions_count / 50) * 100, 100)}%` 
                  : '0%' 
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {assignment.status === 'published' && (
              <Link
                href={`/teacher/assignments/${assignment.id}/submissions`}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                onClick={() => onViewSubmissions?.(assignment.id)}
              >
                <Eye className="h-3 w-3" />
                View Submissions
              </Link>
            )}
            {assignment.pending_grading > 0 && (
              <Link
                href={`/teacher/assignments/${assignment.id}/grade`}
                className="text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
              >
                <FileText className="h-3 w-3" />
                Grade ({assignment.pending_grading})
              </Link>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Link
              href={`/teacher/assignments/${assignment.id}/edit`}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
              onClick={() => onEdit?.(assignment.id)}
            >
              <Edit className="h-4 w-4 text-gray-500" />
            </Link>
            <button
              onClick={() => onDelete?.(assignment.id)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}