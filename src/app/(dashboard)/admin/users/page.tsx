'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Filter, Download, Eye, Edit, Trash2, Mail, UserCheck, UserX } from 'lucide-react'
import { DataTable, Column } from '@/components/admin/DataTable'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'
import { Modal } from '@/components/admin/Modal'

interface User {
  id: string
  full_name: string
  email: string
  role: 'student' | 'teacher' | 'parent' | 'admin'
  status: 'active' | 'inactive' | 'pending'
  enrollments?: number
  courses?: number
  created_at: string
  last_login?: string
}

const mockUsers: User[] = [
  {
    id: '1',
    full_name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'student',
    status: 'active',
    enrollments: 3,
    created_at: '2024-01-15',
    last_login: '2024-01-20',
  },
  {
    id: '2',
    full_name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@example.com',
    role: 'teacher',
    status: 'active',
    courses: 5,
    created_at: '2024-01-10',
    last_login: '2024-01-19',
  },
  {
    id: '3',
    full_name: 'Mike Wilson',
    email: 'mike.wilson@example.com',
    role: 'parent',
    status: 'active',
    created_at: '2024-01-08',
    last_login: '2024-01-18',
  },
  {
    id: '4',
    full_name: 'Emily Davis',
    email: 'emily.davis@example.com',
    role: 'student',
    status: 'pending',
    enrollments: 0,
    created_at: '2024-01-20',
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState('all')
  const [filters, setFilters] = useState({
    role: '',
    status: '',
  })

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setUsers(mockUsers)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleDeleteUser = (user: User) => {
    setUserToDelete(user)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (userToDelete) {
      setUsers(users.filter(u => u.id !== userToDelete.id))
      setShowDeleteModal(false)
      setUserToDelete(null)
    }
  }

  const handleStatusChange = (userId: string, newStatus: 'active' | 'inactive') => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ))
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-red-100 text-red-800',
      pending: 'bg-yellow-100 text-yellow-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status as keyof typeof colors]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const getRoleBadge = (role: string) => {
    const colors = {
      admin: 'bg-purple-100 text-purple-800',
      teacher: 'bg-blue-100 text-blue-800',
      student: 'bg-green-100 text-green-800',
      parent: 'bg-orange-100 text-orange-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[role as keyof typeof colors]}`}>
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    )
  }

  const filteredUsers = users.filter(user => {
    if (activeTab !== 'all' && user.role !== activeTab) return false
    if (filters.role && user.role !== filters.role) return false
    if (filters.status && user.status !== filters.status) return false
    return true
  })

  const tabs = [
    { id: 'all', label: 'All Users', count: users.length },
    { id: 'student', label: 'Students', count: users.filter(u => u.role === 'student').length },
    { id: 'teacher', label: 'Teachers', count: users.filter(u => u.role === 'teacher').length },
    { id: 'parent', label: 'Parents', count: users.filter(u => u.role === 'parent').length },
  ]

  const columns: Column<User>[] = [
    {
      key: 'full_name',
      label: 'User',
      sortable: true,
      render: (_, user) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary-700">
              {user.full_name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{user.full_name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (role) => getRoleBadge(role),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (status) => getStatusBadge(status),
    },
    {
      key: 'enrollments',
      label: 'Activity',
      render: (_, user) => {
        if (user.role === 'student') {
          return `${user.enrollments || 0} enrollments`
        } else if (user.role === 'teacher') {
          return `${user.courses || 0} courses`
        }
        return '-'
      },
    },
    {
      key: 'last_login',
      label: 'Last Login',
      sortable: true,
      render: (lastLogin) => lastLogin ? new Date(lastLogin).toLocaleDateString() : 'Never',
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, user) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/users/${user.id}`}
            className="p-1 text-gray-400 hover:text-primary-600"
            title="View Profile"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <Link
            href={`/admin/users/${user.id}/edit`}
            className="p-1 text-gray-400 hover:text-primary-600"
            title="Edit User"
          >
            <Edit className="h-4 w-4" />
          </Link>
          <button
            onClick={() => {/* Send message */}}
            className="p-1 text-gray-400 hover:text-blue-600"
            title="Send Message"
          >
            <Mail className="h-4 w-4" />
          </button>
          {user.status === 'active' ? (
            <button
              onClick={() => handleStatusChange(user.id, 'inactive')}
              className="p-1 text-gray-400 hover:text-red-600"
              title="Deactivate"
            >
              <UserX className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => handleStatusChange(user.id, 'active')}
              className="p-1 text-gray-400 hover:text-green-600"
              title="Activate"
            >
              <UserCheck className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => handleDeleteUser(user)}
            className="p-1 text-gray-400 hover:text-red-600"
            title="Delete User"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  const bulkActions = [
    {
      label: 'Send Email',
      onClick: (selectedUsers: User[]) => {
        console.log('Sending email to users:', selectedUsers)
      },
    },
    {
      label: 'Activate',
      onClick: (selectedUsers: User[]) => {
        console.log('Activating users:', selectedUsers)
      },
    },
    {
      label: 'Deactivate',
      onClick: (selectedUsers: User[]) => {
        console.log('Deactivating users:', selectedUsers)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Users' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600 mt-1">Manage all users in your platform</p>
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
          <Link href="/admin/users/new" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Link>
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
              Role
            </label>
            <select
              value={filters.role}
              onChange={(e) => setFilters({ ...filters, role: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
              <option value="parent">Parent</option>
            </select>
          </div>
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
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={() => setFilters({ role: '', status: '' })}
              className="btn-outline w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        data={filteredUsers}
        columns={columns}
        loading={loading}
        bulkActions={bulkActions}
        pagination={{
          page: 1,
          limit: 10,
          total: filteredUsers.length,
          onPageChange: (page) => console.log('Page changed:', page),
        }}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete User"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete "{userToDelete?.full_name}"? This action cannot be undone.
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