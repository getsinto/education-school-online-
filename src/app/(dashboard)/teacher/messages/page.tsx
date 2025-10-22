'use client'

import { useState, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  Star, 
  Trash2, 
  Reply, 
  Forward, 
  Paperclip,
  Send,
  Inbox,
  Mail,
  Archive
} from 'lucide-react'

interface Message {
  id: string
  subject: string
  sender: {
    id: string
    full_name: string
    email: string
    avatar_url?: string
  }
  recipient: {
    id: string
    full_name: string
    email: string
  }
  content: string
  attachments?: Array<{
    id: string
    name: string
    url: string
    size: number
  }>
  is_read: boolean
  is_starred: boolean
  created_at: string
  thread_id?: string
}

type MessageFolder = 'inbox' | 'sent' | 'starred' | 'archived'

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [activeFolder, setActiveFolder] = useState<MessageFolder>('inbox')
  const [searchTerm, setSearchTerm] = useState('')
  const [showCompose, setShowCompose] = useState(false)
  const [loading, setLoading] = useState(true)

  // Compose form state
  const [composeForm, setComposeForm] = useState({
    to: '',
    subject: '',
    content: '',
    attachments: [] as File[]
  })

  useEffect(() => {
    fetchMessages()
  }, [activeFolder])

  const fetchMessages = async () => {
    try {
      const response = await fetch(`/api/teacher/messages?folder=${activeFolder}`)
      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages || [])
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredMessages = messages.filter(message =>
    message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.sender.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.content.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const markAsRead = async (messageId: string) => {
    try {
      await fetch(`/api/teacher/messages/${messageId}/read`, {
        method: 'PATCH'
      })
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, is_read: true } : msg
      ))
    } catch (error) {
      console.error('Error marking message as read:', error)
    }
  }

  const toggleStar = async (messageId: string) => {
    try {
      const message = messages.find(m => m.id === messageId)
      await fetch(`/api/teacher/messages/${messageId}/star`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_starred: !message?.is_starred })
      })
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, is_starred: !msg.is_starred } : msg
      ))
    } catch (error) {
      console.error('Error toggling star:', error)
    }
  }

  const deleteMessage = async (messageId: string) => {
    try {
      await fetch(`/api/teacher/messages/${messageId}`, {
        method: 'DELETE'
      })
      setMessages(messages.filter(msg => msg.id !== messageId))
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(null)
      }
    } catch (error) {
      console.error('Error deleting message:', error)
    }
  }

  const sendMessage = async () => {
    try {
      const formData = new FormData()
      formData.append('to', composeForm.to)
      formData.append('subject', composeForm.subject)
      formData.append('content', composeForm.content)
      
      composeForm.attachments.forEach((file, index) => {
        formData.append(`attachments[${index}]`, file)
      })

      const response = await fetch('/api/teacher/messages', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        setShowCompose(false)
        setComposeForm({ to: '', subject: '', content: '', attachments: [] })
        fetchMessages()
      }
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setComposeForm(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }))
  }

  const removeAttachment = (index: number) => {
    setComposeForm(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }))
  }

  const folders = [
    { id: 'inbox' as MessageFolder, name: 'Inbox', icon: Inbox, count: messages.filter(m => !m.is_read).length },
    { id: 'sent' as MessageFolder, name: 'Sent', icon: Mail, count: 0 },
    { id: 'starred' as MessageFolder, name: 'Starred', icon: Star, count: messages.filter(m => m.is_starred).length },
    { id: 'archived' as MessageFolder, name: 'Archived', icon: Archive, count: 0 }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="animate-pulse">
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1">Communicate with your students</p>
        </div>
        <button
          onClick={() => setShowCompose(true)}
          className="btn-primary mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          Compose
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
            <nav className="space-y-2">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => setActiveFolder(folder.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFolder === folder.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center">
                    <folder.icon className="h-4 w-4 mr-3" />
                    {folder.name}
                  </div>
                  {folder.count > 0 && (
                    <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2 py-1 rounded-full">
                      {folder.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Messages List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-soft border border-gray-200">
            {/* Search */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Messages */}
            <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
              {filteredMessages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => {
                    setSelectedMessage(message)
                    if (!message.is_read) {
                      markAsRead(message.id)
                    }
                  }}
                  className={`p-4 cursor-pointer hover:bg-gray-50 ${
                    selectedMessage?.id === message.id ? 'bg-primary-50' : ''
                  } ${!message.is_read ? 'bg-blue-50' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm truncate ${
                          !message.is_read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'
                        }`}>
                          {message.sender.full_name}
                        </p>
                        {message.is_starred && (
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <p className={`text-sm truncate mt-1 ${
                        !message.is_read ? 'font-medium text-gray-900' : 'text-gray-600'
                      }`}>
                        {message.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 truncate">
                        {message.content}
                      </p>
                    </div>
                    <div className="ml-2 flex-shrink-0">
                      <p className="text-xs text-gray-500">
                        {new Date(message.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredMessages.length === 0 && (
              <div className="p-8 text-center">
                <Inbox className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No messages</h3>
                <p className="text-gray-600">
                  {searchTerm ? 'No messages match your search' : 'Your inbox is empty'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-lg shadow-soft border border-gray-200">
              {/* Message Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {selectedMessage.subject}
                    </h2>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center">
                        {selectedMessage.sender.avatar_url ? (
                          <img
                            src={selectedMessage.sender.avatar_url}
                            alt={selectedMessage.sender.full_name}
                            className="h-6 w-6 rounded-full"
                          />
                        ) : (
                          <div className="h-6 w-6 rounded-full bg-gray-300 flex items-center justify-center">
                            <span className="text-xs font-medium text-gray-700">
                              {selectedMessage.sender.full_name.charAt(0)}
                            </span>
                          </div>
                        )}
                        <span className="ml-2 text-sm text-gray-700">
                          {selectedMessage.sender.full_name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(selectedMessage.created_at).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleStar(selectedMessage.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <Star className={`h-4 w-4 ${
                        selectedMessage.is_starred ? 'text-yellow-500 fill-current' : 'text-gray-400'
                      }`} />
                    </button>
                    <button
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="p-6">
                <div className="prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {selectedMessage.content}
                  </p>
                </div>

                {/* Attachments */}
                {selectedMessage.attachments && selectedMessage.attachments.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Attachments</h4>
                    <div className="space-y-2">
                      {selectedMessage.attachments.map((attachment) => (
                        <div key={attachment.id} className="flex items-center gap-2 p-2 border border-gray-200 rounded-lg">
                          <Paperclip className="h-4 w-4 text-gray-400" />
                          <a
                            href={attachment.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary-600 hover:text-primary-700"
                          >
                            {attachment.name}
                          </a>
                          <span className="text-xs text-gray-500">
                            ({Math.round(attachment.size / 1024)} KB)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Reply Actions */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex gap-2">
                  <button className="btn-primary">
                    <Reply className="h-4 w-4 mr-2" />
                    Reply
                  </button>
                  <button className="btn-outline">
                    <Forward className="h-4 w-4 mr-2" />
                    Forward
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-8 text-center">
              <Inbox className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a message</h3>
              <p className="text-gray-600">Choose a message from the list to view its content</p>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Compose Message</h3>
                <button
                  onClick={() => setShowCompose(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <input
                  type="email"
                  value={composeForm.to}
                  onChange={(e) => setComposeForm(prev => ({ ...prev, to: e.target.value }))}
                  placeholder="Enter student email..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={composeForm.subject}
                  onChange={(e) => setComposeForm(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="Enter subject..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={composeForm.content}
                  onChange={(e) => setComposeForm(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Type your message..."
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Attachments</label>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                {composeForm.attachments.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {composeForm.attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          onClick={() => removeAttachment(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end gap-2">
              <button
                onClick={() => setShowCompose(false)}
                className="btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={sendMessage}
                className="btn-primary"
              >
                <Send className="h-4 w-4 mr-2" />
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}