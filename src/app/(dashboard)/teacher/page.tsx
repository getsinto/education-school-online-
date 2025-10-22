'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Users, 
  BookOpen, 
  FileText, 
  Star,
  Plus,
  Eye,
  Clock,
  TrendingUp
} from 'lucide-react'
import { StatCard } from '@/components/teacher/StatCard'
import { ChartCard } from '@/components/admin/ChartCard'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'
import { useUser } from '@/hooks/useUser'

// Mock data - replace with real API calls
const mockStats = {
  totalStudents: { value: 156, change: { value: 12, type: 'increase' as const } },
  activeCourses: { value: 8, change: { value: 2, type: 'increase' as const } },
  pendingSubmissions: { value: 23, change: { value: 5, type: 'decrease' as const } },
  averageRating: { value: '4.8', change: { value: 3, type: 'increase' as const } },
}

const coursePerformanceData = [
  { name: 'Mathematics', students: 45, completion: 87 },
  { name: 'Physics', students: 38, completion: 92 },
  { name: 'Chemistry', students: 32, completion: 78 },
  { name: 'Biology', students: 41, completion: 85 },
]

const recentActivities = [
  {
    id: 1,
    type: 'submission',
    message: 'John Doe submitted Assignment 3 in Mathematics',
    time: '5 minutes ago',
    course: 'Mathematics'
  },
  {
    id: 2,
    type: 'enrollment',
    message: 'Sarah Wilson enrolled in Physics Course',
    time: '15 minutes ago',
    course: 'Physics'
  },
  {
    id: 3,
    type: 'quiz',
    message: 'Mike Johnson completed Quiz 2 in Chemistry',
    time: '1 hour ago',
    course: 'Chemistry'
  },
  {
    id: 4,
    type: 'message',
    message: 'New message from Emily Davis',
    time: '2 hours ago',
    course: null
  },
]

const upcomingDeadlines = [
  {
    id: 1,
    title: 'Physics Assignment 4',
    course: 'Advanced Physics',
    dueDate: '2024-01-25',
    submissions: 12,
    total: 38
  },
  {
    id: 2,
    title: 'Mathematics Quiz 3',
    course: 'Introduction to Mathematics',
    dueDate: '2024-01-27',
    submissions: 0,
    total: 45
  },
  {
    id: 3,
    title: 'Chemistry Lab Report',
    course: 'Organic Chemistry',
    dueDate: '2024-01-30',
    submissions: 8,
    total: 32
  },
]

export default function TeacherDashboard() {
  const [loading, setLoading] = useState(true)
  const { profile } = useUser()

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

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

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Dashboard' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {profile?.full_name || 'Teacher'}!
          </h1>
          <p className="text-gray-600 mt-1">Here's what's happening with your courses today.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <Link href="/teacher/courses" className="btn-outline">
            <Eye className="h-4 w-4 mr-2" />
            View All Courses
          </Link>
          <Link href="/teacher/courses/new" className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Create Course
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={mockStats.totalStudents.value}
          change={mockStats.totalStudents.change}
          icon={Users}
          color="blue"
          onClick={() => window.location.href = '/teacher/students'}
        />
        <StatCard
          title="Active Courses"
          value={mockStats.activeCourses.value}
          change={mockStats.activeCourses.change}
          icon={BookOpen}
          color="green"
          onClick={() => window.location.href = '/teacher/courses'}
        />
        <StatCard
          title="Pending Submissions"
          value={mockStats.pendingSubmissions.value}
          change={mockStats.pendingSubmissions.change}
          icon={FileText}
          color="orange"
          onClick={() => window.location.href = '/teacher/assignments'}
        />
        <StatCard
          title="Average Rating"
          value={mockStats.averageRating.value}
          change={mockStats.averageRating.change}
          icon={Star}
          color="purple"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/teacher/courses/new"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <BookOpen className="h-8 w-8 text-primary-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900">Create Course</p>
          </Link>
          <Link
            href="/teacher/assignments/new"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <FileText className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900">Create Assignment</p>
          </Link>
          <Link
            href="/teacher/quizzes/new"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900">Create Quiz</p>
          </Link>
          <Link
            href="/teacher/students"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
          >
            <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900">View Students</p>
          </Link>
        </div>
      </div>

      {/* Charts and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Performance */}
        <ChartCard
          title="Course Performance"
          subtitle="Student enrollment and completion rates"
          type="bar"
          data={coursePerformanceData}
          dataKey="completion"
          xAxisKey="name"
        />

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  {activity.type === 'submission' && <FileText className="h-4 w-4 text-primary-600" />}
                  {activity.type === 'enrollment' && <Users className="h-4 w-4 text-green-600" />}
                  {activity.type === 'quiz' && <FileText className="h-4 w-4 text-purple-600" />}
                  {activity.type === 'message' && <FileText className="h-4 w-4 text-orange-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-gray-500">{activity.time}</p>
                    {activity.course && (
                      <>
                        <span className="text-xs text-gray-300">•</span>
                        <p className="text-xs text-gray-500">{activity.course}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/teacher/activities"
            className="mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium block"
          >
            View all activities
          </Link>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h3>
          <Link
            href="/teacher/schedule"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View Calendar
          </Link>
        </div>
        <div className="space-y-4">
          {upcomingDeadlines.map((deadline) => (
            <div key={deadline.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{deadline.title}</p>
                  <p className="text-sm text-gray-500">{deadline.course}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  Due {new Date(deadline.dueDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-500">
                  {deadline.submissions}/{deadline.total} submitted
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}