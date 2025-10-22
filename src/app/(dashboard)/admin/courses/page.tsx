'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Filter, Download, Eye, Edit, Trash2, Users } from 'lucide-react'
import { DataTable, Column } from '@/components/admin/DataTable'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'
import { Modal } from '@/components/admin/Modal'

interface Course {
  id: string
  title: string
  category: string
  teacher: string
  price: number
  enrollments: number
  status: 'draft' | 'published' | 'archived'
  thumbnail?: string
  created_at: string
}

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Mathematics',
    category: 'Mathematics',
    teacher: 'Dr. Sarah Johnson',
    price: 99.99,
    enrollments: 245,
    status: 'published',
    created_at: '2024-01-15',
  },
  {
    id: '2',
    title: 'Advanced Physics',
    category: 'Science',
    teacher: 'Prof. Michael Brown',
    price: 149.99,
    enrollments: 156,
    status: 'published',
    created_at: '2024-01-10',
  },
  {
    id: '3',
    title: 'English Literature',
    category: 'Language Arts',
    teacher: 'Dr. Emily Davis',
    price: 89.99,
    enrollments: 189,
    status: 'draft',
    created_at: '2024-01-08',
  },
]

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [courseToDelete, setCourseToDelete] = useState<Course | null>(null)
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    teacher: '',
  })

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setCourses(mockCourses)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleDeleteCourse = (course: Course) => {
    setCourseToDelete(course)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (courseToDelete) {
      setCourses(courses.filter(c => c.id !== courseToDelete.id))
      setShowDeleteModal(false)
      setCourseToDelete(null)
    }
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      archived: 'bg-gray-100 text-gray-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status as keyof typeof colors]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const columns: Column<Course>[] = [
    {
      key: 'title',
      label: 'Course',
      sortable: true,
      render: (_, course) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <span className="text-sm font-medium text-primary-700">
              {course.title.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{course.title}</p>
            <p className="text-sm text-gray-500">{course.category}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'teacher',
      label: 'Teacher',
      sortable: true,
    },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      render: (price) => `$${price}`,
    },
    {
      key: 'enrollments',
      label: 'Enrollments',
      sortable: true,
      render: (enrollments) => (
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4 text-gray-400" />
          {enrollments}
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (status) => getStatusBadge(status),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, course) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/courses/${course.id}`}
            className="p-1 text-gray-400 hover:text-primary-600"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <Link
            href={`/admin/courses/${course.id}/edit`}
            className="p-1 text-gray-400 hover:text-primary-600"
          >
            <Edit className="h-4 w-4" />
          </Link>
          <button
            onClick={() => handleDeleteCourse(course)}
            className="p-1 text-gray-400 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  const bulkActions = [
    {
      label: 'Publish',
      onClick: (selectedCourses: Course[]) => {
        console.log('Publishing courses:', selectedCourses)
      },
    },
    {
      label: 'Archive',
      onClick: (selectedCourses: Course[]) => {
        console.log('Archiving courses:', selectedCourses)
      },
    },
    {
      label: 'Delete',
      onClick: (selectedCourses: Course[]) => {
        console.log('Deleting courses:', selectedCourses)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Courses' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="text-gray-600 mt-1">Manage all courses in your platform</p>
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
          <Link href="/admin/courses/new" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Add Course
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Categories</option>
              <option value="mathematics">Mathematics</option>
              <option value="science">Science</option>
              <option value="language-arts">Language Arts</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teacher
            </label>
            <select
              value={filters.teacher}
              onChange={(e) => setFilters({ ...filters, teacher: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Teachers</option>
              <option value="dr-sarah-johnson">Dr. Sarah Johnson</option>
              <option value="prof-michael-brown">Prof. Michael Brown</option>
              <option value="dr-emily-davis">Dr. Emily Davis</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="btn-outline w-full">
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        data={courses}
        columns={columns}
        loading={loading}
        bulkActions={bulkActions}
        pagination={{
          page: 1,
          limit: 10,
          total: courses.length,
          onPageChange: (page) => console.log('Page changed:', page),
        }}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Course"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete "{courseToDelete?.title}"? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="btn-outline"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}