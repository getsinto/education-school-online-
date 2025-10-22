'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

interface Testimonial {
  id: number
  parentName: string
  childName: string
  childGrade: string
  rating: number
  testimonial: string
  avatar: string
  location: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    parentName: "Sarah Johnson",
    childName: "Emma Johnson",
    childGrade: "Grade 5",
    rating: 5,
    testimonial: "St Haroon Online School has been a game-changer for Emma. The teachers are incredibly patient and the interactive classes keep her engaged. Her confidence in English has improved dramatically!",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    location: "London, UK"
  },
  {
    id: 2,
    parentName: "Ahmed Hassan",
    childName: "Omar Hassan",
    childGrade: "Grade 8",
    rating: 5,
    testimonial: "The flexibility of online learning combined with the quality of education is outstanding. Omar can learn at his own pace while still getting the attention he needs. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    location: "Dubai, UAE"
  },
  {
    id: 3,
    parentName: "Maria Garcia",
    childName: "Sofia Garcia",
    childGrade: "Grade 3",
    rating: 5,
    testimonial: "Sofia loves her online classes! The teachers make learning fun with interactive activities. As a working mother, the flexible schedule is perfect for our family.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    location: "Madrid, Spain"
  },
  {
    id: 4,
    parentName: "David Chen",
    childName: "Lucas Chen",
    childGrade: "Grade 7",
    rating: 5,
    testimonial: "The personalized attention Lucas receives is exceptional. His grades have improved significantly, and he's more confident in his studies. The online platform is user-friendly and engaging.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    location: "Singapore"
  },
  {
    id: 5,
    parentName: "Priya Sharma",
    childName: "Arjun Sharma",
    childGrade: "Grade 6",
    rating: 5,
    testimonial: "Arjun was struggling with traditional classroom learning. St Haroon's one-on-one attention and adaptive teaching methods have helped him excel. We're so grateful!",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
    location: "Mumbai, India"
  },
  {
    id: 6,
    parentName: "Jennifer Smith",
    childName: "Michael Smith",
    childGrade: "Grade 4",
    rating: 5,
    testimonial: "The spoken English program has been incredible for Michael. He's gone from being shy to confidently speaking in English. The teachers are patient and encouraging.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
    location: "Toronto, Canada"
  }
]

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="w-96 h-96 bg-blue-500 rounded-full absolute top-10 -left-48 animate-pulse"></div>
          <div className="w-80 h-80 bg-purple-500 rounded-full absolute bottom-10 -right-40 animate-bounce"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Happy Parents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear what parents around the world say about their children's learning experience with us
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-blue-100">
                <Quote className="w-16 h-16" />
              </div>

              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* Parent & Child Info */}
                <div className="text-center md:text-left">
                  <div className="relative inline-block mb-4">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].parentName}
                      className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {testimonials[currentIndex].parentName}
                  </h3>
                  <p className="text-gray-600 mb-2">Parent of {testimonials[currentIndex].childName}</p>
                  <p className="text-blue-600 font-semibold mb-3">{testimonials[currentIndex].childGrade}</p>
                  <p className="text-gray-500 text-sm">{testimonials[currentIndex].location}</p>
                  
                  {/* Rating */}
                  <div className="flex justify-center md:justify-start mt-4">
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>
                </div>

                {/* Testimonial Text */}
                <div className="md:col-span-2">
                  <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
                    "{testimonials[currentIndex].testimonial}"
                  </blockquote>
                  
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-500">Verified Parent Review</span>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">5.0</div>
                      <div className="text-sm text-gray-500">Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:shadow-xl text-gray-600 hover:text-blue-600 p-3 rounded-full transition-all duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:shadow-xl text-gray-600 hover:text-blue-600 p-3 rounded-full transition-all duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-blue-600 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { number: "10,000+", label: "Happy Parents" },
            { number: "15,000+", label: "Students Enrolled" },
            { number: "4.9/5", label: "Average Rating" },
            { number: "98%", label: "Satisfaction Rate" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}