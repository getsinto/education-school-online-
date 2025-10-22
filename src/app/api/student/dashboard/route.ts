import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify student role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || profile.role !== 'student') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Get student's enrollments
    const { data: enrollments } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses(
          id,
          title,
          instructor_name,
          thumbnail,
          profiles!courses_teacher_id_fkey(full_name)
        )
      `)
      .eq('student_id', user.id)
      .eq('status', 'active')

    // Calculate stats
    const enrolledCourses = enrollments?.length || 0
    
    // Get completed courses
    const { data: completedProgress } = await supabase
      .from('course_progress')
      .select('course_id')
      .eq('student_id', user.id)
      .eq('completion_percentage', 100)
    
    const completedCourses = completedProgress?.length || 0

    // Get assignments due this week
    const oneWeekFromNow = new Date()
    oneWeekFromNow.setDate(oneWeekFromNow.getDate() + 7)
    
    const courseIds = enrollments?.map(e => e.course_id) || []
    
    let assignmentsDue = 0
    if (courseIds.length > 0) {
      const { data: assignments } = await supabase
        .from('assignments')
        .select('id')
        .in('course_id', courseIds)
        .gte('due_date', new Date().toISOString())
        .lte('due_date', oneWeekFromNow.toISOString())
      
      assignmentsDue = assignments?.length || 0
    }

    // Calculate overall progress
    let overallProgress = 0
    if (enrolledCourses > 0) {
      const { data: allProgress } = await supabase
        .from('course_progress')
        .select('completion_percentage')
        .eq('student_id', user.id)
        .in('course_id', courseIds)

      if (allProgress && allProgress.length > 0) {
        const totalProgress = allProgress.reduce((sum, p) => sum + (p.completion_percentage || 0), 0)
        overallProgress = Math.round(totalProgress / allProgress.length)
      }
    }

    // Get recent courses (last accessed)
    const recentCourses = enrollments?.slice(0, 3).map(enrollment => ({
      id: enrollment.courses.id,
      title: enrollment.courses.title,
      instructor: enrollment.courses.profiles?.full_name || enrollment.courses.instructor_name || 'Unknown',
      thumbnail: enrollment.courses.thumbnail,
      progress: 75, // Mock data - would come from course_progress
      last_accessed: enrollment.updated_at,
      next_lesson: {
        id: 'lesson-1',
        title: 'Introduction to the Course'
      }
    })) || []

    // Get upcoming deadlines
    const upcomingDeadlines = []
    if (courseIds.length > 0) {
      const { data: assignments } = await supabase
        .from('assignments')
        .select(`
          id,
          title,
          due_date,
          courses(title)
        `)
        .in('course_id', courseIds)
        .gte('due_date', new Date().toISOString())
        .order('due_date', { ascending: true })
        .limit(5)

      assignments?.forEach(assignment => {
        upcomingDeadlines.push({
          id: assignment.id,
          title: assignment.title,
          type: 'assignment',
          course_title: assignment.courses?.title || 'Unknown Course',
          due_date: assignment.due_date,
          status: 'pending'
        })
      })

      // Get upcoming quizzes
      const { data: quizzes } = await supabase
        .from('quizzes')
        .select(`
          id,
          title,
          created_at,
          courses(title)
        `)
        .in('course_id', courseIds)
        .gte('created_at', new Date().toISOString())
        .order('created_at', { ascending: true })
        .limit(3)

      quizzes?.forEach(quiz => {
        upcomingDeadlines.push({
          id: quiz.id,
          title: quiz.title,
          type: 'quiz',
          course_title: quiz.courses?.title || 'Unknown Course',
          due_date: quiz.created_at,
          status: 'pending'
        })
      })
    }

    // Mock achievements and activities for now
    const achievements = [
      {
        id: '1',
        title: 'First Course Completed',
        description: 'Completed your first course',
        icon: 'trophy',
        earned_date: new Date().toISOString()
      }
    ]

    const activities = [
      {
        id: '1',
        type: 'lesson_added',
        title: 'New lesson available',
        description: 'A new lesson has been added to your course',
        course_title: 'Introduction to Programming',
        created_at: new Date().toISOString()
      }
    ]

    return NextResponse.json({
      stats: {
        enrolled_courses: enrolledCourses,
        completed_courses: completedCourses,
        assignments_due: assignmentsDue,
        overall_progress: overallProgress
      },
      recent_courses: recentCourses,
      upcoming_deadlines: upcomingDeadlines.sort((a, b) => 
        new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
      ).slice(0, 5),
      achievements,
      activities
    })
  } catch (error) {
    console.error('Error in GET /api/student/dashboard:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}