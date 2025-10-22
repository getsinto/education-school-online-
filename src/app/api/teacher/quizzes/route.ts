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

    // Verify teacher role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || !['teacher', 'admin'].includes(profile.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Get teacher's quizzes
    const { data: quizzes, error } = await supabase
      .from('quizzes')
      .select(`
        *,
        course:courses(id, title),
        quiz_attempts(id, score)
      `)
      .eq('teacher_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching quizzes:', error)
      return NextResponse.json({ error: 'Failed to fetch quizzes' }, { status: 500 })
    }

    // Process quiz data
    const processedQuizzes = quizzes?.map(quiz => ({
      id: quiz.id,
      title: quiz.title,
      course: quiz.course,
      questions_count: quiz.questions?.length || 0,
      duration: quiz.duration || 0,
      attempts_count: quiz.quiz_attempts?.length || 0,
      average_score: quiz.quiz_attempts?.length > 0 
        ? Math.round(quiz.quiz_attempts.reduce((sum: number, attempt: any) => sum + (attempt.score || 0), 0) / quiz.quiz_attempts.length)
        : 0,
      status: quiz.status,
      created_at: quiz.created_at,
      updated_at: quiz.updated_at
    })) || []

    return NextResponse.json({ quizzes: processedQuizzes })
  } catch (error) {
    console.error('Error in GET /api/teacher/quizzes:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient()
    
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

    const body = await request.json()
    const {
      title,
      description,
      course_id,
      lesson_id,
      duration,
      passing_score,
      max_attempts,
      shuffle_questions,
      show_correct_answers,
      questions,
      status = 'draft'
    } = body

    // Validate required fields
    if (!title || !course_id) {
      return NextResponse.json({ error: 'Title and course are required' }, { status: 400 })
    }

    // Verify course ownership
    const { data: course } = await supabase
      .from('courses')
      .select('id')
      .eq('id', course_id)
      .eq('teacher_id', user.id)
      .single()

    if (!course) {
      return NextResponse.json({ error: 'Course not found or access denied' }, { status: 404 })
    }

    // Create quiz
    const { data: quiz, error } = await supabase
      .from('quizzes')
      .insert({
        title,
        description,
        course_id,
        lesson_id,
        teacher_id: user.id,
        duration,
        passing_score,
        max_attempts,
        shuffle_questions,
        show_correct_answers,
        questions,
        status
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating quiz:', error)
      return NextResponse.json({ error: 'Failed to create quiz' }, { status: 500 })
    }

    return NextResponse.json({ quiz }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/teacher/quizzes:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}