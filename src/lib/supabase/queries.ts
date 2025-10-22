// Database query utilities for St Haroon School Platform
import type { Database } from '@/types/supabase'
import type { 
  Course, 
  CourseWithDetails, 
  Enrollment, 
  EnrollmentWithDetails,
  Profile,
  LessonProgress,
  Assignment,
  AssignmentSubmission,
  Quiz,
  QuizAttempt,
  Notification,
  Review
} from '@/types'

type SupabaseClient = any // Replace with actual Supabase client type

/**
 * Course-related queries
 */
export class CourseQueries {
  constructor(private supabase: SupabaseClient) {}

  async getPublishedCourses(filters?: {
    category?: string
    level?: string
    search?: string
    limit?: number
    offset?: number
  }) {
    let query = this.supabase
      .from('courses')
      .select(`
        *,
        category:course_categories(*),
        teacher:profiles!teacher_id(*),
        reviews(rating),
        _count:enrollments(count)
      `)
      .eq('status', 'published')

    if (filters?.category) {
      query = query.eq('category_id', filters.category)
    }

    if (filters?.level) {
      query = query.eq('level', filters.level)
    }

    if (filters?.search) {
      query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
    }

    if (filters?.limit) {
      query = query.limit(filters.limit)
    }

    if (filters?.offset) {
      query = query.range(filters.offset, (filters.offset + (filters.limit || 10)) - 1)
    }

    return query.order('created_at', { ascending: false })
  }

  async getCourseBySlug(slug: string) {
    return this.supabase
      .from('courses')
      .select(`
        *,
        category:course_categories(*),
        teacher:profiles!teacher_id(*),
        lessons(*),
        reviews(*),
        _count:enrollments(count)
      `)
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
  }

  async getTeacherCourses(teacherId: string) {
    return this.supabase
      .from('courses')
      .select(`
        *,
        category:course_categories(*),
        _count:enrollments(count)
      `)
      .eq('teacher_id', teacherId)
      .order('created_at', { ascending: false })
  }
}/**
 
* Enrollment-related queries
 */
export class EnrollmentQueries {
  constructor(private supabase: SupabaseClient) {}

  async getStudentEnrollments(studentId: string) {
    return this.supabase
      .from('enrollments')
      .select(`
        *,
        course:courses(*),
        lesson_progress(*)
      `)
      .eq('student_id', studentId)
      .order('enrolled_at', { ascending: false })
  }

  async getCourseEnrollments(courseId: string) {
    return this.supabase
      .from('enrollments')
      .select(`
        *,
        student:profiles!student_id(*)
      `)
      .eq('course_id', courseId)
      .order('enrolled_at', { ascending: false })
  }

  async createEnrollment(studentId: string, courseId: string, paymentId?: string) {
    return this.supabase
      .from('enrollments')
      .insert({
        student_id: studentId,
        course_id: courseId,
        payment_id: paymentId
      })
      .select()
      .single()
  }

  async updateProgress(enrollmentId: string) {
    return this.supabase.rpc('update_course_progress', {
      enrollment_uuid: enrollmentId
    })
  }
}

/**
 * Lesson progress queries
 */
export class LessonProgressQueries {
  constructor(private supabase: SupabaseClient) {}

  async markLessonComplete(enrollmentId: string, lessonId: string, timeSpent?: number) {
    return this.supabase
      .from('lesson_progress')
      .upsert({
        enrollment_id: enrollmentId,
        lesson_id: lessonId,
        is_completed: true,
        time_spent: timeSpent || 0,
        completed_at: new Date().toISOString()
      })
      .select()
      .single()
  }

  async updateVideoPosition(enrollmentId: string, lessonId: string, position: number) {
    return this.supabase
      .from('lesson_progress')
      .upsert({
        enrollment_id: enrollmentId,
        lesson_id: lessonId,
        last_position: position
      })
      .select()
      .single()
  }

  async getLessonProgress(enrollmentId: string) {
    return this.supabase
      .from('lesson_progress')
      .select(`
        *,
        lesson:lessons(*)
      `)
      .eq('enrollment_id', enrollmentId)
      .order('lesson.order_index', { ascending: true })
  }
}/**
 
* Assignment queries
 */
export class AssignmentQueries {
  constructor(private supabase: SupabaseClient) {}

  async getCourseAssignments(courseId: string) {
    return this.supabase
      .from('assignments')
      .select(`
        *,
        course:courses(*),
        lesson:lessons(*),
        creator:profiles!created_by(*)
      `)
      .eq('course_id', courseId)
      .order('due_date', { ascending: true })
  }

  async getStudentAssignments(studentId: string) {
    return this.supabase
      .from('assignments')
      .select(`
        *,
        course:courses(*),
        submission:assignment_submissions!assignment_id(*)
      `)
      .eq('course.enrollments.student_id', studentId)
      .order('due_date', { ascending: true })
  }

  async submitAssignment(assignmentId: string, studentId: string, content: string, attachments?: any[]) {
    return this.supabase
      .from('assignment_submissions')
      .insert({
        assignment_id: assignmentId,
        student_id: studentId,
        content,
        attachments
      })
      .select()
      .single()
  }

