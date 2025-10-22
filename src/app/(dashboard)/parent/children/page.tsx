'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Plus, 
  Search, 
  User,
  UserPlus,
  AlertCircle
} from 'lucide-react'
import { ChildCard } from '@/components/parent/ChildCard'

interface Child {
  id: string
  full_name: string
  avatar_url?: string
  age?: number
  grade_level?: string
  enrolled_courses_count: number
  overall_progress: number
  last_active?: string
  status: 'active' | 'inactive'
  verification_status: 'verified' | 'pending' | 'rejected'
}

export default function MyChildrenPage() {
  const [children, setChildren] = useState<Child[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddChild, setShowAddChild] = useState(false)
  const [linkForm, setLinkForm] = useState({
    student_email: '',
    relationship: 'parent',
    verification_code: ''
  })
  const [linkStep, setLinkStep] = useState<'email' | 'verification'>('email')

  useEffect(() => {
    fetchChildren()
  }, [])

  const fetchChildren = async () => {
    try {
      const response = await fetch('/api/parent/children')
      if (response.ok) {
        const data = await response.json()
        setChildren(data.children || [])
      }
    } catch (error) {
      console.error('Error fetching children:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredChildren = children.filter(child =>
    child.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleLinkChild = async () => {
    try {
      if (linkStep === 'email') {
        // Send verification code
        const response = await fetch('/api/parent/children/link', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            student_email: linkForm.student_email,
            relationship: linkForm.relationship
          })
        })

        if (response.ok) {
          setLinkStep('verification')
        } else {
          const error = await response.json()
          alert(error.message || 'Failed to send verification code')
        }
      } else {
        // Verify and link
        const response = await fetch('/api/parent/children/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            student_email: linkForm.student_email,
            verification_code: linkForm.verification_code,
            relationship: linkForm.relationship
          })
        })

        if (response.ok) {
          setShowAddChild(false)
          setLinkForm({ student_email: '', relationship: 'parent', verification_code: '' })
          setLinkStep('email')
          fetchChildren()
        } else {
          const error = await response.json()
          alert(error.message || 'Failed to verify and link child')
        }
      }
    } catch (error) {
      console.error('Error linking child:', error)
      alert('An error occurred. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Children</h1>
          <p className="text-gray-600 mt-1">Manage and monitor your children's accounts</p>
        </div>
        <button
          onClick={() => setShowAddChild(true)}
          className="btn-primary mt-4 sm:mt-0 flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Child
        </button>
      </div>

      {/* Search */}
      {children.length > 0 && (
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search children..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Children Grid */}
      {filteredChildren.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChildren.map((child) => (
            <ChildCard key={child.id} child={child} />
          ))}
        </div>
      ) : children.length > 0 ? (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No children found</h3>
          <p className="text-gray-600">Try adjusting your search term</p>
        </div>
      ) : (
        <div className="text-center py-12">
          <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No children linked</h3>
          <p className="text-gray-600 mb-4">
            Link your child's student account to start monitoring their progress
          </p>
          <button
            onClick={() => setShowAddChild(true)}
            className="btn-primary flex items-center gap-2 mx-auto"
          >
            <UserPlus className="h-4 w-4" />
            Add Child Account
          </button>
        </div>
      )}

      {/* Add Child Modal */}
      {showAddChild && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {linkStep === 'email' ? 'Link Child Account' : 'Verify Account'}
                </h3>
                <button
                  onClick={() => {
                    setShowAddChild(false)
                    setLinkStep('email')
                    setLinkForm({ student_email: '', relationship: 'parent', verification_code: '' })
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              {linkStep === 'email' ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">How it works</p>
                        <p className="text-sm text-blue-700 mt-1">
                          Enter your child's student email. We'll send them a verification code to confirm the link.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Student Email Address
                    </label>
                    <input
                      type="email"
                      value={linkForm.student_email}
                      onChange={(e) => setLinkForm(prev => ({ ...prev, student_email: e.target.value }))}
                      placeholder="student@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Relationship
                    </label>
                    <select
                      value={linkForm.relationship}
                      onChange={(e) => setLinkForm(prev => ({ ...prev, relationship: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="parent">Parent</option>
                      <option value="guardian">Guardian</option>
                      <option value="relative">Relative</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-green-900">Verification code sent</p>
                        <p className="text-sm text-green-700 mt-1">
                          We've sent a verification code to {linkForm.student_email}. Ask your child to check their email and provide the code.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Verification Code
                    </label>
                    <input
                      type="text"
                      value={linkForm.verification_code}
                      onChange={(e) => setLinkForm(prev => ({ ...prev, verification_code: e.target.value }))}
                      placeholder="Enter 6-digit code"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      maxLength={6}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowAddChild(false)
                  setLinkStep('email')
                  setLinkForm({ student_email: '', relationship: 'parent', verification_code: '' })
                }}
                className="btn-outline"
              >
                Cancel
              </button>
              {linkStep === 'verification' && (
                <button
                  onClick={() => setLinkStep('email')}
                  className="btn-outline"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleLinkChild}
                disabled={
                  (linkStep === 'email' && !linkForm.student_email) ||
                  (linkStep === 'verification' && !linkForm.verification_code)
                }
                className="btn-primary"
              >
                {linkStep === 'email' ? 'Send Code' : 'Verify & Link'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}