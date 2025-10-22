import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify teacher role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || !['teacher', 'admin'].includes(profile.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('course_id')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    // Get teacher's courses
    let coursesQuery = supabase
      .from('courses')
      .select('id, title')
      .eq('teacher_id', user.id)

    if (courseId && courseId !== 'all') {
      coursesQuery = coursesQuery.eq('id', courseId)
    }

    const { data: courses } = await coursesQuery
    const courseIds = courses?.map(c => c.id) || []

    if (courseIds.length === 0) {
      return NextResponse.json({
        overview: {
          total_enrollments: 0,
          completion_rate: 0,
          average_time_spent: 0,
          student_satisfaction: 0,
          enrollment_trend: { value: 0, type: 'increase' },
          completion_trend: { value: 0, type: 'increase' }
        },
        enrollment_data: [],
        course_performance: [],
        student_engagement: [],
        lesson_analytics: [],
        quiz_performance: [],
        student_feedback: []
      })
    }

    // Get enrollments
    const { data: enrollments } = await supabase
      .from('enrollments')
      .select('*')
      .in('course_id', courseIds)
      .gte('created_at', startDate || '2024-01-01')
      .lte('created_at', endDate || new Date().toISOString())

    // Get course completions
    const { data: completions } = await supabase
      .from('course_progress')
      .select('*')
      .in('course_id', courseIds)
      .eq('completion_percentage', 100)

    // Get lesson views and progress
    const { data: lessonProgress } = await supabase
      .from('lesson_progress')
      .select(`
        *,
        lessons(id, title, course_id)
      `)
      .in('lessons.course_id', courseIds)

    // Get quiz attempts
    const { data: quizAttempts } = await supabase
      .from('quiz_attempts')
      .select(`
        *,
        quizzes(id, title, course_id)
      `)
      .in('quizzes.course_id', courseIds)

    // Get assignment submissions
    const { data: submissions } = await supabase
      .from('assignment_submissions')
      .select(`
        *,
        assignments(id, title, course_id)
      `)
      .in('assignments.course_id', courseIds)

    // Get course reviews
    const { data: reviews } = await supabase
      .from('course_reviews')
      .select(`
        *,
        profiles(full_name)
      `)
      .in('course_id', courseIds)

    // Calculate overview stats
    const totalEnrollments = enrollments?.length || 0
    const totalCompletions = completions?.length || 0
    const completionRate = totalEnrollments > 0 ? Math.round((totalCompletions / totalEnrollments) * 100) : 0
    
    // Calculate average time spent (mock data for now)
    const averageTimeSpent = Math.round(Math.random() * 20 + 10)
    
    // Calculate student satisfaction
    const averageRating = reviews?.length > 0 
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0

    // Generate enrollment trend data
    const enrollmentData = []
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (29 - i))
      return date.toISOString().split('T')[0]
    })

    last30Days.forEach(date => {
      const dayEnrollments = enrollments?.filter(e => 
        e.created_at.split('T')[0] === date
      ).length || 0
      
      const dayCompletions = completions?.filter(c => 
        c.completed_at?.split('T')[0] === date
      ).length || 0

      enrollmentData.push({
        date,
        enrollments: dayEnrollments,
        completions: dayCompletions
      })
    })

    // Course performance data
    const coursePerformance = courses?.map(course => {
      const courseEnrollments = enrollments?.filter(e => e.course_id === course.id) || []
      const courseCompletions = completions?.filter(c => c.course_id === course.id) || []
      const courseQuizAttempts = quizAttempts?.filter(q => q.quizzes?.course_id === course.id) || []
      
      return {
        course_id: course.id,
        course_title: course.title,
        enrollments: courseEnrollments.length,
        completion_rate: courseEnrollments.length > 0 
          ? Math.round((courseCompletions.length / courseEnrollments.length) * 100)
          : 0,
        average_score: courseQuizAttempts.length > 0
          ? Math.round(courseQuizAttempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / courseQuizAttempts.length)
          : 0,
        time_spent: Math.round(Math.random() * 10 + 5) // Mock data
      }
    }) || []

    // Student engagement data
    const studentEngagement = last30Days.map(date => ({
      date,
      active_students: Math.floor(Math.random() * 50 + 10), // Mock data
      lesson_views: Math.floor(Math.random() * 100 + 20), // Mock data
      assignment_submissions: submissions?.filter(s => 
        s.submitted_at?.split('T')[0] === date
      ).length || 0
    }))

    // Lesson analytics
    const lessonAnalytics = lessonProgress?.reduce((acc: any[], progress) => {
      const existing = acc.find(item => item.lesson_id === progress.lesson_id)
      if (existing) {
        existing.views++
        if (progress.completed) existing.completions++
      } else {
        acc.push({
          lesson_id: progress.lesson_id,
          lesson_title: progress.lessons?.title || 'Unknown Lesson',
          views: 1,
          completions: progress.completed ? 1 : 0,
          completion_rate: 0,
          average_time: Math.floor(Math.random() * 30 + 5), // Mock data
          drop_off_rate: Math.floor(Math.random() * 40 + 10) // Mock data
        })
      }
      return acc
    }, []).map(lesson => ({
      ...lesson,
      completion_rate: lesson.views > 0 ? Math.round((lesson.completions / lesson.views) * 100) : 0
    })) || []

    // Quiz performance
    const quizPerformance = quizAttempts?.reduce((acc: any[], attempt) => {
      const existing = acc.find(item => item.quiz_id === attempt.quiz_id)
      if (existing) {
        existing.attempts++
        existing.total_score += attempt.score || 0
        if ((attempt.score || 0) >= 70) existing.passes++
      } else {
        acc.push({
          quiz_id: attempt.quiz_id,
          quiz_title: attempt.quizzes?.title || 'Unknown Quiz',
          attempts: 1,
          total_score: attempt.score || 0,
          passes: (attempt.score || 0) >= 70 ? 1 : 0
        })
      }
      return acc
    }, []).map(quiz => ({
      ...quiz,
      average_score: quiz.attempts > 0 ? Math.round(quiz.total_score / quiz.attempts) : 0,
      pass_rate: quiz.attempts > 0 ? Math.round((quiz.passes / quiz.attempts) * 100) : 0
    })) || []

    // Student feedback
    const studentFeedback = reviews?.map(review => ({
      course_id: review.course_id,
      rating: review.rating,
      review: review.review,
      student_name: review.profiles?.full_name || 'Anonymous',
      date: review.created_at
    })) || []

    return NextResponse.json({
      overview: {
        total_enrollments: totalEnrollments,
        completion_rate: completionRate,
        average_time_spent: averageTimeSpent,
        student_satisfaction: Math.round(averageRating * 10) / 10,
        enrollment_trend: { value: Math.floor(Math.random() * 20 + 5), type: 'increase' },
        completion_trend: { value: Math.floor(Math.random() * 15 + 3), type: 'increase' }
      },
      enrollment_data: enrollmentData,
      course_performance: coursePerformance,
      student_engagement: studentEngagement,
      lesson_analytics: lessonAnalytics,
      quiz_performance: quizPerformance,
      student_feedback: studentFeedback
    })
  } catch (error) {
    console.error('Error in GET /api/teacher/analytics:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}