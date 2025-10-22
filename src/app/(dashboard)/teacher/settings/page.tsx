'use client'

import { useState, useEffect } from 'react'
import { 
  User, 
  Lock, 
  Bell, 
  Settings as SettingsIcon,
  Camera,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'
import { useUser } from '@/hooks/useUser'

interface TeacherProfile {
  id: string
  full_name: string
  email: string
  bio?: string
  specialization?: string
  phone?: string
  avatar_url?: string
  social_links?: {
    linkedin?: string
    twitter?: string
    website?: string
  }
}

interface NotificationSettings {
  email_notifications: {
    new_enrollments: boolean
    assignment_submissions: boolean
    quiz_completions: boolean
    messages: boolean
    course_reviews: boolean
  }
  push_notifications: {
    enabled: boolean
    new_messages: boolean
    assignment_due: boolean
    student_activity: boolean
  }
  notification_frequency: 'immediate' | 'daily' | 'weekly'
}

interface TeachingPreferences {
  default_course_settings: {
    auto_approve_enrollments: boolean
    allow_course_reviews: boolean
    show_instructor_info: boolean
  }
  grading_preferences: {
    auto_grade_quizzes: boolean
    grade_scale: 'percentage' | 'letter' | 'points'
    passing_grade: number
  }
  communication_preferences: {
    allow_student_messages: boolean
    response_time_expectation: string
  }
}

type TabType = 'profile' | 'security' | 'notifications' | 'teaching'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('profile')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { profile: userProfile } = useUser()

  // Profile state
  const [profile, setProfile] = useState<TeacherProfile>({
    id: '',
    full_name: '',
    email: '',
    bio: '',
    specialization: '',
    phone: '',
    avatar_url: '',
    social_links: {
      linkedin: '',
      twitter: '',
      website: ''
    }
  })

  // Security state
  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  })

  // Notifications state
  const [notifications, setNotifications] = useState<NotificationSettings>({
    email_notifications: {
      new_enrollments: true,
      assignment_submissions: true,
      quiz_completions: true,
      messages: true,
      course_reviews: true
    },
    push_notifications: {
      enabled: true,
      new_messages: true,
      assignment_due: true,
      student_activity: false
    },
    notification_frequency: 'immediate'
  })

  // Teaching preferences state
  const [teachingPrefs, setTeachingPrefs] = useState<TeachingPreferences>({
    default_course_settings: {
      auto_approve_enrollments: true,
      allow_course_reviews: true,
      show_instructor_info: true
    },
    grading_preferences: {
      auto_grade_quizzes: true,
      grade_scale: 'percentage',
      passing_grade: 70
    },
    communication_preferences: {
      allow_student_messages: true,
      response_time_expectation: '24 hours'
    }
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/teacher/profile')
      if (response.ok) {
        const data = await response.json()
        setProfile(data.profile || {})
        setNotifications(data.notifications || notifications)
        setTeachingPrefs(data.teaching_preferences || teachingPrefs)
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const saveProfile = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/teacher/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      })

      if (response.ok) {
        // Show success message
        console.log('Profile updated successfully')
      }
    } catch (error) {
      console.error('Error updating profile:', error)
    } finally {
      setSaving(false)
    }
  }

  const changePassword = async () => {
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      alert('New passwords do not match')
      return
    }

    setSaving(true)
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          current_password: passwordForm.current_password,
          new_password: passwordForm.new_password
        })
      })

      if (response.ok) {
        setPasswordForm({ current_password: '', new_password: '', confirm_password: '' })
        console.log('Password changed successfully')
      }
    } catch (error) {
      console.error('Error changing password:', error)
    } finally {
      setSaving(false)
    }
  }

  const saveNotifications = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/teacher/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notifications })
      })

      if (response.ok) {
        console.log('Notification settings updated successfully')
      }
    } catch (error) {
      console.error('Error updating notifications:', error)
    } finally {
      setSaving(false)
    }
  }

  const saveTeachingPreferences = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/teacher/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teaching_preferences: teachingPrefs })
      })

      if (response.ok) {
        console.log('Teaching preferences updated successfully')
      }
    } catch (error) {
      console.error('Error updating teaching preferences:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('avatar', file)

    try {
      const response = await fetch('/api/teacher/profile/avatar', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        setProfile(prev => ({ ...prev, avatar_url: data.avatar_url }))
      }
    } catch (error) {
      console.error('Error uploading avatar:', error)
    }
  }

  const tabs = [
    { id: 'profile' as TabType, name: 'Profile Information', icon: User },
    { id: 'security' as TabType, name: 'Password & Security', icon: Lock },
    { id: 'notifications' as TabType, name: 'Notifications', icon: Bell },
    { id: 'teaching' as TabType, name: 'Teaching Preferences', icon: SettingsIcon }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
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
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="h-4 w-4 mr-3" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-soft border border-gray-200">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
                
                <div className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      {profile.avatar_url ? (
                        <img
                          src={profile.avatar_url}
                          alt={profile.full_name}
                          className="h-20 w-20 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center">
                          <User className="h-8 w-8 text-gray-600" />
                        </div>
                      )}
                      <label className="absolute bottom-0 right-0 bg-primary-600 rounded-full p-2 cursor-pointer hover:bg-primary-700">
                        <Camera className="h-3 w-3 text-white" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Profile Photo</h4>
                      <p className="text-sm text-gray-600">Upload a professional photo</p>
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profile.full_name}
                        onChange={(e) => setProfile(prev => ({ ...prev, full_name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        value={profile.phone || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                      <input
                        type="text"
                        value={profile.specialization || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, specialization: e.target.value }))}
                        placeholder="e.g., Mathematics, Physics"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <textarea
                      value={profile.bio || ''}
                      onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                      rows={4}
                      placeholder="Tell students about yourself..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  {/* Social Links */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Social Links</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
                        <input
                          type="url"
                          value={profile.social_links?.linkedin || ''}
                          onChange={(e) => setProfile(prev => ({
                            ...prev,
                            social_links: { ...prev.social_links, linkedin: e.target.value }
                          }))}
                          placeholder="https://linkedin.com/in/username"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                        <input
                          type="url"
                          value={profile.social_links?.website || ''}
                          onChange={(e) => setProfile(prev => ({
                            ...prev,
                            social_links: { ...prev.social_links, website: e.target.value }
                          }))}
                          placeholder="https://yourwebsite.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={saveProfile}
                      disabled={saving}
                      className="btn-primary"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Password & Security</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Change Password</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                        <div className="relative">
                          <input
                            type={showPasswords.current ? 'text' : 'password'}
                            value={passwordForm.current_password}
                            onChange={(e) => setPasswordForm(prev => ({ ...prev, current_password: e.target.value }))}
                            className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPasswords(prev => ({ ...prev, current: !prev.current }))}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          >
                            {showPasswords.current ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                        <div className="relative">
                          <input
                            type={showPasswords.new ? 'text' : 'password'}
                            value={passwordForm.new_password}
                            onChange={(e) => setPasswordForm(prev => ({ ...prev, new_password: e.target.value }))}
                            className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          >
                            {showPasswords.new ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                        <div className="relative">
                          <input
                            type={showPasswords.confirm ? 'text' : 'password'}
                            value={passwordForm.confirm_password}
                            onChange={(e) => setPasswordForm(prev => ({ ...prev, confirm_password: e.target.value }))}
                            className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          >
                            {showPasswords.confirm ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <button
                        onClick={changePassword}
                        disabled={saving}
                        className="btn-primary"
                      >
                        {saving ? 'Changing...' : 'Change Password'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
                
                <div className="space-y-6">
                  {/* Email Notifications */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Email Notifications</h4>
                    <div className="space-y-3">
                      {Object.entries(notifications.email_notifications).map(([key, value]) => (
                        <label key={key} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={(e) => setNotifications(prev => ({
                              ...prev,
                              email_notifications: {
                                ...prev.email_notifications,
                                [key]: e.target.checked
                              }
                            }))}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="ml-2 text-sm text-gray-700 capitalize">
                            {key.replace(/_/g, ' ')}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Notification Frequency */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Notification Frequency</h4>
                    <select
                      value={notifications.notification_frequency}
                      onChange={(e) => setNotifications(prev => ({
                        ...prev,
                        notification_frequency: e.target.value as any
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="immediate">Immediate</option>
                      <option value="daily">Daily Digest</option>
                      <option value="weekly">Weekly Summary</option>
                    </select>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={saveNotifications}
                      disabled={saving}
                      className="btn-primary"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Teaching Preferences Tab */}
            {activeTab === 'teaching' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Teaching Preferences</h3>
                
                <div className="space-y-6">
                  {/* Course Settings */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Default Course Settings</h4>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={teachingPrefs.default_course_settings.auto_approve_enrollments}
                          onChange={(e) => setTeachingPrefs(prev => ({
                            ...prev,
                            default_course_settings: {
                              ...prev.default_course_settings,
                              auto_approve_enrollments: e.target.checked
                            }
                          }))}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Auto-approve student enrollments</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={teachingPrefs.default_course_settings.allow_course_reviews}
                          onChange={(e) => setTeachingPrefs(prev => ({
                            ...prev,
                            default_course_settings: {
                              ...prev.default_course_settings,
                              allow_course_reviews: e.target.checked
                            }
                          }))}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Allow course reviews</span>
                      </label>
                    </div>
                  </div>

                  {/* Grading Preferences */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Grading Preferences</h4>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={teachingPrefs.grading_preferences.auto_grade_quizzes}
                          onChange={(e) => setTeachingPrefs(prev => ({
                            ...prev,
                            grading_preferences: {
                              ...prev.grading_preferences,
                              auto_grade_quizzes: e.target.checked
                            }
                          }))}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Auto-grade multiple choice quizzes</span>
                      </label>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Grade Scale</label>
                        <select
                          value={teachingPrefs.grading_preferences.grade_scale}
                          onChange={(e) => setTeachingPrefs(prev => ({
                            ...prev,
                            grading_preferences: {
                              ...prev.grading_preferences,
                              grade_scale: e.target.value as any
                            }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="percentage">Percentage (0-100%)</option>
                          <option value="letter">Letter Grade (A-F)</option>
                          <option value="points">Points</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Passing Grade (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={teachingPrefs.grading_preferences.passing_grade}
                          onChange={(e) => setTeachingPrefs(prev => ({
                            ...prev,
                            grading_preferences: {
                              ...prev.grading_preferences,
                              passing_grade: parseInt(e.target.value)
                            }
                          }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={saveTeachingPreferences}
                      disabled={saving}
                      className="btn-primary"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}