import { Resend } from 'resend'

if (!process.env.RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is not set in environment variables')
}

export const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'noreply@stharoonschool.com'
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'St Haroon Online School'

export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: EmailTemplate) {
  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
      text,
    })

    return {
      success: true,
      id: result.data?.id,
    }
  } catch (error) {
    console.error('Email sending failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Email sending failed',
    }
  }
}

export async function sendWelcomeEmail(to: string, name: string, role: string) {
  const subject = `Welcome to ${APP_NAME}!`
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Welcome to ${APP_NAME}</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #2563eb;">Welcome to ${APP_NAME}!</h1>
          
          <p>Dear ${name},</p>
          
          <p>Welcome to ${APP_NAME}! We're excited to have you join our learning community as a ${role}.</p>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1e40af;">Getting Started</h3>
            <ul>
              <li>Complete your profile setup</li>
              <li>Explore available courses</li>
              <li>Join our community discussions</li>
              <li>Contact support if you need help</li>
            </ul>
          </div>
          
          <p>If you have any questions or need assistance, please don't hesitate to reach out to our support team.</p>
          
          <p>Best regards,<br>The ${APP_NAME} Team</p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          <p style="font-size: 12px; color: #6b7280;">
            This email was sent to ${to}. If you didn't create an account with us, please ignore this email.
          </p>
        </div>
      </body>
    </html>
  `

  const text = `
    Welcome to ${APP_NAME}!
    
    Dear ${name},
    
    Welcome to ${APP_NAME}! We're excited to have you join our learning community as a ${role}.
    
    Getting Started:
    - Complete your profile setup
    - Explore available courses
    - Join our community discussions
    - Contact support if you need help
    
    If you have any questions or need assistance, please don't hesitate to reach out to our support team.
    
    Best regards,
    The ${APP_NAME} Team
  `

  return sendEmail({ to, subject, html, text })
}

export async function sendPasswordResetEmail(to: string, resetLink: string) {
  const subject = 'Reset Your Password'
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Reset Your Password</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #2563eb;">Reset Your Password</h1>
          
          <p>You requested to reset your password for your ${APP_NAME} account.</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetLink}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Reset Password
            </a>
          </div>
          
          <p>If the button doesn't work, copy and paste this link into your browser:</p>
          <p style="word-break: break-all; color: #2563eb;">${resetLink}</p>
          
          <p><strong>This link will expire in 1 hour.</strong></p>
          
          <p>If you didn't request this password reset, please ignore this email. Your password will remain unchanged.</p>
          
          <p>Best regards,<br>The ${APP_NAME} Team</p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          <p style="font-size: 12px; color: #6b7280;">
            This email was sent to ${to}. If you didn't request a password reset, please ignore this email.
          </p>
        </div>
      </body>
    </html>
  `

  return sendEmail({ to, subject, html })
}

export async function sendCourseEnrollmentEmail(
  to: string,
  studentName: string,
  courseName: string,
  courseUrl: string
) {
  const subject = `Enrollment Confirmed: ${courseName}`
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Course Enrollment Confirmed</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #10b981;">Enrollment Confirmed!</h1>
          
          <p>Dear ${studentName},</p>
          
          <p>Congratulations! You have successfully enrolled in <strong>${courseName}</strong>.</p>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981;">
            <h3 style="margin-top: 0; color: #059669;">What's Next?</h3>
            <ul>
              <li>Access your course materials</li>
              <li>Join course discussions</li>
              <li>Complete assignments on time</li>
              <li>Track your progress</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${courseUrl}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Access Course
            </a>
          </div>
          
          <p>We're excited to support you on your learning journey!</p>
          
          <p>Best regards,<br>The ${APP_NAME} Team</p>
        </div>
      </body>
    </html>
  `

  return sendEmail({ to, subject, html })
}

export async function sendAssignmentReminderEmail(
  to: string,
  studentName: string,
  assignmentTitle: string,
  dueDate: string,
  courseUrl: string
) {
  const subject = `Assignment Reminder: ${assignmentTitle}`
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Assignment Reminder</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #f59e0b;">Assignment Reminder</h1>
          
          <p>Dear ${studentName},</p>
          
          <p>This is a friendly reminder that your assignment <strong>"${assignmentTitle}"</strong> is due soon.</p>
          
          <div style="background-color: #fffbeb; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <h3 style="margin-top: 0; color: #d97706;">Due Date: ${dueDate}</h3>
            <p>Don't forget to submit your assignment before the deadline to avoid any late penalties.</p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${courseUrl}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Submit Assignment
            </a>
          </div>
          
          <p>If you have any questions or need help, please don't hesitate to reach out to your instructor or our support team.</p>
          
          <p>Best regards,<br>The ${APP_NAME} Team</p>
        </div>
      </body>
    </html>
  `

  return sendEmail({ to, subject, html })
}