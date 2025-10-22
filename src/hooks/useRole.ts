import { useUser } from './useUser'
import type { UserRole } from '@/types'

export function useRole() {
  const { role, loading } = useUser()
  
  const hasRole = (requiredRole: UserRole | UserRole[]) => {
    if (!role) return false
    
    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(role)
    }
    
    return role === requiredRole
  }
  
  const isAdmin = () => hasRole('admin')
  const isTeacher = () => hasRole('teacher')
  const isStudent = () => hasRole('student')
  const isParent = () => hasRole('parent')
  
  const canAccessAdminRoutes = () => isAdmin()
  const canAccessTeacherRoutes = () => hasRole(['admin', 'teacher'])
  const canAccessStudentRoutes = () => hasRole(['admin', 'teacher', 'student'])
  const canAccessParentRoutes = () => hasRole(['admin', 'parent'])
  
  const canManageCourses = () => hasRole(['admin', 'teacher'])
  const canViewAllStudents = () => hasRole(['admin', 'teacher'])
  const canGradeAssignments = () => hasRole(['admin', 'teacher'])
  const canCreateAnnouncements = () => hasRole(['admin', 'teacher'])
  
  return {
    role,
    loading,
    hasRole,
    isAdmin,
    isTeacher,
    isStudent,
    isParent,
    canAccessAdminRoutes,
    canAccessTeacherRoutes,
    canAccessStudentRoutes,
    canAccessParentRoutes,
    canManageCourses,
    canViewAllStudents,
    canGradeAssignments,
    canCreateAnnouncements,
  }
}