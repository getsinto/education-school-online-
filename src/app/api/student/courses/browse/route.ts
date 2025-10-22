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

    // Get all published courses
    const { data: courses, error } = await supabase
      .from('courses')
      .select(`
        id,
        title,
        description,
        thumbnail,
        instructor_name,
        category,
        level,
        duration,
        price,
        status,
        created_at,
        profiles!courses_teacher_id_fkey(full_name)
      `)
      .eq('status', 'published')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching courses:', error)
      return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 })
    }

    // Get enrollment counts for each course
    const courseIds = courses?.map(c => c.id) || []
    const { data: enrollmentCounts } = await supabase
      .from('enrollments')
      .select('course_id')
      .in('course_id', courseIds)
      .eq('status', 'active')

    // Get average ratings for each course
    const { data: courseRatings } = await supabase
      .from('course_reviews')
      .select('course_id, rating')
      .in('course_id', courseIds)

    // Get student's enrollments to check if already enrolled
    const { data: studentEnrollments } = await supabase
      .from('enrollments')
      .select('course_id')
      .eq('student_id', user.id)
      .eq('status', 'active')

    const enrolledCourseIds = new Set(studentEnrollments?.map(e => e.course_id) || [])

    // Process courses with additional data
    const processedCourses = courses?.map(course => {
      // Calculate enrollment count
      const enrollmentCount = enrollmentCounts?.filter(e => e.course_id === course.id).length || 0
      
      // Calculate average rating
      const courseRatingData = courseRatings?.filter(r => r.course_id === course.id) || []
      const averageRating = courseRatingData.length > 0
        ? courseRatingData.reduce((sum, r) => sum + r.rating, 0) / courseRatingData.length
        : 0
      
      return {
        id: course.id,
        title: course.title,
        instructor: course.profiles?.full_name || course.instructor_name || 'Unknown',
        thumbnail: course.thumbnail,
        rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
        review_count: courseRatingData.length,
        price: course.price || 0,
        duration: course.duration || 'Self-paced',
        level: course.level || 'Beginner',
        enrollment_count: enrollmentCount,
        category: course.category || 'General',
        description: course.description || '',
        is_enrolled: enrolledCourseIds.has(course.id)
      }
    }) || []

    return NextResponse.json({ courses: processedCourses })
  } catch (error) {
    console.error('Error in GET /api/student/courses/browse:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}