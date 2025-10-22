'use client'

import { useState, useEffect } from 'react'
import { Users, Mail, Eye, Download, Filter, Search } from 'lucide-react'
import { DataTable, Column } from '@/components/admin/DataTable'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'
import { Modal } from '@/components/admin/Modal'

interface Student {
  id: string
  full_name: string
  email: string
  enrollments: Array<{
    course_title: string
    progress_percentage: number
    enrolled_at: string
    status: string
  }>
  total_enrollments: number
  average_progress: number
  last_active: string
  created_at: string
}

const mockStudents: Student[] = [
  {
    id: '1',
    full_name: 'John Doe',
    email: 'john.doe@example.com',
    enrollments: [
      {
        course_title: 'Introduction to Mathematics',
        progress_percentage: 75,
        enrolled_at: '2024-01-15',
        status: 'active'
      },
      {
        course_title: 'Advanced Physics',
        progress_percentage: 45,
        enrolled_at: '2024-01-10',
        status: 'active'
      }
    ],
    total_enrollments: 2,
    average_progress: 60,
    last_active: '2024-01-20T10:30:00Z',
    created_at: '2024-01-05',
  },
  {
    id: '2',
    full_name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    enrollments: [
      {
        course_title: 'Introduction to Mathematics',
        progress_percentage: 92,
        enrolled_at: '2024-01-12',
        status: 'active'
      }
    ],
    total_enrollments: 1,
    average_progress: 92,
    last_active: '2024-01-19T15:45:00Z',
    created_at: '2024-01-08',
  },
  {
    id: '3',
    full_name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    enrollments: [
      {
        course_title: 'Advanced Physics',
        progress_percentage: 28,
        enrolled_at: '2024-01-18',
        status: 'active'
      }
    ],
    total_enrollments: 1,
    average_progress: 28,
    last_active: '2024-01-18T09:15:00Z',
    created_at: '2024-01-15',
  },
]

export default function TeacherStudentsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [showStudentModal, setShowStudentModal] = useState(false)
  const [filters, setFilters] = useState({
    course: '',
    progress: '',
  })

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setStudents(mockStudents)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student)
    setShowStudentModal(true)
  }

  const handleSendMessage = (student: Student) => {
    // Navigate to messages with pre-filled recipient
    window.location.href = `/teacher/messages/new?to=${student.email}`
  }

  const getProgressBadge = (progress: number) => {
    if (progress >= 80) return 'bg-green-100 text-green-800'
    if (progress >= 50) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const columns: Column<Student>[] = [
    {
      key: 'full_name',
      label: 'Student',
      sortable: true,
      render: (_, student) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary-700">
              {student.full_name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{student.full_name}</p>
            <p className="text-sm text-gray-500">{student.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'total_enrollments',
      label: 'Courses',
      sortable: true,
      render: (enrollments, student) => (
        <div>
          <p className="font-medium text-gray-900">{enrollments} courses</p>
          <p className="text-sm text-gray-500">
            {student.enrollments.map(e => e.course_title).join(', ')}
          </p>
        </div>
      ),
    },
    {
      key: 'average_progress',
      label: 'Progress',
      sortable: true,
      render: (progress) => (
        <div className="flex items-center gap-2">
          <div className="w-16 bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getProgressBadge(progress)}`}>
            {progress}%
          </span>
        </div>
      ),
    },
    {
      key: 'last_active',
      label: 'Last Active',
      sortable: true,
      render: (lastActive) => (
        <span className="text-sm text-gray-600">
          {new Date(lastActive).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, student) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleViewStudent(student)}
            className="p-1 text-gray-400 hover:text-primary-600"
            title="View Profile"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleSendMessage(student)}
            className="p-1 text-gray-400 hover:text-blue-600"
            title="Send Message"
          >
            <Mail className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  const bulkActions = [
    {
      label: 'Send Message',
      onClick: (selectedStudents: Student[]) => {
        const emails = selectedStudents.map(s => s.email).join(',')
        window.location.href = `/teacher/messages/new?to=${emails}`
      },
    },
    {
      label: 'Export Data',
      onClick: (selectedStudents: Student[]) => {
        console.log('Exporting student data:', selectedStudents)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'My Students' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Students</h1>
          <p className="text-gray-600 mt-1">Students enrolled in your courses</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          <button className="btn-outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-50">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Students</p>
              <p className="text-2xl font-bold text-gray-900">
                {students.filter(s => s.average_progress > 0).length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-green-50">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(students.reduce((sum, s) => sum + s.average_progress, 0) / students.length)}%
              </p>
            </div>
            <div className="p-3 rounded-full bg-purple-50">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">At Risk</p>
              <p className="text-2xl font-bold text-gray-900">
                {students.filter(s => s.average_progress < 30).length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-red-50">
              <Users className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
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
              <option value="mathematics">Introduction to Mathematics</option>
              <option value="physics">Advanced Physics</option>
              <option value="chemistry">Chemistry Basics</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Progress
            </label>
            <select
              value={filters.progress}
              onChange={(e) => setFilters({ ...filters, progress: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Progress</option>
              <option value="high">High (80%+)</option>
              <option value="medium">Medium (50-79%)</option>
              <option value="low">Low (&lt;50%)</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={() => setFilters({ course: '', progress: '' })}
              className="btn-outline w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <DataTable
        data={students}
        columns={columns}
        loading={loading}
        bulkActions={bulkActions}
        pagination={{
          page: 1,
          limit: 10,
          total: students.length,
          onPageChange: (page) => console.log('Page changed:', page),
        }}
      />

      {/* Student Profile Modal */}
      <Modal
        isOpen={showStudentModal}
        onClose={() => setShowStudentModal(false)}
        title="Student Profile"
        size="lg"
      >
        {selectedStudent && (
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-medium text-primary-700">
                  {selectedStudent.full_name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{selectedStudent.full_name}</h3>
                <p className="text-gray-600">{selectedStudent.email}</p>
                <p className="text-sm text-gray-500">
                  Joined {new Date(selectedStudent.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Course Enrollments */}
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-3">Course Enrollments</h4>
              <div className="space-y-3">
                {selectedStudent.enrollments.map((enrollment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{enrollment.course_title}</p>
                      <p className="text-sm text-gray-500">
                        Enrolled {new Date(enrollment.enrolled_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${enrollment.progress_percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{enrollment.progress_percentage}%</span>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        enrollment.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {enrollment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => handleSendMessage(selectedStudent)}
                className="btn-outline"
              >
                <Mail className="h-4 w-4 mr-2" />
                Send Message
              </button>
              <button
                onClick={() => setShowStudentModal(false)}
                className="btn-primary"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}