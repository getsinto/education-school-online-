import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from './useUser'

export function useRequireAuth(redirectTo: string = '/login') {
  const { isAuthenticated, loading } = useUser()
  const router = useRouter()
  
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, loading, router, redirectTo])
  
  return { isAuthenticated, loading }
}