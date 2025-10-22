import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useRole } from './useRole'
import type { UserRole } from '@/types'

export function useRequireRole(
  requiredRole: UserRole | UserRole[],
  redirectTo: string = '/unauthorized'
) {
  const { hasRole, loading, role } = useRole()
  const router = useRouter()
  
  useEffect(() => {
    if (!loading && role && !hasRole(requiredRole)) {
      router.push(redirectTo)
    }
  }, [hasRole, loading, role, requiredRole, router, redirectTo])
  
  return { hasRole: hasRole(requiredRole), loading, role }
}