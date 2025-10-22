'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Calendar,
  MessageSquare,
  CreditCard,
  FileText,
  Award,
  Bell,
  ArrowRight,
  User
} from 'lucide-react'
import { useUser } from '@/hooks/useUser'
import { StatCard } from '@/components/parent/StatCard'
import { ProgressChart } from '@/components/parent/ProgressChart'

interface Child {
  id: string
  full_name: string
  avatar_url?: string
  age?: number
  grade_level?: string
}

interface DashboardStats {
  enrolled_courses: number
  completed_courses: number
  overall_progress: number
  assignments_due: number
  average_score: number
  time_spent_hours: number
}

interface Activity {
  id: string
  type: 'grade_received' | 'assignment_submitted' | 'quiz_completed' | 'course_enrolled' | 'teacher_message'
  title: string
  description: string
  child_name: string
  course_title?: string
  created_at: string
  grade?: number
  max_grade?: number
}

interface Deadline {
  id: string
  title: string
  type: 'assignment' | 'quiz' | 'payment'
  child_name: string
  course_title?: string
  due_date: string
  status: 'pending' | 'completed' | 'overdue'
}

export default function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState<string>('')
  const [children, setChildren] = useState<Child[]>([])
  const [stats, setStats] = useState<DashboardStats>({
    enrolled_courses: 0,
    completed_courses: 0,
    overall_progress: 0,
    assignments_due: 0,
    average_score: 0,
    time_spent_hours: 0
  })
  const [activities, setActivities] = useState<Activity[]>([])
  const [deadlines, setDeadlines] = useState<Deadline[]>([])
  const [loading, setLoading] = useState(true)

  const { profile } = useUser()

  useEffect(() => {
    fetchChildren()
  }, [])

  useEffect(() => {
    if (selectedChild) {
      fetchDashboardData()
    }
  }, [selectedChild])

  const fetchChildren = async () => {
    try {
      const response = await fetch('/api/parent/children')
      if (response.ok) {
        const data = await response.json()
        setChildren(data.children || [])
        if (data.children?.length > 0) {
          setSelectedChild(data.children[0].id)
        }
      }
    } catch (error) {
      console.error('Error fetching children:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchDashboardData = async () => {
    if (!selectedChild) return
    
    try {
      const response = await fetch(`/api/parent/dashboard?childId=${selectedChild}`)
      if (response.ok) {
        const data = await response.json()
        setStats(data.stats || stats)
        setActivities(data.activities || [])
        setDeadlines(data.deadlines || [])
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'grade_received':
        return <Award className="h-4 w-4 text-yellow-600" />
      case 'assignment_submitted':
        return <FileText className="h-4 w-4 text-blue-600" />
      case 'quiz_completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'course_enrolled':
        return <BookOpen className="h-4 w-4 text-purple-600" />
      case 'teacher_message':
        return <MessageSquare className="h-4 w-4 text-orange-600" />
      default:
        return <Bell className="h-4 w-4 text-gray-600" />
    }
  }

  const getDeadlineColor = (dueDate: string, status: string) => {
    if (status === 'overdue') return 'text-red-600'
    if (status === 'completed') return 'text-green-600'
    
    const now = new Date()
    const due = new Date(dueDate)
    const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffDays <= 1) return 'text-orange-600'
    if (diffDays <= 3) return 'text-yellow-600'
    return 'text-gray-600'
  }

  const getTimeUntilDue = (dueDate: string) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'Overdue'
    if (diffDays === 0) return 'Due today'
    if (diffDays === 1) return 'Due tomorrow'
    return `${diffDays} days left`
  }

  const selectedChildData = children.find(child => child.id === selectedChild)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (children.length === 0) {
    return (
      <div className="text-center py-12">
        <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No children linked</h3>
        <p className="text-gray-600 mb-4">
          Link your child's account to start monitoring their academic progress
        </p>
        <Link href="/parent/children" className="btn-primary">
          Add Child Account
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome back, {profile?.full_name?.split(' ')[0] || 'Parent'}! 👋
            </h1>
            <p className="text-primary-100">
              {selectedChildData ? (
                <>Monitoring {selectedChildData.full_name}'s academic progress</>
              ) : (
                'Select a child to view their progress'
              )}
            </p>
          </div>
          {selectedChildData && (
            <div className="hidden md:flex items-center gap-3">
              {selectedChildData.avatar_url ? (
                <img
                  src={selectedChildData.avatar_url}
                  alt={selectedChildData.full_name}
                  className="h-16 w-16 rounded-full object-cover border-2 border-white"
                />
              ) : (
                <div className="h-16 w-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
              )}
              <div>
                <p className="font-semibold">{selectedChildData.full_name}</p>
                {selectedChildData.grade_level && (
                  <p className="text-primary-100">Grade {selectedChildData.grade_level}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Child Selector (Mobile) */}
      {children.length > 1 && (
        <div className="md:hidden bg-white rounded-lg shadow-soft border border-gray-200 p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Child</label>
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {children.map((child) => (
              <option key={child.id} value={child.id}>
                {child.full_name}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedChild && (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Enrolled Courses"
              value={stats.enrolled_courses}
              icon={BookOpen}
              color="blue"
              href={`/parent/children/${selectedChild}`}
            />
            <StatCard
              title="Completed Courses"
              value={stats.completed_courses}
              icon={CheckCircle}
              color="green"
              href="/parent/reports"
            />
            <StatCard
              title="Overall Progress"
              value={`${stats.overall_progress}%`}
              icon={TrendingUp}
              color="purple"
              href="/parent/reports"
            />
            <StatCard
              title="Assignments Due"
              value={stats.assignments_due}
              icon={Clock}
              color="orange"
              href="/parent/reports"
            />
          </div>

          {/* Performance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Performance Overview</h2>
                  <Link
                    href="/parent/reports"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                  >
                    View Full Report
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{stats.average_score}%</div>
                    <div className="text-sm text-gray-600">Average Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{stats.time_spent_hours}h</div>
                    <div className="text-sm text-gray-600">Time Spent Learning</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{stats.overall_progress}%</div>
                    <div className="text-sm text-gray-600">Overall Progress</div>
                  </div>
                </div>

                <ProgressChart childId={selectedChild} />
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link
                    href="/parent/reports"
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">View Full Report</p>
                      <p className="text-sm text-gray-600">Detailed progress analysis</p>
                    </div>
                  </Link>
                  
                  <Link
                    href="/parent/messages"
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="p-2 bg-green-100 rounded-lg">
                      <MessageSquare className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Message Teachers</p>
                      <p className="text-sm text-gray-600">Communicate with instructors</p>
                    </div>
                  </Link>
                  
                  <Link
                    href="/parent/payments"
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <CreditCard className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Manage Payments</p>
                      <p className="text-sm text-gray-600">View invoices and payments</p>
                    </div>
                  </Link>
                  
                  <Link
                    href="/parent/calendar"
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Calendar className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">View Calendar</p>
                      <p className="text-sm text-gray-600">Upcoming deadlines</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
                <Link
                  href="/parent/notifications"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-4">
                {activities.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      {activity.course_title && (
                        <p className="text-xs text-gray-500">{activity.course_title}</p>
                      )}
                      {activity.grade && activity.max_grade && (
                        <p className="text-xs text-green-600 font-medium">
                          Score: {activity.grade}/{activity.max_grade}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(activity.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}

                {activities.length === 0 && (
                  <div className="text-center py-6">
                    <Bell className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">No recent activity</p>
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
                <Link
                  href="/parent/calendar"
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  View Calendar
                </Link>
              </div>

              <div className="space-y-4">
                {deadlines.slice(0, 5).map((deadline) => (
                  <div key={deadline.id} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      deadline.type === 'assignment' ? 'bg-blue-100' : 
                      deadline.type === 'quiz' ? 'bg-purple-100' : 'bg-orange-100'
                    }`}>
                      {deadline.type === 'assignment' && <FileText className="h-4 w-4 text-blue-600" />}
                      {deadline.type === 'quiz' && <CheckCircle className="h-4 w-4 text-purple-600" />}
                      {deadline.type === 'payment' && <CreditCard className="h-4 w-4 text-orange-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{deadline.title}</p>
                      {deadline.course_title && (
                        <p className="text-sm text-gray-600 truncate">{deadline.course_title}</p>
                      )}
                      <p className={`text-sm font-medium ${getDeadlineColor(deadline.due_date, deadline.status)}`}>
                        {getTimeUntilDue(deadline.due_date)}
                      </p>
                    </div>
                  </div>
                ))}

                {deadlines.length === 0 && (
                  <div className="text-center py-6">
                    <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">No upcoming deadlines</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}