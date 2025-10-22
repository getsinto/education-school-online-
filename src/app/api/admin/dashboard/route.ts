import { NextRequest, NextResponse } from 'next/server'
import { createRouteHandlerClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createRouteHandlerClient()

    // Get current session and verify admin role
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()

    if (sessionError || !session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Check if user is admin
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    if (profile?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Insufficient permissions' },
        { status: 403 }
      )
    }

    // Get dashboard statistics
    const [
      studentsCount,
      teachersCount,
      coursesCount,
      enrollmentsCount,
      paymentsSum,
      pendingAssignments,
      recentEnrollments,
      recentPayments
    ] = await Promise.all([
      // Total students
      supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'student'),

      // Total teachers
      supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'teacher'),

      // Active courses
      supabase
        .from('courses')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published'),

      // Total enrollments
      supabase
        .from('enrollments')
        .select('*', { count: 'exact', head: true }),

      // Total revenue (completed payments)
      supabase
        .from('payments')
        .select('amount')
        .eq('status', 'completed'),

      // Pending assignments (submissions not graded)
      supabase
        .from('assignment_submissions')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'submitted'),

      // Recent enrollments (last 7 days)
      supabase
        .from('enrollments')
        .select(`
          *,
          student:profiles!student_id(full_name),
          course:courses(title)
        `)
        .gte('enrolled_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())
        .order('enrolled_at', { ascending: false })
        .limit(5),

      // Recent payments (last 7 days)
      supabase
        .from('payments')
        .select(`
          *,
          user:profiles!user_id(full_name),
          course:courses(title)
        `)
        .gte('created_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())
        .eq('status', 'completed')
        .order('created_at', { ascending: false })
        .limit(5)
    ])

    // Calculate total revenue
    const totalRevenue = paymentsSum.data?.reduce((sum, payment) => sum + payment.amount, 0) || 0

    // Get monthly revenue for the chart (last 12 months)
    const monthlyRevenue = await supabase
      .from('payments')
      .select('amount, created_at')
      .eq('status', 'completed')
      .gte('created_at', new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString())

    // Process monthly revenue data
    const revenueByMonth = Array.from({ length: 12 }, (_, i) => {
      const date = new Date()
      date.setMonth(date.getMonth() - (11 - i))
      const monthKey = date.toISOString().slice(0, 7) // YYYY-MM format
      
      const monthRevenue = monthlyRevenue.data?.filter(payment => 
        payment.created_at.startsWith(monthKey)
      ).reduce((sum, payment) => sum + payment.amount, 0) || 0

      return {
        name: date.toLocaleDateString('en-US', { month: 'short' }),
        value: monthRevenue
      }
    })

    // Get course enrollment data
    const courseEnrollments = await supabase
      .from('courses')
      .select(`
        title,
        enrollments(count)
      `)
      .eq('status', 'published')
      .limit(5)

    const enrollmentData = courseEnrollments.data?.map(course => ({
      name: course.title,
      value: course.enrollments?.length || 0
    })) || []

    // Calculate completion rate
    const completedEnrollments = await supabase
      .from('enrollments')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed')

    const completionRate = enrollmentsCount.count && enrollmentsCount.count > 0
      ? Math.round((completedEnrollments.count || 0) / enrollmentsCount.count * 100)
      : 0

    const stats = {
      totalStudents: {
        value: studentsCount.count || 0,
        change: { value: 12, type: 'increase' } // Mock change data
      },
      totalTeachers: {
        value: teachersCount.count || 0,
        change: { value: 5, type: 'increase' }
      },
      activeCourses: {
        value: coursesCount.count || 0,
        change: { value: 8, type: 'increase' }
      },
      totalRevenue: {
        value: totalRevenue,
        change: { value: 23, type: 'increase' }
      },
      pendingAssignments: {
        value: pendingAssignments.count || 0,
        change: { value: 2, type: 'decrease' }
      },
      completionRate: {
        value: completionRate,
        change: { value: 3, type: 'increase' }
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        stats,
        charts: {
          revenue: revenueByMonth,
          enrollments: enrollmentData,
          completion: [
            { name: 'Completed', value: completionRate },
            { name: 'In Progress', value: 100 - completionRate }
          ]
        },
        recentActivities: {
          enrollments: recentEnrollments.data || [],
          payments: recentPayments.data || []
        }
      }
    })

  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}