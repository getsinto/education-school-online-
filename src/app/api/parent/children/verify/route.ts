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
    const { student_email, verification_code, relationship } = body

    if (!student_email || !verification_code) {
      return NextResponse.json({ error: 'Student email and verification code are required' }, { status: 400 })
    }

    // Find student by email
    const { data: student } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('email', student_email)
      .eq('role', 'student')
      .single()

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    // Find pending relationship with verification code
    const { data: relationship_record } = await supabase
      .from('parent_child_relationships')
      .select('id, verification_code, status')
      .eq('parent_id', user.id)
      .eq('child_id', student.id)
      .eq('status', 'pending')
      .single()

    if (!relationship_record) {
      return NextResponse.json({ error: 'No pending link request found' }, { status: 404 })
    }

    if (relationship_record.verification_code !== verification_code.toUpperCase()) {
      return NextResponse.json({ error: 'Invalid verification code' }, { status: 400 })
    }

    // Update relationship status to verified
    const { error: updateError } = await supabase
      .from('parent_child_relationships')
      .update({
        status: 'verified',
        verified_at: new Date().toISOString(),
        verification_code: null // Clear the code after verification
      })
      .eq('id', relationship_record.id)

    if (updateError) {
      console.error('Error updating relationship:', updateError)
      return NextResponse.json({ error: 'Failed to verify link' }, { status: 500 })
    }

    // Create success notification for student
    await supabase
      .from('notifications')
      .insert({
        user_id: student.id,
        title: 'Parent Account Linked',
        message: `Your account has been successfully linked to a parent account.`,
        type: 'success',
        is_read: false
      })

    // Create success notification for parent
    await supabase
      .from('notifications')
      .insert({
        user_id: user.id,
        title: 'Child Account Linked',
        message: `Successfully linked ${student.full_name}'s account.`,
        type: 'success',
        is_read: false
      })

    return NextResponse.json({ 
      message: 'Child account successfully linked',
      child_name: student.full_name
    })
  } catch (error) {
    console.error('Error in POST /api/parent/children/verify:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}