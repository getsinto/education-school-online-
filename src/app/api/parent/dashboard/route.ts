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

    // Verify parent role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || profile.role !== 'parent') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const childId = searchParams.get('childId')

    if (!childId) {
      return NextResponse.json({ error: 'Child ID is required' }, { status: 400 })
    }

    // Verify parent-child relationship
    const { data: relationship } = await supabase
      .from('parent_child_relationships')
      .select('child_id')
      .eq('parent_id', user.id)
      .eq('child_id', childId)
      .eq('status', 'verified')
      .single()

    if (!relationship) {
      return NextResponse.json({ error: 'Child not found or not linked' }, { status: 404 })
    }

    // Get child's enrollments
    const { data: enrollments } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses(
          id,
          title,
          instructor_name,
          profiles!courses_teacher_id_fkey(full_name)
        )
      `)
      .eq('student_id', childId)
      .eq('status', 'active')

    const enrolledCourses = enrollments?.length || 0

    // Get completed courses
    const { data: completedProgress } = await supabase
      .from('course_progress')
      .select('course_id')
      .eq('student_id', childId)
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
        .eq('student_id', childId)
        .in('course_id', courseIds)

      if (allProgress && allProgress.length > 0) {
        const totalProgress = allProgress.reduce((sum, p) => sum + (p.completion_percentage || 0), 0)
        overallProgress = Math.round(totalProgress / allProgress.length)
      }
    }

    // Get average score from assignments and quizzes
    let averageScore = 0
    if (courseIds.length > 0) {
      const { data: submissions } = await supabase
        .from('assignment_submissions')
        .select('marks_obtained, assignments(max_marks)')
        .eq('student_id', childId)
        .not('marks_obtained', 'is', null)

      const { data: quizAttempts } = await supabase
        .from('quiz_attempts')
        .select('score')
        .eq('student_id', childId)
        .not('score', 'is', null)

      const allScores = [
        ...(submissions?.map(s => (s.marks_obtained / s.assignments.max_marks) * 100) || []),
        ...(quizAttempts?.map(q => q.score) || [])
      ]

      if (allScores.length > 0) {
        averageScore = Math.round(allScores.reduce((sum, score) => sum + score, 0) / allScores.length)
      }
    }

    // Mock time spent (would be calculated from lesson progress)
    const timeSpentHours = Math.round(Math.random() * 50 + 10)

    // Get recent activities
    const activities = []
    
    // Recent grades
    if (courseIds.length > 0) {
      const { data: recentSubmissions } = await supabase
        .from('assignment_submissions')
        .select(`
          id,
          marks_obtained,
          submitted_at,
          assignments(id, title, max_marks, courses(title))
        `)
        .eq('student_id', childId)
        .not('marks_obtained', 'is', null)
        .order('updated_at', { ascending: false })
        .limit(5)

      recentSubmissions?.forEach(submission => {
        activities.push({
          id: `grade-${submission.id}`,
          type: 'grade_received',
          title: 'Grade received',
          description: `Received grade for ${submission.assignments.title}`,
          child_name: 'Child', // Would get from profiles
          course_title: submission.assignments.courses.title,
          created_at: submission.submitted_at,
          grade: submission.marks_obtained,
          max_grade: submission.assignments.max_marks
        })
      })

      // Recent quiz completions
      const { data: recentQuizzes } = await supabase
        .from('quiz_attempts')
        .select(`
          id,
          score,
          completed_at,
          quizzes(id, title, courses(title))
        `)
        .eq('student_id', childId)
        .order('completed_at', { ascending: false })
        .limit(3)

      recentQuizzes?.forEach(attempt => {
        activities.push({
          id: `quiz-${attempt.id}`,
          type: 'quiz_completed',
          title: 'Quiz completed',
          description: `Completed ${attempt.quizzes.title}`,
          child_name: 'Child',
          course_title: attempt.quizzes.courses.title,
          created_at: attempt.completed_at,
          grade: attempt.score,
          max_grade: 100
        })
      })
    }

    // Get upcoming deadlines
    const deadlines = []
    if (courseIds.length > 0) {
      const { data: upcomingAssignments } = await supabase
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

      upcomingAssignments?.forEach(assignment => {
        deadlines.push({
          id: assignment.id,
          title: assignment.title,
          type: 'assignment',
          child_name: 'Child',
          course_title: assignment.courses.title,
          due_date: assignment.due_date,
          status: 'pending'
        })
      })

      const { data: upcomingQuizzes } = await supabase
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

      upcomingQuizzes?.forEach(quiz => {
        deadlines.push({
          id: quiz.id,
          title: quiz.title,
          type: 'quiz',
          child_name: 'Child',
          course_title: quiz.courses.title,
          due_date: quiz.created_at,
          status: 'pending'
        })
      })
    }

    return NextResponse.json({
      stats: {
        enrolled_courses: enrolledCourses,
        completed_courses: completedCourses,
        overall_progress: overallProgress,
        assignments_due: assignmentsDue,
        average_score: averageScore,
        time_spent_hours: timeSpentHours
      },
      activities: activities.sort((a, b) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      ).slice(0, 10),
      deadlines: deadlines.sort((a, b) => 
        new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
      ).slice(0, 5)
    })
  } catch (error) {
    console.error('Error in GET /api/parent/dashboard:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}