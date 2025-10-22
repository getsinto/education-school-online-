'use client'

import Link from 'next/link'
import { GraduationCap } from 'lucide-react'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  href?: string
  variant?: 'light' | 'dark'
}

const iconSizeClasses = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8', 
  lg: 'h-10 w-10',
  xl: 'h-12 w-12'
}

const textSizeClasses = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-xl', 
  xl: 'text-2xl'
}



export default function Logo({ 
  className = '', 
  size = 'md', 
  showText = true, 
  href = '/',
  variant = 'light'
}: LogoProps) {
  const logoContent = (
    <div className={`flex items-center group whitespace-nowrap ${className}`}>
      {/* Icon */}
      <div className="flex-shrink-0">
        <GraduationCap 
          className={`${iconSizeClasses[size]} ${
            variant === 'light' ? 'text-blue-600' : 'text-white'
          } group-hover:text-blue-700 transition-colors`}
        />
      </div>
      
      {/* Text */}
      {showText && (
        <span className={`ml-3 ${textSizeClasses[size]} font-bold ${
          variant === 'light' ? 'text-gray-900' : 'text-white'
        } group-hover:text-blue-600 transition-colors whitespace-nowrap flex-shrink-0`}>
          St Haroon
        </span>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {logoContent}
      </Link>
    )
  }

  return logoContent
}