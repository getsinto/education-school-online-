const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'St Haroon Online School'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export interface EmailTemplate {
  subject: string
  html: string
  text: string
}

export function getWelcomeEmailTemplate(name: string, role: string): EmailTemplate {
  const subject = `Welcome to ${APP_NAME}!`
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f8fafc; padding: 30px; }
          .button { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to ${APP_NAME}!</h1>
          </div>
          
          <div class="content">
            <p>Dear ${name},</p>
            
            <p>Welcome to ${APP_NAME}! We're excited to have you join our learning community as a ${role}.</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981;">
              <h3 style="margin-top: 0; color: #059669;">Getting Started</h3>
              <ul>
                <li>Complete your profile setup</li>
                <li>Explore available courses</li>
                <li>Join our community discussions</li>
                <li>Contact support if you need help</li>
              </ul>
            </div>
            
            <div style="text-align: center;">
              <a href="${APP_URL}/dashboard" class="button">Go to Dashboard</a>
            </div>
            
            <p>If you have any questions or need assistance, please don't hesitate to reach out to our support team.</p>
            
            <p>Best regards,<br>The ${APP_NAME} Team</p>
          </div>
          
          <div class="footer">
            <p>This email was sent to you because you created an account with ${APP_NAME}.</p>
            <p>&copy; 2024 ${APP_NAME}. All rights reserved.</p>
          </div>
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
    
    Visit your dashboard: ${APP_URL}/dashboard
    
    If you have any questions or need assistance, please don't hesitate to reach out to our support team.
    
    Best regards,
    The ${APP_NAME} Team
  `

  return { subject, html, text }
}

export function getEmailVerificationTemplate(name: string, verificationUrl: string): EmailTemplate {
  const subject = 'Verify Your Email Address'
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f8fafc; padding: 30px; }
          .button { display: inline-block; background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Verify Your Email</h1>
          </div>
          
          <div class="content">
            <p>Hello ${name},</p>
            
            <p>Thank you for signing up for ${APP_NAME}! To complete your registration, please verify your email address by clicking the button below.</p>
            
            <div style="text-align: center;">
              <a href="${verificationUrl}" class="button">Verify Email Address</a>
            </div>
            
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #2563eb;">${verificationUrl}</p>
            
            <p><strong>This link will expire in 24 hours.</strong></p>
            
            <p>If you didn't create an account with us, please ignore this email.</p>
            
            <p>Best regards,<br>The ${APP_NAME} Team</p>
          </div>
          
          <div class="footer">
            <p>This email was sent to verify your email address for ${APP_NAME}.</p>
          </div>
        </div>
      </body>
    </html>
  `

  const text = `
    Verify Your Email - ${APP_NAME}
    
    Hello ${name},
    
    Thank you for signing up for ${APP_NAME}! To complete your registration, please verify your email address by visiting:
    
    ${verificationUrl}
    
    This link will expire in 24 hours.
    
    If you didn't create an account with us, please ignore this email.
    
    Best regards,
    The ${APP_NAME} Team
  `

  return { subject, html, text }
}

export function getPasswordResetTemplate(name: string, resetUrl: string): EmailTemplate {
  const subject = 'Reset Your Password'
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #f59e0b; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f8fafc; padding: 30px; }
          .button { display: inline-block; background: #f59e0b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Reset Your Password</h1>
          </div>
          
          <div class="content">
            <p>Hello ${name},</p>
            
            <p>You requested to reset your password for your ${APP_NAME} account. Click the button below to create a new password.</p>
            
            <div style="text-align: center;">
              <a href="${resetUrl}" class="button">Reset Password</a>
            </div>
            
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #f59e0b;">${resetUrl}</p>
            
            <p><strong>This link will expire in 1 hour.</strong></p>
            
            <p>If you didn't request this password reset, please ignore this email. Your password will remain unchanged.</p>
            
            <p>Best regards,<br>The ${APP_NAME} Team</p>
          </div>
          
          <div class="footer">
            <p>This email was sent because a password reset was requested for your ${APP_NAME} account.</p>
          </div>
        </div>
      </body>
    </html>
  `

  const text = `
    Reset Your Password - ${APP_NAME}
    
    Hello ${name},
    
    You requested to reset your password for your ${APP_NAME} account. Visit this link to create a new password:
    
    ${resetUrl}
    
    This link will expire in 1 hour.
    
    If you didn't request this password reset, please ignore this email. Your password will remain unchanged.
    
    Best regards,
    The ${APP_NAME} Team
  `

  return { subject, html, text }
}

export function getPasswordChangedTemplate(name: string): EmailTemplate {
  const subject = 'Password Changed Successfully'
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f8fafc; padding: 30px; }
          .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Password Changed</h1>
          </div>
          
          <div class="content">
            <p>Hello ${name},</p>
            
            <p>Your password for ${APP_NAME} has been successfully changed.</p>
            
            <div style="background: #ecfdf5; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981;">
              <p style="margin: 0; color: #059669;"><strong>Security Tip:</strong> If you didn't make this change, please contact our support team immediately.</p>
            </div>
            
            <p>For your security, you've been logged out of all devices. Please log in again with your new password.</p>
            
            <p>Best regards,<br>The ${APP_NAME} Team</p>
          </div>
          
          <div class="footer">
            <p>This is a security notification from ${APP_NAME}.</p>
          </div>
        </div>
      </body>
    </html>
  `

  const text = `
    Password Changed Successfully - ${APP_NAME}
    
    Hello ${name},
    
    Your password for ${APP_NAME} has been successfully changed.
    
    Security Tip: If you didn't make this change, please contact our support team immediately.
    
    For your security, you've been logged out of all devices. Please log in again with your new password.
    
    Best regards,
    The ${APP_NAME} Team
  `

  return { subject, html, text }
}