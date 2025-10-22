'use client'

import Link from 'next/link'
import { Star, BookOpen, Users } from 'lucide-react'

interface InstructorCardProps {
  instructor: {
    id: string
    name: string
    title: string
    avatar: string
    specialization: string
    courses: number
    rating: number
    students?: number
    bio?: string
  }
}

export function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <Link href={`/instructors/${instructor.id}`}>
      <div className="bg-white rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 overflow-hidden group">
        {/* Instructor Image */}
        <div className="relative aspect-square overflow-hidden">
          {instructor.avatar ? (
            <img
              src={instructor.avatar}
              alt={instructor.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
              <span className="text-4xl font-bold text-primary-600">
                {instructor.name.charAt(0)}
              </span>
            </div>
          )}
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-sm font-medium">View Profile</p>
            </div>
          </div>
        </div>

        {/* Instructor Info */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
            {instructor.name}
          </h3>
          <p className="text-sm text-primary-600 font-medium mb-2">{instructor.title}</p>
          <p className="text-sm text-gray-600 mb-4">{instructor.specialization}</p>

          {/* Stats */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-gray-600">
                <BookOpen className="h-4 w-4" />
                <span>{instructor.courses} courses</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="font-medium text-gray-700">{instructor.rating}</span>
              </div>
            </div>
            
            {instructor.students && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>{instructor.students.toLocaleString()} students</span>
              </div>
            )}
          </div>

          {/* Bio Preview */}
          {instructor.bio && (
            <p className="text-sm text-gray-600 mt-3 line-clamp-2">
              {instructor.bio}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}