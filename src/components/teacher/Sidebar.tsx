'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  BarChart3, 
  BookOpen, 
  Users, 
  FileText, 
  ClipboardList, 
  GraduationCap,
  MessageSquare, 
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
  Home
} from 'lucide-react'
import Logo from '@/components/ui/Logo'

const navigation = [
  { name: 'Dashboard', href: '/teacher', icon: BarChart3 },
  { name: 'My Courses', href: '/teacher/courses', icon: BookOpen },
  { name: 'My Students', href: '/teacher/students', icon: Users },
  { name: 'Assignments', href: '/teacher/assignments', icon: FileText },
  { name: 'Quizzes', href: '/teacher/quizzes', icon: ClipboardList },
  { name: 'Gradebook', href: '/teacher/gradebook', icon: GraduationCap },
  { name: 'Messages', href: '/teacher/messages', icon: MessageSquare },
  { name: 'Schedule', href: '/teacher/schedule', icon: Calendar },
  { name: 'Settings', href: '/teacher/settings', icon: Settings },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function TeacherSidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!collapsed ? (
          <Logo size="md" showText={true} href="/teacher" />
        ) : (
          <Logo size="sm" showText={false} href="/teacher" />
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-500" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              title={collapsed ? item.name : undefined}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'text-primary-700' : 'text-gray-500'}`} />
              {!collapsed && (
                <span className="ml-3">{item.name}</span>
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}