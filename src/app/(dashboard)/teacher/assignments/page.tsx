'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Filter, Clock, CheckCircle, AlertCircle, FileText } from 'lucide-react'
import { DataTable, Column } from '@/components/admin/DataTable'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'

interface Assignment {
  id: string
  title: string
  course_title: string
  course_id: string
  due_date: string | null
  total_marks: number
  total_submissions: number
  pending_grading: number
  graded: number
  overdue: number
  created_at: string
}

const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Algebra Problem Set 1',
    course_title: 'Introduction to Mathematics',
    course_id: '1',
    due_date: '2024-01-25T23:59:00Z',
    total_marks: 100,
    total_submissions: 35,
    pending_grading: 12,
    graded: 23,
    overdue: 0,
    created_at: '2024-01-15',
  },
  {
    id: '2',
    title: 'Physics Lab Report',
    course_title: 'Advanced Physics',
    course_id: '2',
    due_date: '2024-01-22T23:59:00Z',
    total_marks: 150,
    total_submissions: 18,
    pending_grading: 5,
    graded: 13,
    overdue: 2,
    created_at: '2024-01-10',
  },
  {
    id: '3',
    title: 'Chemical Equations Worksheet',
    course_title: 'Chemistry Basics',
    course_id: '3',
    due_date: '2024-01-30T23:59:00Z',
    total_marks: 75,
    total_submissions: 8,
    pending_grading: 8,
    graded: 0,
    overdue: 0,
    created_at: '2024-01-20',
  },
]

export default function TeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [filters, setFilters] = useState({
    course: '',
    status: '',
  })

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setAssignments(mockAssignments)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getStatusInfo = (assignment: Assignment) => {
    const now = new Date()
    const dueDate = assignment.due_date ? new Date(assignment.due_date) : null
    
    if (dueDate && now > dueDate) {
      return {
        status: 'overdue',
        color: 'text-red-600',
        icon: AlertCircle,
        text: 'Overdue'
      }
    } else if (assignment.pending_grading > 0) {
      return {
        status: 'pending',
        color: 'text-orange-600',
        icon: Clock,
        text: `${assignment.pending_grading} pending`
      }
    } else if (assignment.total_submissions > 0) {
      return {
        status: 'graded',
        color: 'text-green-600',
        icon: CheckCircle,
        text: 'All graded'
      }
    } else {
      return {
        status: 'no_submissions',
        color: 'text-gray-600',
        icon: FileText,
        text: 'No submissions'
      }
    }
  }

  const filteredAssignments = assignments.filter(assignment => {
    const statusInfo = getStatusInfo(assignment)
    
    if (activeTab === 'pending' && statusInfo.status !== 'pending') return false
    if (activeTab === 'graded' && statusInfo.status !== 'graded') return false
    if (activeTab === 'overdue' && statusInfo.status !== 'overdue') return false
    
    if (filters.course && assignment.course_id !== filters.course) return false
    
    return true
  })

  const tabs = [
    { 
      id: 'all', 
      label: 'All Assignments', 
      count: assignments.length 
    },
    { 
      id: 'pending', 
      label: 'Pending Grading', 
      count: assignments.filter(a => a.pending_grading > 0).length 
    },
    { 
      id: 'graded', 
      label: 'Graded', 
      count: assignments.filter(a => a.pending_grading === 0 && a.total_submissions > 0).length 
    },
    { 
      id: 'overdue', 
      label: 'Overdue', 
      count: assignments.filter(a => {
        const dueDate = a.due_date ? new Date(a.due_date) : null
        return dueDate && new Date() > dueDate
      }).length 
    },
  ]

  const columns: Column<Assignment>[] = [
    {
      key: 'title',
      label: 'Assignment',
      sortable: true,
      render: (_, assignment) => (
        <div>
          <p className="font-medium text-gray-900">{assignment.title}</p>
          <p className="text-sm text-gray-500">{assignment.course_title}</p>
        </div>
      ),
    },
    {
      key: 'due_date',
      label: 'Due Date',
      sortable: true,
      render: (dueDate) => dueDate ? (
        <div>
          <p className="text-sm text-gray-900">
            {new Date(dueDate).toLocaleDateString()}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(dueDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      ) : (
        <span className="text-gray-400">No due date</span>
      ),
    },
    {
      key: 'total_marks',
      label: 'Total Marks',
      sortable: true,
    },
    {
      key: 'submissions',
      label: 'Submissions',
      render: (_, assignment) => (
        <div className="text-sm">
          <p className="text-gray-900">{assignment.total_submissions} total</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-green-600">{assignment.graded} graded</span>
            {assignment.pending_grading > 0 && (
              <span className="text-orange-600">{assignment.pending_grading} pending</span>
            )}
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (_, assignment) => {
        const statusInfo = getStatusInfo(assignment)
        const Icon = statusInfo.icon
        return (
          <div className={`flex items-center gap-1 ${statusInfo.color}`}>
            <Icon className="h-4 w-4" />
            <span className="text-sm font-medium">{statusInfo.text}</span>
          </div>
        )
      },
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, assignment) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/teacher/assignments/${assignment.id}`}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            View
          </Link>
          <Link
            href={`/teacher/assignments/${assignment.id}/edit`}
            className="text-sm text-gray-600 hover:text-gray-700"
          >
            Edit
          </Link>
          {assignment.pending_grading > 0 && (
            <Link
              href={`/teacher/assignments/${assignment.id}/grade`}
              className="text-sm text-orange-600 hover:text-orange-700 font-medium"
            >
              Grade ({assignment.pending_grading})
            </Link>
          )}
        </div>
      ),
    },
  ]

  const stats = {
    total: assignments.length,
    pending: assignments.reduce((sum, a) => sum + a.pending_grading, 0),
    overdue: assignments.filter(a => {
      const dueDate = a.due_date ? new Date(a.due_date) : null
      return dueDate && new Date() > dueDate
    }).length,
    totalSubmissions: assignments.reduce((sum, a) => sum + a.total_submissions, 0),
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Assignments' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
          <p className="text-gray-600 mt-1">Manage assignments and grade submissions</p>
        </div>
        <Link href="/teacher/assignments/new" className="mt-4 sm:mt-0 btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Create Assignment
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assignments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-50">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Grading</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
            </div>
            <div className="p-3 rounded-full bg-orange-50">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-gray-900">{stats.overdue}</p>
            </div>
            <div className="p-3 rounded-full bg-red-50">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Submissions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalSubmissions}</p>
            </div>
            <div className="p-3 rounded-full bg-green-50">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2.5 rounded-full text-xs">
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course
            </label>
            <select
              value={filters.course}
              onChange={(e) => setFilters({ ...filters, course: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Courses</option>
              <option value="1">Introduction to Mathematics</option>
              <option value="2">Advanced Physics</option>
              <option value="3">Chemistry Basics</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500">
              <option value="">All Dates</option>
              <option value="today">Due Today</option>
              <option value="week">Due This Week</option>
              <option value="month">Due This Month</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={() => setFilters({ course: '', status: '' })}
              className="btn-outline w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Assignments Table */}
      <DataTable
        data={filteredAssignments}
        columns={columns}
        loading={loading}
        pagination={{
          page: 1,
          limit: 10,
          total: filteredAssignments.length,
          onPageChange: (page) => console.log('Page changed:', page),
        }}
      />
    </div>
  )
}