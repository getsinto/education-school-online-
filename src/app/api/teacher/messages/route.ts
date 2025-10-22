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
    const folder = searchParams.get('folder') || 'inbox'

    let query = supabase
      .from('messages')
      .select(`
        *,
        sender:profiles!messages_sender_id_fkey(id, full_name, email, avatar_url),
        recipient:profiles!messages_recipient_id_fkey(id, full_name, email)
      `)

    // Filter by folder
    switch (folder) {
      case 'inbox':
        query = query.eq('recipient_id', user.id)
        break
      case 'sent':
        query = query.eq('sender_id', user.id)
        break
      case 'starred':
        query = query.eq('recipient_id', user.id).eq('is_starred', true)
        break
      case 'archived':
        query = query.eq('recipient_id', user.id).eq('is_archived', true)
        break
      default:
        query = query.eq('recipient_id', user.id)
    }

    const { data: messages, error } = await query
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) {
      console.error('Error fetching messages:', error)
      return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
    }

    return NextResponse.json({ messages: messages || [] })
  } catch (error) {
    console.error('Error in GET /api/teacher/messages:', error)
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

    const formData = await request.formData()
    const to = formData.get('to') as string
    const subject = formData.get('subject') as string
    const content = formData.get('content') as string

    // Validate required fields
    if (!to || !subject || !content) {
      return NextResponse.json({ error: 'To, subject, and content are required' }, { status: 400 })
    }

    // Find recipient by email
    const { data: recipient } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', to)
      .single()

    if (!recipient) {
      return NextResponse.json({ error: 'Recipient not found' }, { status: 404 })
    }

    // Handle attachments (if any)
    const attachments = []
    const attachmentFiles = formData.getAll('attachments') as File[]
    
    for (const file of attachmentFiles) {
      if (file && file.size > 0) {
        // Upload to storage (implement based on your storage solution)
        // For now, we'll skip file upload implementation
        attachments.push({
          name: file.name,
          size: file.size,
          url: '#' // Replace with actual upload URL
        })
      }
    }

    // Create message
    const { data: message, error } = await supabase
      .from('messages')
      .insert({
        sender_id: user.id,
        recipient_id: recipient.id,
        subject,
        content,
        attachments: attachments.length > 0 ? attachments : null
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating message:', error)
      return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
    }

    return NextResponse.json({ message }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/teacher/messages:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}