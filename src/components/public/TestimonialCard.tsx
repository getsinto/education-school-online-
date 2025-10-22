'use client'

import { Star, Quote } from 'lucide-react'

interface TestimonialCardProps {
  testimonial: {
    id: string
    name: string
    avatar: string
    rating: number
    review: string
    course: string
    title?: string
    company?: string
  }
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-soft p-8 mx-auto max-w-2xl">
      {/* Quote Icon */}
      <div className="flex justify-center mb-6">
        <div className="bg-primary-100 rounded-full p-3">
          <Quote className="h-6 w-6 text-primary-600" />
        </div>
      </div>

      {/* Rating */}
      <div className="flex justify-center mb-6">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < testimonial.rating
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Review Text */}
      <blockquote className="text-lg text-gray-700 text-center mb-8 leading-relaxed">
        "{testimonial.review}"
      </blockquote>

      {/* Student Info */}
      <div className="flex items-center justify-center">
        <div className="flex items-center">
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="h-12 w-12 rounded-full object-cover mr-4"
            />
          ) : (
            <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
              <span className="text-primary-600 font-semibold">
                {testimonial.name.charAt(0)}
              </span>
            </div>
          )}
          <div className="text-center">
            <p className="font-semibold text-gray-900">{testimonial.name}</p>
            {testimonial.title && testimonial.company ? (
              <p className="text-sm text-gray-600">
                {testimonial.title} at {testimonial.company}
              </p>
            ) : (
              <p className="text-sm text-gray-600">Student in {testimonial.course}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}