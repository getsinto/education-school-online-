'use client'

import { useState, useEffect } from 'react'
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List,
  BookOpen,
  CheckCircle,
  Clock
} from 'lucide-react'
import { CourseCard } from '@/components/student/CourseCard'

interface Course {
  id: string
  title: string
  instructor: string
  thumbnail?: string
  progress: number
  rating?: number
  duration?: string
  level?: 'Beginner' | 'Intermediate' | 'Advanced'
  last_accessed?: string
  status: 'not_started' | 'in_progress' | 'completed'
  category: string
  enrollment_date: string
}

type TabType = 'in_progress' | 'completed' | 'all'
type ViewMode = 'grid' | 'list'
type SortOption = 'recent' | 'oldest' | 'name' | 'progress'

export default function MyCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([])
  const [activeTab, setActiveTab] = useState<TabType>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [loading, setLoading] = useState(true)

  const categories = ['all', 'Programming', 'Mathematics', 'Science', 'Languages', 'Business']

  useEffect(() => {
    fetchCourses()
  }, [])

  useEffect(() => {
    filterAndSortCourses()
  }, [courses, activeTab, searchTerm, categoryFilter, sortBy])

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/student/courses')
      if (response.ok) {
        const data = await response.json()
        setCourses(data.courses || [])
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortCourses = () => {
    let filtered = [...courses]

    // Filter by tab
    if (activeTab === 'in_progress') {
      filtered = filtered.filter(course => course.status === 'in_progress' || course.status === 'not_started')
    } else if (activeTab === 'completed') {
      filtered = filtered.filter(course => course.status === 'completed')
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(course => course.category === categoryFilter)
    }

    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.last_accessed || b.enrollment_date).getTime() - 
                 new Date(a.last_accessed || a.enrollment_date).getTime()
        case 'oldest':
          return new Date(a.enrollment_date).getTime() - new Date(b.enrollment_date).getTime()
        case 'name':
          return a.title.localeCompare(b.title)
        case 'progress':
          return b.progress - a.progress
        default:
          return 0
      }
    })

    setFilteredCourses(filtered)
  }

  const getTabCounts = () => {
    return {
      all: courses.length,
      in_progress: courses.filter(c => c.status === 'in_progress' || c.status === 'not_started').length,
      completed: courses.filter(c => c.status === 'completed').length
    }
  }

  const tabCounts = getTabCounts()

  const tabs = [
    { id: 'all' as TabType, name: 'All Courses', count: tabCounts.all, icon: BookOpen },
    { id: 'in_progress' as TabType, name: 'In Progress', count: tabCounts.in_progress, icon: Clock },
    { id: 'completed' as TabType, name: 'Completed', count: tabCounts.completed, icon: CheckCircle }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-32 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-600 mt-1">Continue your learning journey</p>
        </div>
        <div className="flex items-center gap-2 mt-4 sm:mt-0">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.name}
              <span className={`px-2 py-1 text-xs rounded-full ${
                activeTab === tab.id ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="recent">Recently Accessed</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name A-Z</option>
              <option value="progress">Progress</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              variant="enrolled"
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-200">
            {filteredCourses.map((course) => (
              <div key={course.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <img
                    src={course.thumbnail || '/placeholder-course.jpg'}
                    alt={course.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                    <p className="text-sm text-gray-600">by {course.instructor}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{course.progress}%</span>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        course.status === 'completed' ? 'bg-green-100 text-green-800' :
                        course.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {course.status === 'completed' ? 'Completed' :
                         course.status === 'in_progress' ? 'In Progress' : 'Not Started'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="btn-outline">Details</button>
                    <button className="btn-primary">Continue</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || categoryFilter !== 'all' ? 'No courses found' : 'No courses enrolled'}
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || categoryFilter !== 'all' 
              ? 'Try adjusting your search or filters' 
              : 'Start your learning journey by enrolling in a course'
            }
          </p>
          {!searchTerm && categoryFilter === 'all' && (
            <button className="btn-primary">
              Browse Courses
            </button>
          )}
        </div>
      )}
    </div>
  )
}