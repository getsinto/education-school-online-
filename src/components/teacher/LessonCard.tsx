import { useState } from 'react'
import { Play, FileText, Edit, Trash2, GripVertical, Clock, Eye } from 'lucide-react'
import type { Lesson } from '@/types'

interface LessonCardProps {
  lesson: Lesson & { order_index: number }
  onEdit?: (lesson: Lesson) => void
  onDelete?: (lesson: Lesson) => void
  onPreview?: (lesson: Lesson) => void
  isDragging?: boolean
}

export function LessonCard({ 
  lesson, 
  onEdit, 
  onDelete, 
  onPreview,
  isDragging = false 
}: LessonCardProps) {
  const [showActions, setShowActions] = useState(false)

  const getLessonIcon = () => {
    if (lesson.video_url) {
      return <Play className="h-5 w-5 text-blue-600" />
    }
    return <FileText className="h-5 w-5 text-gray-600" />
  }

  const formatDuration = (seconds?: number) => {
    if (!seconds) return null
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  return (
    <div 
      className={`bg-white border border-gray-200 rounded-lg p-4 transition-all ${
        isDragging ? 'shadow-lg rotate-2' : 'hover:shadow-md'
      }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-center gap-3">
        {/* Drag Handle */}
        <div className="cursor-grab active:cursor-grabbing">
          <GripVertical className="h-5 w-5 text-gray-400" />
        </div>

        {/* Lesson Number */}
        <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-sm font-medium text-primary-700">
            {lesson.order_index}
          </span>
        </div>

        {/* Lesson Icon */}
        <div className="flex-shrink-0">
          {getLessonIcon()}
        </div>

        {/* Lesson Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-medium text-gray-900 truncate">
              {lesson.title}
            </h4>
            {lesson.is_free_preview && (
              <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                Free
              </span>
            )}
          </div>
          
          {lesson.description && (
            <p className="text-sm text-gray-600 truncate">
              {lesson.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
            {lesson.video_duration && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatDuration(lesson.video_duration)}
              </div>
            )}
            {lesson.video_url && (
              <span>Video</span>
            )}
            {lesson.attachments && Array.isArray(lesson.attachments) && lesson.attachments.length > 0 && (
              <span>{lesson.attachments.length} attachments</span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-1 transition-opacity ${
          showActions ? 'opacity-100' : 'opacity-0'
        }`}>
          {onPreview && (
            <button
              onClick={() => onPreview(lesson)}
              className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 hover:text-blue-600"
              title="Preview Lesson"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
          {onEdit && (
            <button
              onClick={() => onEdit(lesson)}
              className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 hover:text-primary-600"
              title="Edit Lesson"
            >
              <Edit className="h-4 w-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(lesson)}
              className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 hover:text-red-600"
              title="Delete Lesson"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}