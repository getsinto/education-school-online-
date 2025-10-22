import { NextRequest, NextResponse } from 'next/server'
import { createRouteHandlerClient } from '@/lib/supabase/server'

async function checkTeacherPermission(supabase: any) {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()

  if (sessionError || !session) {
    return { error: 'Not authenticated', status: 401 }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()

  if (!profile || !['teacher', 'admin'].includes(profile.role)) {
    return { error: 'Insufficient permissions', status: 403 }
  }

  return { session, profile }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createRouteHandlerClient()
    const permissionCheck = await checkTeacherPermission(supabase)
    
    if (permissionCheck.error) {
      return NextResponse.json(
        { error: permissionCheck.error },
        { status: permissionCheck.status }
      )
    }

    const { session } = permissionCheck

    // Get teacher's courses
    const { data: teacherCourses } = await supabase
      .from('courses')
      .select('id, title, enrollment_count, status')
      .eq('teacher_id', session.user.id)

    const courseIds = teacherCourses?.map(c => c.id) || []

    // Get dashboard statistics
    const [
      totalStudents,
      pendingSubmissions,
      recentEnrollments,
      courseRatings
    ] = await Promise.all([
      // Total students enrolled in teacher's courses
      supabase
        .from('enrollments')
        .select('student_id', { count: 'exact', head: true })
        .in('course_id', courseIds),

      // Pending assignment submissions
      supabase
        .from('assignment_submissions')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'submitted')
        .in('assignment_id', 
          supabase
            .from('assignments')
            .select('id')
            .in('course_id', courseIds)
        ),

      // Recent enrollments (last 7 days)
      supabase
        .from('enrollments')
        .select(`
          *,
          student:profiles!student_id(full_name),
          course:courses(title)
        `)
        .in('course_id', courseIds)
        .gte('enrolled_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())
        .order('enrolled_at', { ascending: false })
        .limit(10),

      // Course ratings
      supabase
        .from('reviews')
        .select('rating, course_id')
        .in('course_id', courseIds)
    ])

    // Calculate average rating
    const averageRating = courseRatings.data && courseRatings.data.length > 0
      ? courseRatings.data.reduce((sum, review) => sum + review.rating, 0) / courseRatings.data.length
      : 0

    // Get course performance data
    const coursePerformance = await Promise.all(
      (teacherCourses || []).map(async (course) => {
        const { data: enrollments } = await supabase
          .from('enrollments')
          .select('progress_percentage')
          .eq('course_id', course.id)

        const avgCompletion = enrollments && enrollments.length > 0
          ? enrollments.reduce((sum, e) => sum + e.progress_percentage, 0) / enrollments.length
          : 0

        return {
          name: course.title,
          students: course.enrollment_count || 0,
          completion: Math.round(avgCompletion)
        }
      })
    )

    // Get upcoming deadlines
    const { data: upcomingAssignments } = await supabase
      .from('assignments')
      .select(`
        id,
        title,
        due_date,
        course:courses(title),
        submissions:assignment_submissions(count)
      `)
      .in('course_id', courseIds)
      .gte('due_date', new Date().toISOString())
      .order('due_date', { ascending: true })
      .limit(5)

    const stats = {
      totalStudents: {
        value: totalStudents.count || 0,
        change: { value: 12, type: 'increase' } // Mock change data
      },
      activeCourses: {
        value: teacherCourses?.filter(c => c.status === 'published').length || 0,
        change: { value: 2, type: 'increase' }
      },
      pendingSubmissions: {
        value: pendingSubmissions.count || 0,
        change: { value: 5, type: 'decrease' }
      },
      averageRating: {
        value: averageRating.toFixed(1),
        change: { value: 3, type: 'increase' }
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        stats,
        coursePerformance,
        recentActivities: recentEnrollments.data || [],
        upcomingDeadlines: upcomingAssignments || []
      }
    })

  } catch (error) {
    console.error('Teacher dashboard API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}