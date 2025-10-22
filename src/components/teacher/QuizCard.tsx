'use client'

import Link from 'next/link'
import { 
  Clock, 
  Users, 
  BarChart3, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye,
  Play
} from 'lucide-react'

interface QuizCardProps {
  quiz: {
    id: string
    title: string
    course: {
      id: string
      title: string
    }
    questions_count: number
    duration: number
    attempts_count: number
    average_score: number
    status: 'draft' | 'published'
    created_at: string
  }
  onEdit?: (quizId: string) => void
  onDelete?: (quizId: string) => void
  onViewResults?: (quizId: string) => void
}

export function QuizCard({ quiz, onEdit, onDelete, onViewResults }: QuizCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800'
      case 'draft':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{quiz.title}</h3>
            <p className="text-sm text-gray-600">{quiz.course.title}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(quiz.status)}`}>
              {quiz.status}
            </span>
            <div className="relative">
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="h-4 w-4 text-gray-500" />
              </button>
              {/* Dropdown menu would go here */}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <BarChart3 className="h-4 w-4" />
            <span>{quiz.questions_count} questions</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>{quiz.duration} min</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="h-4 w-4" />
            <span>{quiz.attempts_count} attempts</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Avg:</span>
            <span className={`font-medium ${getScoreColor(quiz.average_score)}`}>
              {quiz.average_score}%
            </span>
          </div>
        </div>

        <div className="text-xs text-gray-500 mb-4">
          Created {new Date(quiz.created_at).toLocaleDateString()}
        </div>
      </div>

      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {quiz.status === 'published' && (
              <Link
                href={`/teacher/quizzes/${quiz.id}/results`}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                onClick={() => onViewResults?.(quiz.id)}
              >
                <Eye className="h-3 w-3" />
                Results
              </Link>
            )}
            {quiz.status === 'draft' && (
              <Link
                href={`/quiz/${quiz.id}/preview`}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <Play className="h-3 w-3" />
                Preview
              </Link>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Link
              href={`/teacher/quizzes/${quiz.id}/edit`}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
              onClick={() => onEdit?.(quiz.id)}
            >
              <Edit className="h-4 w-4 text-gray-500" />
            </Link>
            <button
              onClick={() => onDelete?.(quiz.id)}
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