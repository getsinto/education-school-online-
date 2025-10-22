'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  FileText, 
  TrendingUp,
  Plus,
  Eye,
  MessageSquare
} from 'lucide-react'
import { StatsCard } from '@/components/admin/StatsCard'
import { ChartCard } from '@/components/admin/ChartCard'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'

// Mock data - replace with real API calls
const mockStats = {
  totalStudents: { value: 1247, change: { value: 12, type: 'increase' as const } },
  totalTeachers: { value: 89, change: { value: 5, type: 'increase' as const } },
  activeCourses: { value: 156, change: { value: 8, type: 'increase' as const } },
  totalRevenue: { value: '$45,230', change: { value: 23, type: 'increase' as const } },
  pendingAssignments: { value: 34, change: { value: 2, type: 'decrease' as const } },
  completionRate: { value: '87%', change: { value: 3, type: 'increase' as const } },
}

const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
  { name: 'Aug', value: 6500 },
  { name: 'Sep', value: 8000 },
  { name: 'Oct', value: 7500 },
  { name: 'Nov', value: 9000 },
  { name: 'Dec', value: 8500 },
]

const enrollmentData = [
  { name: 'Mathematics', value: 245 },
  { name: 'Science', value: 189 },
  { name: 'English', value: 156 },
  { name: 'History', value: 134 },
  { name: 'Computer Science', value: 98 },
]

const completionData = [
  { name: 'Completed', value: 87 },
  { name: 'In Progress', value: 13 },
]

const recentActivities = [
  {
    id: 1,
    type: 'enrollment',
    message: 'John Doe enrolled in Mathematics Course',
    time: '5 minutes ago',
    avatar: 'JD'
  },
  {
    id: 2,
    type: 'payment',
    message: 'Payment of $99 received from Sarah Wilson',
    time: '10 minutes ago',
    avatar: 'SW'
  },
  {
    id: 3,
    type: 'submission',
    message: 'Assignment submitted by Mike Johnson',
    time: '15 minutes ago',
    avatar: 'MJ'
  },
  {
    id: 4,
    type: 'course',
    message: 'New course "Advanced Physics" published',
    time: '1 hour ago',
    avatar: 'AP'
  },
]

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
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
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening at your school.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-outline">
            <Eye className="h-4 w-4 mr-2" />
            View Reports
          </button>
          <button className="btn-primary">
            <Plus className="h-4 w-4 mr-2" />
            Quick Actions
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard
          title="Total Students"
          value={mockStats.totalStudents.value}
          change={mockStats.totalStudents.change}
          icon={Users}
          color="blue"
        />
        <StatsCard
          title="Total Teachers"
          value={mockStats.totalTeachers.value}
          change={mockStats.totalTeachers.change}
          icon={Users}
          color="green"
        />
        <StatsCard
          title="Active Courses"
          value={mockStats.activeCourses.value}
          change={mockStats.activeCourses.change}
          icon={BookOpen}
          color="purple"
        />
        <StatsCard
          title="Total Revenue"
          value={mockStats.totalRevenue.value}
          change={mockStats.totalRevenue.change}
          icon={DollarSign}
          color="green"
        />
        <StatsCard
          title="Pending Assignments"
          value={mockStats.pendingAssignments.value}
          change={mockStats.pendingAssignments.change}
          icon={FileText}
          color="orange"
        />
        <StatsCard
          title="Completion Rate"
          value={mockStats.completionRate.value}
          change={mockStats.completionRate.change}
          icon={TrendingUp}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Revenue Trend"
          subtitle="Monthly revenue for the past year"
          type="line"
          data={revenueData}
          dataKey="value"
          xAxisKey="name"
        />
        <ChartCard
          title="Course Enrollments"
          subtitle="Students enrolled by course"
          type="bar"
          data={enrollmentData}
          dataKey="value"
          xAxisKey="name"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard
            title="User Growth"
            subtitle="Student registrations over time"
            type="area"
            data={revenueData}
            dataKey="value"
            xAxisKey="name"
            height={250}
          />
        </div>
        <ChartCard
          title="Course Completion"
          subtitle="Overall completion rate"
          type="pie"
          data={completionData}
          dataKey="value"
          height={250}
        />
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-xs font-medium text-primary-700">
                  {activity.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium">
            View all activities
          </button>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <BookOpen className="h-6 w-6 text-primary-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">Add Course</p>
              <p className="text-xs text-gray-500">Create new course</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <Users className="h-6 w-6 text-green-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">Add User</p>
              <p className="text-xs text-gray-500">Register new user</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <MessageSquare className="h-6 w-6 text-purple-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">Announcement</p>
              <p className="text-xs text-gray-500">Create announcement</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <FileText className="h-6 w-6 text-orange-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">View Reports</p>
              <p className="text-xs text-gray-500">Analytics & reports</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}