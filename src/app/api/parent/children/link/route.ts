import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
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

    const body = await request.json()
    const { student_email, relationship } = body

    if (!student_email || !relationship) {
      return NextResponse.json({ error: 'Student email and relationship are required' }, { status: 400 })
    }

    // Find student by email
    const { data: student } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('email', student_email)
      .eq('role', 'student')
      .single()

    if (!student) {
      return NextResponse.json({ error: 'Student not found with this email' }, { status: 404 })
    }

    // Check if relationship already exists
    const { data: existingRelationship } = await supabase
      .from('parent_child_relationships')
      .select('id, status')
      .eq('parent_id', user.id)
      .eq('child_id', student.id)
      .single()

    if (existingRelationship) {
      if (existingRelationship.status === 'verified') {
        return NextResponse.json({ error: 'Child is already linked to your account' }, { status: 400 })
      } else if (existingRelationship.status === 'pending') {
        return NextResponse.json({ error: 'Link request is already pending verification' }, { status: 400 })
      }
    }

    // Generate verification code
    const verificationCode = Math.random().toString(36).substring(2, 8).toUpperCase()

    // Create or update parent-child relationship
    const { error: relationshipError } = await supabase
      .from('parent_child_relationships')
      .upsert({
        parent_id: user.id,
        child_id: student.id,
        relationship_type: relationship,
        status: 'pending',
        verification_code: verificationCode,
        created_at: new Date().toISOString()
      })

    if (relationshipError) {
      console.error('Error creating relationship:', relationshipError)
      return NextResponse.json({ error: 'Failed to create link request' }, { status: 500 })
    }

    // Create notification for student
    await supabase
      .from('notifications')
      .insert({
        user_id: student.id,
        title: 'Parent Link Request',
        message: `A parent wants to link to your account. Verification code: ${verificationCode}`,
        type: 'info',
        is_read: false
      })

    // In a real application, you would send an email here
    // For now, we'll just return success
    
    return NextResponse.json({ 
      message: 'Verification code sent to student',
      student_name: student.full_name
    })
  } catch (error) {
    console.error('Error in POST /api/parent/children/link:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}