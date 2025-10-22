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

    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('start')
    const endDate = searchParams.get('end')

    // Get teacher's courses for context
    const { data: courses } = await supabase
      .from('courses')
      .select('id, title')
      .eq('teacher_id', user.id)

    const courseIds = courses?.map(c => c.id) || []

    // Build events array
    const events = []

    // Get assignments due dates
    if (courseIds.length > 0) {
      const { data: assignments } = await supabase
        .from('assignments')
        .select(`
          id,
          title,
          due_date,
          course_id,
          courses(id, title)
        `)
        .in('course_id', courseIds)
        .gte('due_date', startDate || new Date().toISOString())
        .lte('due_date', endDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString())

      assignments?.forEach(assignment => {
        events.push({
          id: `assignment-${assignment.id}`,
          title: assignment.title,
          type: 'assignment',
          course: {
            id: assignment.course_id,
            title: assignment.courses.title,
            color: '#EF4444'
          },
          date: assignment.due_date,
          description: `Assignment due date`
        })
      })

      // Get quiz schedules
      const { data: quizzes } = await supabase
        .from('quizzes')
        .select(`
          id,
          title,
          created_at,
          course_id,
          courses(id, title)
        `)
        .in('course_id', courseIds)
        .gte('created_at', startDate || new Date().toISOString())
        .lte('created_at', endDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString())

      quizzes?.forEach(quiz => {
        events.push({
          id: `quiz-${quiz.id}`,
          title: quiz.title,
          type: 'quiz',
          course: {
            id: quiz.course_id,
            title: quiz.courses.title,
            color: '#8B5CF6'
          },
          date: quiz.created_at,
          description: `Quiz available`
        })
      })
    }

    // Get personal events (if you have a calendar_events table)
    const { data: personalEvents } = await supabase
      .from('calendar_events')
      .select('*')
      .eq('user_id', user.id)
      .gte('date', startDate || new Date().toISOString())
      .lte('date', endDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString())

    personalEvents?.forEach(event => {
      events.push({
        id: `event-${event.id}`,
        title: event.title,
        type: event.type || 'personal',
        date: event.date,
        time: event.time,
        duration: event.duration,
        description: event.description
      })
    })

    return NextResponse.json({ events })
  } catch (error) {
    console.error('Error in GET /api/teacher/schedule:', error)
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
    const { title, type, course_id, date, time, duration, description } = body

    // Validate required fields
    if (!title || !type || !date) {
      return NextResponse.json({ error: 'Title, type, and date are required' }, { status: 400 })
    }

    // Create calendar event
    const { data: event, error } = await supabase
      .from('calendar_events')
      .insert({
        user_id: user.id,
        title,
        type,
        course_id,
        date,
        time,
        duration,
        description
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating calendar event:', error)
      return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
    }

    return NextResponse.json({ event }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/teacher/schedule:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}