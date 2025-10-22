'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Play,
  Calendar,
  Award,
  Bell,
  ArrowRight
} from 'lucide-react'
import { useUser } from '@/hooks/useUser'
import { StatCard } from '@/components/student/StatCard'
import { CourseCard } from '@/components/student/CourseCard'
import { ProgressRing } from '@/components/student/ProgressRing'

interface DashboardStats {
  enrolled_courses: number
  completed_courses: number
  assignments_due: number
  overall_progress: number
}

interface RecentCourse {
  id: string
  title: string
  instructor: string
  thumbnail: string
  progress: number
  last_accessed: string
  next_lesson: {
    id: string
    title: string
  }
}

interface UpcomingDeadline {
  id: string
  title: string
  type: 'assignment' | 'quiz'
  course_title: string
  due_date: string
  status: 'pending' | 'submitted'
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  earned_date: string
}

interface Activity {
  id: string
  type: 'lesson_added' | 'grade_received' | 'course_completed' | 'announcement'
  title: string
  description: string
  course_title?: string
  created_at: string
}

export default function StudentDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    enrolled_courses: 0,
    completed_courses: 0,
    assignments_due: 0,
    overall_progress: 0
  })
  const [recentCourses, setRecentCourses] = useState<RecentCourse[]>([])
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<UpcomingDeadline[]>([])
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  const { profile } = useUser()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/student/dashboard')
      if (response.ok) {
        const data = await response.json()
        setStats(data.stats || stats)
        setRecentCourses(data.recent_courses || [])
        setUpcomingDeadlines(data.upcoming_deadlines || [])
        setAchievements(data.achievements || [])
        setActivities(data.activities || [])
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTimeUntilDue = (dueDate: string) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'Overdue'
    if (diffDays === 0) return 'Due today'
    if (diffDays === 1) return 'Due tomorrow'
    return `${diffDays} days left`
  }

  const getDeadlineColor = (dueDate: string) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'text-red-600'
    if (diffDays <= 1) return 'text-orange-600'
    if (diffDays <= 3) return 'text-yellow-600'
    return 'text-gray-600'
  }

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
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'}! 👋
            </h1>
            <p className="text-primary-100">
              Ready to continue your learning journey? You have {stats.assignments_due} assignments due this week.
            </p>
          </div>
          <div className="hidden md:block">
            <ProgressRing 
              progress={stats.overall_progress} 
              size={80}
              strokeWidth={6}
              className="text-white"
            />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Enrolled Courses"
          value={stats.enrolled_courses}
          icon={BookOpen}
          color="blue"
          href="/student/courses"
        />
        <StatCard
          title="Completed Courses"
          value={stats.completed_courses}
          icon={CheckCircle}
          color="green"
          href="/student/progress"
        />
        <StatCard
          title="Assignments Due"
          value={stats.assignments_due}
          icon={Clock}
          color="orange"
          href="/student/assignments"
        />
        <StatCard
          title="Overall Progress"
          value={`${stats.overall_progress}%`}
          icon={TrendingUp}
          color="purple"
          href="/student/progress"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Continue Learning</h2>
              <Link
                href="/student/courses"
                className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
              >
                View all courses
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-4">
              {recentCourses.slice(0, 3).map((course) => (
                <div key={course.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <img
                    src={course.thumbnail || '/placeholder-course.jpg'}
                    alt={course.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{course.title}</h3>
                    <p className="text-sm text-gray-600">by {course.instructor}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{course.progress}%</span>
                    </div>
                    {course.next_lesson && (
                      <p className="text-xs text-gray-500 mt-1">
                        Next: {course.next_lesson.title}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/student/courses/${course.id}/learn`}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Play className="h-4 w-4" />
                    Continue
                  </Link>
                </div>
              ))}

              {recentCourses.length === 0 && (
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No courses yet</h3>
                  <p className="text-gray-600 mb-4">Start your learning journey by enrolling in a course</p>
                  <Link href="/student/browse" className="btn-primary">
                    Browse Courses
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div>
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              <Link
                href="/student/assignments"
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                View all
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingDeadlines.slice(0, 5).map((deadline) => (
                <div key={deadline.id} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    deadline.type === 'assignment' ? 'bg-blue-100' : 'bg-purple-100'
                  }`}>
                    {deadline.type === 'assignment' ? (
                      <Clock className={`h-4 w-4 ${deadline.type === 'assignment' ? 'text-blue-600' : 'text-purple-600'}`} />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-purple-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{deadline.title}</p>
                    <p className="text-sm text-gray-600 truncate">{deadline.course_title}</p>
                    <p className={`text-sm font-medium ${getDeadlineColor(deadline.due_date)}`}>
                      {getTimeUntilDue(deadline.due_date)}
                    </p>
                  </div>
                  {deadline.status === 'submitted' && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                </div>
              ))}

              {upcomingDeadlines.length === 0 && (
                <div className="text-center py-6">
                  <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">No upcoming deadlines</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Achievements */}
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Achievements</h2>
            <Link
              href="/student/progress"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {achievements.slice(0, 3).map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Award className="h-5 w-5 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{achievement.title}</p>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(achievement.earned_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}

            {achievements.length === 0 && (
              <div className="text-center py-6">
                <Award className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">No achievements yet</p>
                <p className="text-xs text-gray-500">Complete courses to earn badges!</p>
              </div>
            )}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <Link
              href="/student/notifications"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {activities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <Bell className="h-4 w-4 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                  {activity.course_title && (
                    <p className="text-xs text-gray-500">{activity.course_title}</p>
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
      </div>
    </div>
  )
}