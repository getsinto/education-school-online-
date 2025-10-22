import { createServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createServerClient()
  
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  const user = session.user
  const userRole = user.user_metadata?.role || 'student'

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
            <h1 className="text-3xl font-heading font-bold text-gray-900 mb-4">
              Welcome to your Dashboard
            </h1>
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">User Information</h2>
              <div className="space-y-2">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {userRole}</p>
                <p><strong>Name:</strong> {user.user_metadata?.full_name || 'Not provided'}</p>
                <p><strong>Account Created:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-gray-600">
                This is a basic dashboard. The full dashboard implementation will be added based on your role: {userRole}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}