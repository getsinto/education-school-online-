import { useAuth } from './useAuth'

export function useUser() {
  const { user, profile, loading } = useAuth()
  
  return {
    user,
    profile,
    loading,
    isAuthenticated: !!user,
    role: profile?.role,
    fullName: profile?.full_name,
    avatarUrl: profile?.avatar_url,
  }
}