'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Users, Award, BookOpen, GraduationCap } from 'lucide-react'
import CTAButtons from './CTAButtons'

interface BannerSlide {
  id: number
  title: string
  subtitle: string
  background: string
  textColor: string
  buttonColor: string
}

const bannerSlides: BannerSlide[] = [
  {
    id: 1,
    title: "🎓 ADMISSIONS OPEN 2024-25",
    subtitle: "Join St Haroon English Medium Online School - Global Education at Your Doorstep",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    textColor: "text-white",
    buttonColor: "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
  },
  {
    id: 2,
    title: "🌟 ENROLL TODAY & SAVE 30%",
    subtitle: "Limited Time Offer - Premium Online Education with Certified Teachers",
    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    textColor: "text-white",
    buttonColor: "bg-white text-pink-600 hover:bg-gray-100"
  },
  {
    id: 3,
    title: "🌍 GLOBAL ONLINE SCHOOLING",
    subtitle: "Study from Anywhere - Pre-Nursery to Grade 10 with International Standards",
    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    textColor: "text-white",
    buttonColor: "bg-green-400 text-gray-900 hover:bg-green-300"
  },
  {
    id: 4,
    title: "🗣️ SPOKEN ENGLISH MASTERY",
    subtitle: "All Age Groups Welcome - Beginner to Advanced Levels Available",
    background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    textColor: "text-gray-900",
    buttonColor: "bg-purple-600 text-white hover:bg-purple-700"
  }
]

export default function SlidingBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden pt-16 md:pt-20">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: bannerSlides[currentSlide].background }}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`space-y-6 ${bannerSlides[currentSlide].textColor}`}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                {bannerSlides[currentSlide].title}
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl font-medium max-w-4xl mx-auto leading-relaxed">
                {bannerSlides[currentSlide].subtitle}
              </p>
              
              <div className="flex flex-col gap-6 justify-center items-center pt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg ${bannerSlides[currentSlide].buttonColor}`}
                >
                  Enroll Now - Limited Seats!
                </motion.button>
                
                {/* CTA Buttons */}
                <CTAButtons className="justify-center" />
                
                <div className="flex items-center space-x-6 text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 fill-current" />
                    <span>4.9/5 Rating</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>10,000+ Students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>Certified Teachers</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 z-10"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 z-10"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {bannerSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute top-24 md:top-28 left-10 animate-bounce">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <div className="absolute bottom-20 right-10 animate-pulse">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <GraduationCap className="w-10 h-10 text-white" />
        </div>
      </div>
    </section>
  )
}