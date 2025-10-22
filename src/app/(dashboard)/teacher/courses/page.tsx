'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Grid, List, Filter, Search, BookOpen, Users } from 'lucide-react'
import { CourseCard } from '@/components/teacher/CourseCard'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'
import type { CourseWithDetails } from '@/types'

// Mock data - replace with real API calls
const mockCourses: CourseWithDetails[] = [
  {
    id: '1',
    title: 'Introduction to Mathematics',
    slug: 'intro-mathematics',
    description: 'Learn the fundamentals of mathematics including algebra, geometry, and basic calculus.',
    thumbnail_url: '',
    price: 99.99,
    discount_price: null,
    duration_weeks: 8,
    level: 'beginner',
    category_id: '1',
    teacher_id: 'teacher-1',
    status: 'published',
    is_featured: true,
    enrollment_count: 45,
    rating: 4.8,
    created_at: '2024-01-15',
    updated_at: '2024-01-20',
    category: { id: '1', name: 'Mathematics', slug: 'mathematics', description: '', icon: '', created_at: '' },
    teacher: { 
      id: 'teacher-1', 
      full_name: 'Dr. Sarah Johnson', 
      role: 'teacher' as const, 
      avatar_url: null,
      phone: null,
      date_of_birth: null,
      address: null,
      city: null,
      country: null,
      bio: null,
      created_at: '', 
      updated_at: '' 
    },
  },
  {
    id: '2',
    title: 'Advanced Physics',
    slug: 'advanced-physics',
    description: 'Deep dive into advanced physics concepts including quantum mechanics and relativity.',
    thumbnail_url: '',
    price: 149.99,
    discount_price: 129.99,
    duration_weeks: 12,
    level: 'advanced',
    category_id: '2',
    teacher_id: 'teacher-1',
    status: 'published',
    is_featured: false,
    enrollment_count: 28,
    rating: 4.9,
    created_at: '2024-01-10',
    updated_at: '2024-01-18',
    category: { id: '2', name: 'Science', slug: 'science', description: '', icon: '', created_at: '' },
    teacher: { 
      id: 'teacher-1', 
      full_name: 'Dr. Sarah Johnson', 
      role: 'teacher' as const, 
      avatar_url: null,
      phone: null,
      date_of_birth: null,
      address: null,
      city: null,
      country: null,
      bio: null,
      created_at: '', 
      updated_at: '' 
    },
  },
  {
    id: '3',
    title: 'Chemistry Basics',
    slug: 'chemistry-basics',
    description: 'Introduction to chemistry concepts and laboratory techniques.',
    thumbnail_url: '',
    price: 89.99,
    discount_price: null,
    duration_weeks: 6,
    level: 'beginner',
    category_id: '2',
    teacher_id: 'teacher-1',
    status: 'draft',
    is_featured: false,
    enrollment_count: 0,
    rating: null,
    created_at: '2024-01-20',
    updated_at: '2024-01-20',
    category: { id: '2', name: 'Science', slug: 'science', description: '', icon: '', created_at: '' },
    teacher: { 
      id: 'teacher-1', 
      full_name: 'Dr. Sarah Johnson', 
      role: 'teacher' as const, 
      avatar_url: null,
      phone: null,
      date_of_birth: null,
      address: null,
      city: null,
      country: null,
      bio: null,
      created_at: '', 
      updated_at: '' 
    },
  },
]

export default function TeacherCoursesPage() {
  const [courses, setCourses] = useState<CourseWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    level: '',
  })

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setCourses(mockCourses)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !filters.status || course.status === filters.status
    const matchesCategory = !filters.category || course.category?.slug === filters.category
    const matchesLevel = !filters.level || course.level === filters.level

    return matchesSearch && matchesStatus && matchesCategory && matchesLevel
  })

  const stats = {
    total: courses.length,
    published: courses.filter(c => c.status === 'published').length,
    draft: courses.filter(c => c.status === 'draft').length,
    totalStudents: courses.reduce((sum, c) => sum + (c.enrollment_count || 0), 0),
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-32 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'My Courses' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-600 mt-1">Manage and track your courses</p>
        </div>
        <Link href="/teacher/courses/new" className="mt-4 sm:mt-0 btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Create New Course
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Courses</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-50">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Published</p>
              <p className="text-2xl font-bold text-gray-900">{stats.published}</p>
            </div>
            <div className="p-3 rounded-full bg-green-50">
              <BookOpen className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Drafts</p>
              <p className="text-2xl font-bold text-gray-900">{stats.draft}</p>
            </div>
            <div className="p-3 rounded-full bg-yellow-50">
              <BookOpen className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
            </div>
            <div className="p-3 rounded-full bg-purple-50">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4">
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>

            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Categories</option>
              <option value="mathematics">Mathematics</option>
              <option value="science">Science</option>
              <option value="language-arts">Language Arts</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-50 text-primary-600' : 'text-gray-400'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-50 text-primary-600' : 'text-gray-400'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid/List */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600 mb-6">
            {searchQuery || Object.values(filters).some(f => f) 
              ? 'Try adjusting your search or filters'
              : 'Get started by creating your first course'
            }
          </p>
          <Link href="/teacher/courses/new" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Course
          </Link>
        </div>
      ) : (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          : 'space-y-4'
        }>
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}