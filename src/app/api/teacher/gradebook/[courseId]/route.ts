import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params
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

    // Verify course ownership
    const { data: course } = await supabase
      .from('courses')
      .select('id, title')
      .eq('id', courseId)
      .eq('teacher_id', user.id)
      .single()

    if (!course) {
      return NextResponse.json({ error: 'Course not found or access denied' }, { status: 404 })
    }

    // Get course assignments
    const { data: assignments } = await supabase
      .from('assignments')
      .select('id, title, max_marks, due_date')
      .eq('course_id', courseId)
      .order('due_date', { ascending: true })

    // Get course quizzes
    const { data: quizzes } = await supabase
      .from('quizzes')
      .select('id, title, max_marks, created_at')
      .eq('course_id', courseId)
      .order('created_at', { ascending: true })

    // Get enrolled students
    const { data: enrollments } = await supabase
      .from('enrollments')
      .select(`
        student_id,
        profiles!enrollments_student_id_fkey(
          id,
          full_name,
          email,
          avatar_url
        )
      `)
      .eq('course_id', courseId)
      .eq('status', 'active')

    if (!enrollments) {
      return NextResponse.json({
        students: [],
        assignments: assignments || [],
        quizzes: quizzes || []
      })
    }

    // Get assignment submissions for all students
    const studentIds = enrollments.map(e => e.student_id)
    const { data: submissions } = await supabase
      .from('assignment_submissions')
      .select('student_id, assignment_id, marks_obtained')
      .in('student_id', studentIds)
      .not('marks_obtained', 'is', null)

    // Get quiz attempts for all students
    const { data: quizAttempts } = await supabase
      .from('quiz_attempts')
      .select('student_id, quiz_id, score')
      .in('student_id', studentIds)
      .not('score', 'is', null)

    // Process student data
    const students = enrollments.map(enrollment => {
      const student = enrollment.profiles
      const studentAssignments: { [key: string]: number | null } = {}
      const studentQuizzes: { [key: string]: number | null } = {}

      // Map assignment grades
      assignments?.forEach(assignment => {
        const submission = submissions?.find(s => 
          s.student_id === student.id && s.assignment_id === assignment.id
        )
        studentAssignments[assignment.id] = submission?.marks_obtained || null
      })

      // Map quiz grades
      quizzes?.forEach(quiz => {
        const attempt = quizAttempts?.find(a => 
          a.student_id === student.id && a.quiz_id === quiz.id
        )
        studentQuizzes[quiz.id] = attempt?.score || null
      })

      // Calculate overall grade
      const allGrades = [
        ...Object.values(studentAssignments).filter(g => g !== null),
        ...Object.values(studentQuizzes).filter(g => g !== null)
      ] as number[]

      const overallGrade = allGrades.length > 0 
        ? Math.round(allGrades.reduce((sum, grade) => sum + grade, 0) / allGrades.length)
        : 0

      // Determine status
      let status: 'excellent' | 'good' | 'average' | 'struggling'
      if (overallGrade >= 90) status = 'excellent'
      else if (overallGrade >= 80) status = 'good'
      else if (overallGrade >= 70) status = 'average'
      else status = 'struggling'

      return {
        id: student.id,
        full_name: student.full_name,
        email: student.email,
        avatar_url: student.avatar_url,
        assignments: studentAssignments,
        quizzes: studentQuizzes,
        overall_grade: overallGrade,
        status
      }
    })

    return NextResponse.json({
      students,
      assignments: assignments || [],
      quizzes: quizzes || []
    })
  } catch (error) {
    console.error('Error in GET /api/teacher/gradebook/[courseId]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}