  async gradeSubmission(submissionId: string, marks: number, feedback: string, graderId: string) {
    return this.supabase
      .from('assignment_submissions')
      .update({
        marks_obtained: marks,
        feedback,
        graded_by: graderId,
        graded_at: new Date().toISOString(),
        status: 'graded'
      })
      .eq('id', submissionId)
      .select()
      .single()
  }
}

/**
 * Quiz queries
 */
export class QuizQueries {
  constructor(private supabase: SupabaseClient) {}

  async getCourseQuizzes(courseId: string) {
    return this.supabase
      .from('quizzes')
      .select(`
        *,
        course:courses(*),
        lesson:lessons(*),
        creator:profiles!created_by(*)
      `)
      .eq('course_id', courseId)
      .order('created_at', { ascending: false })
  }

  async startQuizAttempt(quizId: string, studentId: string) {
    return this.supabase
      .from('quiz_attempts')
      .insert({
        quiz_id: quizId,
        student_id: studentId,
        status: 'in_progress'
      })
      .select()
      .single()
  }

  async submitQuizAttempt(attemptId: string, answers: any[], score: number, timeTaken: number) {
    return this.supabase
      .from('quiz_attempts')
      .update({
        answers,
        score,
        time_taken: timeTaken,
        submitted_at: new Date().toISOString(),
        status: 'completed'
      })
      .eq('id', attemptId)
      .select()
      .single()
  }
}/**

 * Notification queries
 */
export class NotificationQueries {
  constructor(private supabase: SupabaseClient) {}

  async getUserNotifications(userId: string, limit: number = 20) {
    return this.supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)
  }

  async markNotificationRead(notificationId: string) {
    return this.supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
  }

  async markAllNotificationsRead(userId: string) {
    return this.supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', userId)
      .eq('is_read', false)
  }

  async getUnreadCount(userId: string) {
    const { count } = await this.supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false)
    
    return count || 0
  }
}

/**
 * Review queries
 */
export class ReviewQueries {
  constructor(private supabase: SupabaseClient) {}

  async getCourseReviews(courseId: string) {
    return this.supabase
      .from('reviews')
      .select(`
        *,
        student:profiles!student_id(full_name, avatar_url)
      `)
      .eq('course_id', courseId)
      .order('created_at', { ascending: false })
  }

  async createReview(courseId: string, studentId: string, rating: number, comment?: string) {
    return this.supabase
      .from('reviews')
      .insert({
        course_id: courseId,
        student_id: studentId,
        rating,
        comment
      })
      .select()
      .single()
  }

  async updateReview(reviewId: string, rating: number, comment?: string) {
    return this.supabase
      .from('reviews')
      .update({
        rating,
        comment,
        updated_at: new Date().toISOString()
      })
      .eq('id', reviewId)
      .select()
      .single()
  }
}

/**
 * Analytics queries
 */
export class AnalyticsQueries {
  constructor(private supabase: SupabaseClient) {}

  async getDashboardStats(userId: string, role: string) {
    if (role === 'admin') {
      return this.getAdminStats()
    } else if (role === 'teacher') {
      return this.getTeacherStats(userId)
    } else if (role === 'student') {
      return this.getStudentStats(userId)
    }
  }

  private async getAdminStats() {
    const [courses, students, enrollments, revenue] = await Promise.all([
      this.supabase.from('courses').select('*', { count: 'exact', head: true }),
      this.supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
      this.supabase.from('enrollments').select('*', { count: 'exact', head: true }),
      this.supabase.from('payments').select('amount').eq('status', 'completed')
    ])

    const totalRevenue = revenue.data?.reduce((sum, payment) => sum + payment.amount, 0) || 0

    return {
      total_courses: courses.count || 0,
      total_students: students.count || 0,
      total_enrollments: enrollments.count || 0,
      total_revenue: totalRevenue
    }
  }

  private async getTeacherStats(teacherId: string) {
    const [courses, enrollments] = await Promise.all([
      this.supabase.from('courses').select('*', { count: 'exact', head: true }).eq('teacher_id', teacherId),
      this.supabase.from('enrollments').select('*', { count: 'exact', head: true }).eq('course.teacher_id', teacherId)
    ])

    return {
      total_courses: courses.count || 0,
      total_students: enrollments.count || 0
    }
  }

  private async getStudentStats(studentId: string) {
    const [enrollments, completedCourses] = await Promise.all([
      this.supabase.from('enrollments').select('*', { count: 'exact', head: true }).eq('student_id', studentId),
      this.supabase.from('enrollments').select('*', { count: 'exact', head: true }).eq('student_id', studentId).eq('status', 'completed')
    ])

    return {
      enrolled_courses: enrollments.count || 0,
      completed_courses: completedCourses.count || 0
    }
  }
}

// Export a factory function to create query instances
export function createQueries(supabase: SupabaseClient) {
  return {
    courses: new CourseQueries(supabase),
    enrollments: new EnrollmentQueries(supabase),
    lessonProgress: new LessonProgressQueries(supabase),
    assignments: new AssignmentQueries(supabase),
    quizzes: new QuizQueries(supabase),
    notifications: new NotificationQueries(supabase),
    reviews: new ReviewQueries(supabase),
    analytics: new AnalyticsQueries(supabase)
  }
}