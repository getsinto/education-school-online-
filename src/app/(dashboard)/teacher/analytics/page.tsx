'use client'

import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Users, 
  BookOpen, 
  Clock, 
  Download, 
  Calendar,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'
import { ChartCard } from '@/components/admin/ChartCard'

interface Course {
  id: string
  title: string
}

interface AnalyticsData {
  overview: {
    total_enrollments: number
    completion_rate: number
    average_time_spent: number
    student_satisfaction: number
    enrollment_trend: { value: number; type: 'increase' | 'decrease' }
    completion_trend: { value: number; type: 'increase' | 'decrease' }
  }
  enrollment_data: Array<{
    date: string
    enrollments: number
    completions: number
  }>
  course_performance: Array<{
    course_id: string
    course_title: string
    enrollments: number
    completion_rate: number
    average_score: number
    time_spent: number
  }>
  student_engagement: Array<{
    date: string
    active_students: number
    lesson_views: number
    assignment_submissions: number
  }>
  lesson_analytics: Array<{
    lesson_id: string
    lesson_title: string
    views: number
    completion_rate: number
    average_time: number
    drop_off_rate: number
  }>
  quiz_performance: Array<{
    quiz_id: string
    quiz_title: string
    attempts: number
    average_score: number
    pass_rate: number
  }>
  student_feedback: Array<{
    course_id: string
    rating: number
    review: string
    student_name: string
    date: string
  }>
}

export default function AnalyticsPage() {
  const [selectedCourse, setSelectedCourse] = useState<string>('all')
  const [courses, setCourses] = useState<Course[]>([])
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
  }, [])

  useEffect(() => {
    if (courses.length > 0) {
      fetchAnalytics()
    }
  }, [selectedCourse, dateRange, courses])

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/teacher/courses')
      if (response.ok) {
        const data = await response.json()
        setCourses(data.courses || [])
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    }
  }

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedCourse) params.append('course_id', selectedCourse)
      if (dateRange.start) params.append('start_date', dateRange.start)
      if (dateRange.end) params.append('end_date', dateRange.end)

      const response = await fetch(`/api/teacher/analytics?${params}`)
      if (response.ok) {
        const data = await response.json()
        setAnalytics(data)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const exportReport = () => {
    // Implementation for exporting analytics report
    console.log('Exporting analytics report...')
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3"></div>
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
          <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
          <p className="text-gray-600 mt-1">Track your teaching performance and student engagement</p>
        </div>
        <button
          onClick={exportReport}
          className="btn-primary mt-4 sm:mt-0"
        >
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Courses</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {analytics && (
        <>
          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Enrollments</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.overview.total_enrollments}</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className={`h-3 w-3 mr-1 ${
                      analytics.overview.enrollment_trend.type === 'increase' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-xs ${
                      analytics.overview.enrollment_trend.type === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {analytics.overview.enrollment_trend.value}% from last period
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.overview.completion_rate}%</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className={`h-3 w-3 mr-1 ${
                      analytics.overview.completion_trend.type === 'increase' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-xs ${
                      analytics.overview.completion_trend.type === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {analytics.overview.completion_trend.value}% from last period
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg. Time Spent</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.overview.average_time_spent}h</p>
                  <p className="text-xs text-gray-500 mt-1">Per student</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Activity className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Satisfaction</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.overview.student_satisfaction}/5</p>
                  <p className="text-xs text-gray-500 mt-1">Average rating</p>
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enrollment Trend */}
            <ChartCard
              title="Enrollment & Completion Trend"
              subtitle="Track student enrollments and course completions over time"
              type="line"
              data={analytics.enrollment_data}
              dataKey="enrollments"
              xAxisKey="date"
            />

            {/* Course Performance */}
            <ChartCard
              title="Course Performance"
              subtitle="Completion rates by course"
              type="bar"
              data={analytics.course_performance}
              dataKey="completion_rate"
              xAxisKey="course_title"
            />
          </div>

          {/* Student Engagement */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Student Engagement"
              subtitle="Daily active students and lesson views"
              type="area"
              data={analytics.student_engagement}
              dataKey="active_students"
              xAxisKey="date"
            />

            {/* Quiz Performance */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quiz Performance</h3>
              <div className="space-y-4">
                {analytics.quiz_performance.slice(0, 5).map((quiz) => (
                  <div key={quiz.quiz_id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{quiz.quiz_title}</p>
                      <p className="text-sm text-gray-600">{quiz.attempts} attempts</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">Avg: {quiz.average_score}%</p>
                      <p className="text-sm text-gray-600">Pass: {quiz.pass_rate}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lesson Analytics */}
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Lesson Analytics</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Lesson
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Completion Rate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Avg. Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Drop-off Rate
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {analytics.lesson_analytics.map((lesson) => (
                    <tr key={lesson.lesson_id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{lesson.lesson_title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{lesson.views}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-sm text-gray-900">{lesson.completion_rate}%</div>
                          <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${lesson.completion_rate}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{lesson.average_time} min</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm ${
                          lesson.drop_off_rate > 50 ? 'text-red-600' : 
                          lesson.drop_off_rate > 25 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {lesson.drop_off_rate}%
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Student Feedback */}
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Student Feedback</h3>
            <div className="space-y-4">
              {analytics.student_feedback.slice(0, 5).map((feedback, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={`text-sm ${
                                i < feedback.rating ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{feedback.student_name}</span>
                      </div>
                      <p className="text-sm text-gray-700">{feedback.review}</p>
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(feedback.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}