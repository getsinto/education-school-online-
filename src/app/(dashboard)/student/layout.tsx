'use client'

import { useState } from 'react'
import { useRequireRole } from '@/hooks/useRequireRole'
import { StudentSidebar } from '@/components/student/Sidebar'
import { StudentNavbar } from '@/components/student/Navbar'

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  
  // Require student role
  const { hasRole, loading } = useRequireRole(['student'])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!hasRole) {
    return null // Will redirect via useRequireRole
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <StudentSidebar 
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <StudentNavbar onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}