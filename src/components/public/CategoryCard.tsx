'use client'

import Link from 'next/link'

interface CategoryCardProps {
  category: {
    id: string
    name: string
    icon: string
    courseCount: number
    description?: string
  }
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/courses?category=${category.name.toLowerCase()}`}>
      <div className="bg-white rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 p-6 text-center group cursor-pointer">
        {/* Icon */}
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {category.icon}
        </div>
        
        {/* Category Name */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {category.name}
        </h3>
        
        {/* Course Count */}
        <p className="text-sm text-gray-600">
          {category.courseCount} course{category.courseCount !== 1 ? 's' : ''}
        </p>
        
        {/* Description */}
        {category.description && (
          <p className="text-xs text-gray-500 mt-2 line-clamp-2">
            {category.description}
          </p>
        )}
      </div>
    </Link>
  )
}