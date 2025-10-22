// Common types used throughout the application
import type { Database } from './supabase'

// Database table types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Course = Database['public']['Tables']['courses']['Row']
export type CourseCategory = Database['public']['Tables']['course_categories']['Row']
export type Lesson = Database['public']['Tables']['lessons']['Row']
export type Enrollment = Database['public']['Tables']['enrollments']['Row']
export type LessonProgress = Database['public']['Tables']['lesson_progress']['Row']
export type Assignment = Database['public']['Tables']['assignments']['Row']
export type AssignmentSubmission = Database['public']['Tables']['assignment_submissions']['Row']
export type Quiz = Database['public']['Tables']['quizzes']['Row']
export type QuizAttempt = Database['public']['Tables']['quiz_attempts']['Row']
export type Payment = Database['public']['Tables']['payments']['Row']
export type Announcement = Database['public']['Tables']['announcements']['Row']
export type Message = Database['public']['Tables']['messages']['Row']
export type Notification = Database['public']['Tables']['notifications']['Row']
export type ParentStudentRelation = Database['public']['Tables']['parent_student_relations']['Row']
export type ChatConversation = Database['public']['Tables']['chat_conversations']['Row']
export type Review = Database['public']['Tables']['reviews']['Row']

// Enum types
export type UserRole = Database['public']['Enums']['user_role']
export type CourseLevel = Database['public']['Enums']['course_level']
export type CourseStatus = Database['public']['Enums']['course_status']
export type EnrollmentStatus = Database['public']['Enums']['enrollment_status']
export type AssignmentSubmissionStatus = Database['public']['Enums']['assignment_submission_status']
export type QuizAttemptStatus = Database['public']['Enums']['quiz_attempt_status']
export type PaymentMethod = Database['public']['Enums']['payment_method']
export type PaymentStatus = Database['public']['Enums']['payment_status']
export type NotificationType = Database['public']['Enums']['notification_type']
export type AnnouncementTarget = Database['public']['Enums']['announcement_target']

// Extended types with relations
export interface CourseWithDetails extends Course {
  category?: CourseCategory
  teacher?: Profile
  lessons?: Lesson[]
  enrollments?: Enrollment[]
  reviews?: Review[]
  _count?: {
    lessons: number
    enrollments: number
    reviews: number
  }
}

export interface EnrollmentWithDetails extends Enrollment {
  course?: CourseWithDetails
  student?: Profile
  lesson_progress?: LessonProgress[]
}

export interface LessonWithProgress extends Lesson {
  progress?: LessonProgress
}

export interface AssignmentWithDetails extends Assignment {
  course?: Course
  lesson?: Lesson
  creator?: Profile
  submissions?: AssignmentSubmission[]
}

export interface AssignmentSubmissionWithDetails extends AssignmentSubmission {
  assignment?: Assignment
  student?: Profile
  grader?: Profile
}

export interface QuizWithDetails extends Quiz {
  course?: Course
  lesson?: Lesson
  creator?: Profile
  attempts?: QuizAttempt[]
}

export interface QuizAttemptWithDetails extends QuizAttempt {
  quiz?: Quiz
  student?: Profile
}

export interface MessageWithDetails extends Message {
  sender?: Profile
  receiver?: Profile
  replies?: Message[]
}

export interface NotificationWithDetails extends Notification {
  user?: Profile
}

// Quiz question types
export interface QuizQuestion {
  id: number
  question: string
  type: 'multiple_choice' | 'true_false' | 'short_answer' | 'essay'
  options?: string[]
  correct_answer?: number | string
  points: number
  explanation?: string
}

export interface QuizAnswer {
  question_id: number
  answer: string | number
  is_correct?: boolean
}

// Chat message types
export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

// File attachment types
export interface FileAttachment {
  id: string
  name: string
  url: string
  size: number
  type: string
  uploaded_at: string
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  email: string
  password: string
  confirmPassword: string
  fullName: string
  role: UserRole
}

export interface ForgotPasswordForm {
  email: string
}

export interface ResetPasswordForm {
  password: string
  confirmPassword: string
}

export interface ProfileUpdateForm {
  full_name: string
  phone?: string
  date_of_birth?: string
  address?: string
  city?: string
  country?: string
  bio?: string
}

export interface CourseCreateForm {
  title: string
  slug: string
  description?: string
  price: number
  discount_price?: number
  duration_weeks: number
  level: CourseLevel
  category_id?: string
  thumbnail_url?: string
  is_featured?: boolean
}

export interface LessonCreateForm {
  title: string
  description?: string
  content?: string
  video_url?: string
  video_duration?: number
  order_index: number
  is_free_preview?: boolean
  attachments?: FileAttachment[]
}

export interface AssignmentCreateForm {
  title: string
  description?: string
  due_date?: string
  total_marks: number
  lesson_id?: string
  attachments?: FileAttachment[]
}

export interface QuizCreateForm {
  title: string
  description?: string
  duration_minutes: number
  passing_score: number
  total_marks: number
  questions: QuizQuestion[]
  lesson_id?: string
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Search and filter types
export interface CourseFilters {
  category?: string
  level?: CourseLevel
  price_min?: number
  price_max?: number
  rating_min?: number
  is_featured?: boolean
  search?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  sort_by?: string
  sort_order?: 'asc' | 'desc'
}

// Dashboard statistics types
export interface DashboardStats {
  total_courses: number
  total_students: number
  total_enrollments: number
  total_revenue: number
  recent_enrollments: EnrollmentWithDetails[]
  popular_courses: CourseWithDetails[]
  recent_activities: any[]
}

export interface StudentDashboardStats {
  enrolled_courses: number
  completed_courses: number
  in_progress_courses: number
  total_assignments: number
  pending_assignments: number
  average_score: number
  recent_activities: any[]
}

export interface TeacherDashboardStats {
  total_courses: number
  total_students: number
  total_assignments: number
  pending_submissions: number
  average_rating: number
  recent_activities: any[]
}

// File upload types
export interface FileUpload {
  file: File
  progress: number
  status: 'pending' | 'uploading' | 'completed' | 'error'
  url?: string
  error?: string
}

// Progress tracking types
export interface ProgressData {
  enrollment_id: string
  course_id: string
  total_lessons: number
  completed_lessons: number
  progress_percentage: number
  time_spent: number
  last_accessed: string
}

// Analytics types
export interface CourseAnalytics {
  enrollment_trend: Array<{ date: string; count: number }>
  completion_rate: number
  average_rating: number
  revenue: number
  student_engagement: Array<{ lesson_id: string; completion_rate: number }>
}

// Error types
export interface ValidationError {
  field: string
  message: string
}

export interface ApiError {
  code: string
  message: string
  details?: any
}