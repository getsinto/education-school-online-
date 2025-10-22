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
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const courseId = searchParams.get('courseId') || ''
    const progress = searchParams.get('progress') || ''

    // First, get teacher's courses
    const { data: teacherCourses } = await supabase
      .from('courses')
      .select('id')
      .eq('teacher_id', session.user.id)

    const courseIds = teacherCourses?.map(c => c.id) || []

    if (courseIds.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrev: false,
        }
      })
    }

    // Get students enrolled in teacher's courses
    let enrollmentQuery = supabase
      .from('enrollments')
      .select(`
        student_id,
        course_id,
        progress_percentage,
        enrolled_at,
        status,
        student:profiles!student_id(
          id,
          full_name,
          email,
          created_at
        ),
        course:courses!course_id(
          id,
          title
        )
      `)
      .in('course_id', courseIds)

    // Apply course filter if specified
    if (courseId) {
      enrollmentQuery = enrollmentQuery.eq('course_id', courseId)
    }

    const { data: enrollments, error: enrollmentError } = await enrollmentQuery

    if (enrollmentError) {
      console.error('Error fetching enrollments:', enrollmentError)
      return NextResponse.json(
        { error: 'Failed to fetch students' },
        { status: 500 }
      )
    }

    // Group enrollments by student
    const studentMap = new Map()
    
    enrollments?.forEach(enrollment => {
      const studentId = enrollment.student_id
      
      if (!studentMap.has(studentId)) {
        studentMap.set(studentId, {
          id: enrollment.student.id,
          full_name: enrollment.student.full_name,
          email: enrollment.student.email,
          created_at: enrollment.student.created_at,
          enrollments: [],
          total_enrollments: 0,
          average_progress: 0,
          last_active: enrollment.enrolled_at, // Mock data - would come from activity tracking
        })
      }

      const student = studentMap.get(studentId)
      student.enrollments.push({
        course_title: enrollment.course.title,
        progress_percentage: enrollment.progress_percentage,
        enrolled_at: enrollment.enrolled_at,
        status: enrollment.status
      })
    })

    // Calculate averages and apply filters
    let students = Array.from(studentMap.values()).map(student => {
      student.total_enrollments = student.enrollments.length
      student.average_progress = student.enrollments.length > 0
        ? Math.round(student.enrollments.reduce((sum, e) => sum + e.progress_percentage, 0) / student.enrollments.length)
        : 0
      
      return student
    })

    // Apply search filter
    if (search) {
      students = students.filter(student => 
        student.full_name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Apply progress filter
    if (progress) {
      students = students.filter(student => {
        switch (progress) {
          case 'high':
            return student.average_progress >= 80
          case 'medium':
            return student.average_progress >= 50 && student.average_progress < 80
          case 'low':
            return student.average_progress < 50
          default:
            return true
        }
      })
    }

    // Apply pagination
    const total = students.length
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedStudents = students.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: paginatedStudents,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      }
    })

  } catch (error) {
    console.error('Teacher students API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}