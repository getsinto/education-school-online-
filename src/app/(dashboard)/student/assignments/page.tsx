'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Calendar,
  Search,
  Filter
} from 'lucide-react'
import { AssignmentCard } from '@/components/student/AssignmentCard'

interface Assignment {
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

type TabType = 'pending' | 'submitted' | 'graded' | 'overdue'

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [filteredAssignments, setFilteredAssignments] = useState<Assignment[]>([])
  const [activeTab, setActiveTab] = useState<TabType>('pending')
  const [searchTerm, setSearchTerm] = useState('')
  const [courseFilter, setCourseFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  const courses = Array.from(new Set(assignments.map(a => a.course.title)))

  useEffect(() => {
    fetchAssignments()
  }, [])

  useEffect(() => {
    filterAssignments()
  }, [assignments, activeTab, searchTerm, courseFilter])

  const fetchAssignments = async () => {
    try {
      const response = await fetch('/api/student/assignments')
      if (response.ok) {
        const data = await response.json()
        setAssignments(data.assignments || [])
      }
    } catch (error) {
      console.error('Error fetching assignments:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterAssignments = () => {
    let filtered = [...assignments]

    // Filter by tab
    filtered = filtered.filter(assignment => assignment.status === activeTab)

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(assignment =>
        assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        assignment.course.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by course
    if (courseFilter !== 'all') {
      filtered = filtered.filter(assignment => assignment.course.title === courseFilter)
    }

    // Sort by due date
    filtered.sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())

    setFilteredAssignments(filtered)
  }

  const getTabCounts = () => {
    return {
      pending: assignments.filter(a => a.status === 'pending').length,
      submitted: assignments.filter(a => a.status === 'submitted').length,
      graded: assignments.filter(a => a.status === 'graded').length,
      overdue: assignments.filter(a => a.status === 'overdue').length
    }
  }

  const tabCounts = getTabCounts()

  const tabs = [
    { id: 'pending' as TabType, name: 'Pending', count: tabCounts.pending, icon: Clock, color: 'text-orange-600' },
    { id: 'submitted' as TabType, name: 'Submitted', count: tabCounts.submitted, icon: FileText, color: 'text-blue-600' },
    { id: 'graded' as TabType, name: 'Graded', count: tabCounts.graded, icon: CheckCircle, color: 'text-green-600' },
    { id: 'overdue' as TabType, name: 'Overdue', count: tabCounts.overdue, icon: AlertTriangle, color: 'text-red-600' }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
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
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
        <p className="text-gray-600 mt-1">Manage your course assignments and submissions</p>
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
              <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-primary-600' : tab.color}`} />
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Courses</option>
              {courses.map(course => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment) => (
          <AssignmentCard
            key={assignment.id}
            assignment={assignment}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredAssignments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || courseFilter !== 'all' 
              ? 'No assignments found' 
              : `No ${activeTab} assignments`
            }
          </h3>
          <p className="text-gray-600">
            {searchTerm || courseFilter !== 'all' 
              ? 'Try adjusting your search or filters' 
              : `You don't have any ${activeTab} assignments at the moment`
            }
          </p>
        </div>
      )}
    </div>
  )
}