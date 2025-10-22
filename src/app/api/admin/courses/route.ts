import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createRouteHandlerClient } from '@/lib/supabase/server'

const createCourseSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  description: z.string().optional(),
  thumbnail_url: z.string().url().optional(),
  price: z.number().min(0, 'Price must be non-negative'),
  discount_price: z.number().min(0).optional(),
  duration_weeks: z.number().min(1, 'Duration must be at least 1 week'),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  category_id: z.string().uuid().optional(),
  teacher_id: z.string().uuid('Invalid teacher ID'),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  is_featured: z.boolean().default(false),
})

async function checkAdminPermission(supabase: any) {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()

  if (sessionError || !session) {
    return { error: 'Not authenticated', status: 401 }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()

  if (profile?.role !== 'admin') {
    return { error: 'Insufficient permissions', status: 403 }
  }

  return { session }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createRouteHandlerClient()
    const permissionCheck = await checkAdminPermission(supabase)
    
    if (permissionCheck.error) {
      return NextResponse.json(
        { error: permissionCheck.error },
        { status: permissionCheck.status }
      )
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const status = searchParams.get('status') || ''
    const teacher = searchParams.get('teacher') || ''
    const sortBy = searchParams.get('sortBy') || 'created_at'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    let query = supabase
      .from('courses')
      .select(`
        *,
        category:course_categories(name),
        teacher:profiles!teacher_id(full_name),
        enrollments(count)
      `)

    // Apply filters
    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
    }
    if (category) {
      query = query.eq('category_id', category)
    }
    if (status) {
      query = query.eq('status', status)
    }
    if (teacher) {
      query = query.eq('teacher_id', teacher)
    }

    // Get total count for pagination
    const { count } = await supabase
      .from('courses')
      .select('*', { count: 'exact', head: true })

    // Apply sorting and pagination
    const { data: courses, error } = await query
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range((page - 1) * limit, page * limit - 1)

    if (error) {
      console.error('Error fetching courses:', error)
      return NextResponse.json(
        { error: 'Failed to fetch courses' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: courses,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
        hasNext: page < Math.ceil((count || 0) / limit),
        hasPrev: page > 1,
      }
    })

  } catch (error) {
    console.error('Courses API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createRouteHandlerClient()
    const permissionCheck = await checkAdminPermission(supabase)
    
    if (permissionCheck.error) {
      return NextResponse.json(
        { error: permissionCheck.error },
        { status: permissionCheck.status }
      )
    }

    const body = await request.json()
    
    // Validate input
    const validationResult = createCourseSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: 'Validation failed',
          details: validationResult.error.issues 
        },
        { status: 400 }
      )
    }

    const courseData = validationResult.data

    // Check if slug is unique
    const { data: existingCourse } = await supabase
      .from('courses')
      .select('id')
      .eq('slug', courseData.slug)
      .single()

    if (existingCourse) {
      return NextResponse.json(
        { error: 'Course slug already exists' },
        { status: 409 }
      )
    }

    // Verify teacher exists
    const { data: teacher } = await supabase
      .from('profiles')
      .select('id, role')
      .eq('id', courseData.teacher_id)
      .single()

    if (!teacher || teacher.role !== 'teacher') {
      return NextResponse.json(
        { error: 'Invalid teacher ID' },
        { status: 400 }
      )
    }

    // Create course
    const { data: newCourse, error: createError } = await supabase
      .from('courses')
      .insert(courseData)
      .select(`
        *,
        category:course_categories(name),
        teacher:profiles!teacher_id(full_name)
      `)
      .single()

    if (createError) {
      console.error('Error creating course:', createError)
      return NextResponse.json(
        { error: 'Failed to create course' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Course created successfully',
      data: newCourse
    }, { status: 201 })

  } catch (error) {
    console.error('Create course API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}