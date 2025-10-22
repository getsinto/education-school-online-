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

    // Get parent-child relationships
    const { data: relationships, error } = await supabase
      .from('parent_child_relationships')
      .select(`
        child_id,
        relationship_type,
        status,
        verified_at,
        profiles!parent_child_relationships_child_id_fkey(
          id,
          full_name,
          email,
          avatar_url,
          date_of_birth
        )
      `)
      .eq('parent_id', user.id)
      .eq('status', 'verified')

    if (error) {
      console.error('Error fetching children:', error)
      return NextResponse.json({ error: 'Failed to fetch children' }, { status: 500 })
    }

    // Get additional data for each child
    const children = await Promise.all(
      (relationships || []).map(async (relationship) => {
        const childId = relationship.child_id
        const childProfile = relationship.profiles

        // Get enrolled courses count
        const { data: enrollments } = await supabase
          .from('enrollments')
          .select('id')
          .eq('student_id', childId)
          .eq('status', 'active')

        // Get overall progress
        const { data: progressData } = await supabase
          .from('course_progress')
          .select('completion_percentage')
          .eq('student_id', childId)

        const overallProgress = progressData && progressData.length > 0
          ? Math.round(progressData.reduce((sum, p) => sum + (p.completion_percentage || 0), 0) / progressData.length)
          : 0

        // Get last activity
        const { data: lastActivity } = await supabase
          .from('lesson_progress')
          .select('updated_at')
          .eq('student_id', childId)
          .order('updated_at', { ascending: false })
          .limit(1)

        // Calculate age from date of birth
        let age
        if (childProfile.date_of_birth) {
          const birthDate = new Date(childProfile.date_of_birth)
          const today = new Date()
          age = today.getFullYear() - birthDate.getFullYear()
          const monthDiff = today.getMonth() - birthDate.getMonth()
          if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--
          }
        }

        return {
          id: childProfile.id,
          full_name: childProfile.full_name,
          avatar_url: childProfile.avatar_url,
          age,
          grade_level: null, // Would need to add this field to profiles or calculate
          enrolled_courses_count: enrollments?.length || 0,
          overall_progress: overallProgress,
          last_active: lastActivity?.[0]?.updated_at,
          status: overallProgress > 0 ? 'active' : 'inactive',
          verification_status: relationship.status
        }
      })
    )

    return NextResponse.json({ children })
  } catch (error) {
    console.error('Error in GET /api/parent/children:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}