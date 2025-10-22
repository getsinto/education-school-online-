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

    // Get student's enrolled courses
    const { data: enrollments, error } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses(
          id,
          title,
          description,
          thumbnail,
          instructor_name,
          category,
          level,
          duration,
          profiles!courses_teacher_id_fkey(full_name)
        )
      `)
      .eq('student_id', user.id)
      .eq('status', 'active')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching enrollments:', error)
      return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 })
    }

    // Get progress for each course
    const courseIds = enrollments?.map(e => e.course_id) || []
    const { data: progressData } = await supabase
      .from('course_progress')
      .select('course_id, completion_percentage, last_accessed')
      .eq('student_id', user.id)
      .in('course_id', courseIds)

    // Get course ratings (if student has rated)
    const { data: ratings } = await supabase
      .from('course_reviews')
      .select('course_id, rating')
      .eq('student_id', user.id)
      .in('course_id', courseIds)

    // Process courses with progress and ratings
    const courses = enrollments?.map(enrollment => {
      const course = enrollment.courses
      const progress = progressData?.find(p => p.course_id === course.id)
      const rating = ratings?.find(r => r.course_id === course.id)
      
      // Determine status based on progress
      let status: 'not_started' | 'in_progress' | 'completed' = 'not_started'
      const completionPercentage = progress?.completion_percentage || 0
      
      if (completionPercentage === 100) {
        status = 'completed'
      } else if (completionPercentage > 0) {
        status = 'in_progress'
      }

      return {
        id: course.id,
        title: course.title,
        instructor: course.profiles?.full_name || course.instructor_name || 'Unknown',
        thumbnail: course.thumbnail,
        progress: completionPercentage,
        rating: rating?.rating,
        duration: course.duration,
        level: course.level,
        last_accessed: progress?.last_accessed || enrollment.created_at,
        status,
        category: course.category,
        enrollment_date: enrollment.created_at
      }
    }) || []

    return NextResponse.json({ courses })
  } catch (error) {
    console.error('Error in GET /api/student/courses:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}