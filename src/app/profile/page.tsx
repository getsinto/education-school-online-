'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Camera, Save, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useUser } from '@/hooks/useUser'
import { useRequireAuth } from '@/hooks/useRequireAuth'

const profileSchema = z.object({
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().optional(),
  date_of_birth: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  bio: z.string().optional(),
})

type ProfileForm = z.infer<typeof profileSchema>

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [notification, setNotification] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const { updateProfile } = useAuth()
  const { profile, loading } = useUser()
  const { isAuthenticated } = useRequireAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  })

  // Load profile data when available
  useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        date_of_birth: profile.date_of_birth || '',
        address: profile.address || '',
        city: profile.city || '',
        country: profile.country || '',
        bio: profile.bio || '',
      })
    }
  }, [profile, reset])

  const onSubmit = async (data: ProfileForm) => {
    setIsLoading(true)
    setNotification(null)

    try {
      const result = await updateProfile(data)

      if (result.error) {
        setNotification({
          type: 'error',
          message: result.error
        })
        return
      }

      setNotification({
        type: 'success',
        message: 'Profile updated successfully!'
      })

      // Clear notification after 3 seconds
      setTimeout(() => setNotification(null), 3000)

    } catch (error) {
      setNotification({
        type: 'error',
        message: 'An unexpected error occurred'
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-heading font-bold text-gray-900">
              Profile Settings
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Update your personal information and preferences.
            </p>
          </div>

          {notification && (
            <div className={`mx-6 mt-4 p-4 rounded-md flex items-center ${
              notification.type === 'success' 
                ? 'bg-success-50 border border-success-200 text-success-700'
                : 'bg-error-50 border border-error-200 text-error-700'
            }`}>
              {notification.type === 'success' ? (
                <CheckCircle className="h-5 w-5 mr-2" />
              ) : (
                <AlertCircle className="h-5 w-5 mr-2" />
              )}
              {notification.message}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center">
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt="Profile"
                      className="h-20 w-20 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-medium text-gray-600">
                      {profile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="absolute bottom-0 right-0 bg-primary-600 rounded-full p-1.5 text-white hover:bg-primary-700"
                >
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  Profile Photo
                </h3>
                <p className="text-sm text-gray-600">
                  Upload a new profile photo or change your existing one.
                </p>
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="full_name" className="form-label">
                  Full Name *
                </label>
                <input
                  {...register('full_name')}
                  type="text"
                  className="form-input"
                  disabled={isLoading}
                />
                {errors.full_name && (
                  <p className="form-error">{errors.full_name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="form-label">
                  Phone Number
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="form-input"
                  disabled={isLoading}
                />
                {errors.phone && (
                  <p className="form-error">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="date_of_birth" className="form-label">
                  Date of Birth
                </label>
                <input
                  {...register('date_of_birth')}
                  type="date"
                  className="form-input"
                  disabled={isLoading}
                />
                {errors.date_of_birth && (
                  <p className="form-error">{errors.date_of_birth.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="form-label">
                  City
                </label>
                <input
                  {...register('city')}
                  type="text"
                  className="form-input"
                  disabled={isLoading}
                />
                {errors.city && (
                  <p className="form-error">{errors.city.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="country" className="form-label">
                  Country
                </label>
                <input
                  {...register('country')}
                  type="text"
                  className="form-input"
                  disabled={isLoading}
                />
                {errors.country && (
                  <p className="form-error">{errors.country.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="address" className="form-label">
                Address
              </label>
              <input
                {...register('address')}
                type="text"
                className="form-input"
                disabled={isLoading}
              />
              {errors.address && (
                <p className="form-error">{errors.address.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="bio" className="form-label">
                Bio
              </label>
              <textarea
                {...register('bio')}
                rows={4}
                className="form-input"
                placeholder="Tell us about yourself..."
                disabled={isLoading}
              />
              {errors.bio && (
                <p className="form-error">{errors.bio.message}</p>
              )}
            </div>

            {/* Account Information (Read-only) */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Account Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    value={profile?.id || ''}
                    className="form-input bg-gray-50"
                    disabled
                  />
                </div>
                <div>
                  <label className="form-label">Role</label>
                  <input
                    type="text"
                    value={profile?.role || ''}
                    className="form-input bg-gray-50 capitalize"
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isLoading || !isDirty}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}