'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Star, 
  Users, 
  BookOpen, 
  Award, 
  Globe,
  ArrowRight,
  Download,
  Eye,
  GraduationCap,
  Home,
  School,
  MessageCircle
} from 'lucide-react'
import { PublicHeader } from '@/components/public/Header'
import { PublicFooter } from '@/components/public/Footer'
import SlidingBanner from '@/components/homepage/SlidingBanner'
import VideoShowcase from '@/components/homepage/VideoShowcase'
import RegistrationCards from '@/components/homepage/RegistrationCards'
import TestimonialCarousel from '@/components/homepage/TestimonialCarousel'
import StudentPhotos from '@/components/homepage/StudentPhotos'
import BrochureSection from '@/components/homepage/BrochureSection'
import SpokenEnglishSection from '@/components/homepage/SpokenEnglishSection'
import TeachersSection from '@/components/homepage/TeachersSection'
import CTAButtons from '@/components/homepage/CTAButtons'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />
      
      <main className="overflow-hidden">
        {/* Section 1: Sliding Banner */}
        <SlidingBanner />
        
        {/* Section 2: Video Showcase */}
        <VideoShowcase />
        
        {/* Section 3: Registration & Category Cards */}
        <RegistrationCards />
        
        {/* Section 4: Testimonials */}
        <TestimonialCarousel />
        
        {/* Section 5: Student Photos */}
        <StudentPhotos />
        
        {/* Brochure Section */}
        <BrochureSection />
        
        {/* Spoken English Section */}
        <SpokenEnglishSection />
        
        {/* Teachers Section */}
        <TeachersSection />
      </main>
      
      {/* Floating CTA Buttons */}
      <CTAButtons variant="floating" />
      
      <PublicFooter />
    </div>
  )
}