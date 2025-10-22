import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rate limiting store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Rate limiting configuration
const RATE_LIMIT = {
  requests: parseInt(process.env.RATE_LIMIT_REQUESTS || '100'),
  window: parseInt(process.env.RATE_LIMIT_WINDOW || '900000'), // 15 minutes
}

// Protected routes configuration
const PROTECTED_ROUTES = {
  admin: ['/admin'],
  teacher: ['/teacher'],
  student: ['/student'],
  parent: ['/parent'],
  authenticated: ['/dashboard', '/profile', '/settings'],
}

// Public routes that don't require authentication
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/about',
  '/contact',
  '/courses',
  '/api/auth',
]

function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  )
}

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  const ip = forwarded ? forwarded.split(',')[0] : realIp || 'unknown'
  return `rate_limit:${ip}`
}

function checkRateLimit(key: string): boolean {
  const now = Date.now()
  const record = rateLimitStore.get(key)

  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + RATE_LIMIT.window,
    })
    return true
  }

  if (record.count >= RATE_LIMIT.requests) {
    return false
  }

  record.count++
  return true
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Apply rate limiting to API routes
  if (pathname.startsWith('/api/')) {
    const rateLimitKey = getRateLimitKey(request)
    
    if (!checkRateLimit(rateLimitKey)) {
      return new NextResponse(
        JSON.stringify({ 
          error: 'Too many requests',
          message: 'Rate limit exceeded. Please try again later.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '900', // 15 minutes
          },
        }
      )
    }
  }

  // Skip middleware for public routes
  if (isPublicRoute(pathname)) {
    return NextResponse.next()
  }

  try {
    // Create a Supabase client configured to use cookies
    let response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    })

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value
          },
          set(name: string, value: string, options: any) {
            request.cookies.set({
              name,
              value,
              ...options,
            })
            response = NextResponse.next({
              request: {
                headers: request.headers,
              },
            })
            response.cookies.set({
              name,
              value,
              ...options,
            })
          },
          remove(name: string, options: any) {
            request.cookies.set({
              name,
              value: '',
              ...options,
            })
            response = NextResponse.next({
              request: {
                headers: request.headers,
              },
            })
            response.cookies.set({
              name,
              value: '',
              ...options,
            })
          },
        },
      }
    )

    // Refresh session if expired - required for Server Components
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession()

    if (error) {
      console.error('Auth error in middleware:', error)
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Check if user is authenticated
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Get user role from user metadata or database
    const userRole = session.user.user_metadata?.role || 'student'

    // Check role-based access
    const isAdminRoute = PROTECTED_ROUTES.admin.some(route => 
      pathname.startsWith(route)
    )
    const isTeacherRoute = PROTECTED_ROUTES.teacher.some(route => 
      pathname.startsWith(route)
    )
    const isStudentRoute = PROTECTED_ROUTES.student.some(route => 
      pathname.startsWith(route)
    )
    const isParentRoute = PROTECTED_ROUTES.parent.some(route => 
      pathname.startsWith(route)
    )

    // Role-based route protection
    if (isAdminRoute && userRole !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }

    if (isTeacherRoute && !['admin', 'teacher'].includes(userRole)) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }

    if (isStudentRoute && !['admin', 'teacher', 'student'].includes(userRole)) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }

    if (isParentRoute && !['admin', 'parent'].includes(userRole)) {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }

    // Add user info to headers for use in components
    response.headers.set('x-user-id', session.user.id)
    response.headers.set('x-user-role', userRole)
    response.headers.set('x-user-email', session.user.email || '')

    return response
  } catch (error) {
    console.error('Middleware error:', error)
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
}