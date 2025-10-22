'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Users, Award, Clock, Globe, Star, BookOpen, GraduationCap, Heart } from 'lucide-react'
import CTAButtons from './CTAButtons'

interface Teacher {
  id: number
  name: string
  subject: string
  qualification: string
  experience: string
  image: string
  rating: number
  studentsCount: number
  specialization: string[]
}

const teachers: Teacher[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    subject: "English Literature & Grammar",
    qualification: "PhD in English Literature",
    experience: "15+ Years",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    rating: 4.9,
    studentsCount: 1200,
    specialization: ["Creative Writing", "Grammar", "Literature Analysis"]
  },
  {
    id: 2,
    name: "Prof. Ahmed Hassan",
    subject: "Mathematics & Physics",
    qualification: "M.Sc Mathematics, B.Ed",
    experience: "12+ Years",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    rating: 4.8,
    studentsCount: 980,
    specialization: ["Algebra", "Calculus", "Physics"]
  },
  {
    id: 3,
    name: "Ms. Maria Garcia",
    subject: "Science & Biology",
    qualification: "M.Sc Biology, Teaching Cert",
    experience: "10+ Years",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    rating: 4.9,
    studentsCount: 850,
    specialization: ["Biology", "Chemistry", "Environmental Science"]
  },
  {
    id: 4,
    name: "Mr. David Chen",
    subject: "Computer Science & IT",
    qualification: "M.Tech Computer Science",
    experience: "8+ Years",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    rating: 4.7,
    studentsCount: 1100,
    specialization: ["Programming", "Web Development", "AI Basics"]
  },
  {
    id: 5,
    name: "Dr. Priya Sharma",
    subject: "Social Studies & History",
    qualification: "PhD History, M.Ed",
    experience: "18+ Years",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    rating: 4.8,
    studentsCount: 750,
    specialization: ["World History", "Geography", "Civics"]
  },
  {
    id: 6,
    name: "Ms. Jennifer Wilson",
    subject: "Art & Creative Studies",
    qualification: "MFA Fine Arts, Art Ed Cert",
    experience: "9+ Years",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    rating: 4.9,
    studentsCount: 650,
    specialization: ["Drawing", "Painting", "Digital Art"]
  }
]

export default function TeachersSection() {
  const [totalTeachers, setTotalTeachers] = useState(0)
  const [certifiedTeachers, setCertifiedTeachers] = useState(0)
  const [teachingHours, setTeachingHours] = useState(0)

  useEffect(() => {
    // Animate counters
    const animateCounter = (setter: (value: number) => void, target: number, duration: number = 2000) => {
      let start = 0
      const increment = target / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= target) {
          setter(target)
          clearInterval(timer)
        } else {
          setter(Math.floor(start))
        }
      }, 16)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(setTotalTeachers, 500)
          animateCounter(setCertifiedTeachers, 485)
          animateCounter(setTeachingHours, 200000)
        }
      })
    })

    const element = document.getElementById('teachers-stats')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-500 rounded-full animate-bounce"></div>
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
            Our Teachers, Our Strength
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our exceptional team of certified educators who are passionate about nurturing young minds and fostering academic excellence
          </p>
        </motion.div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          id="teachers-stats"
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">{totalTeachers}+</div>
            <div className="text-gray-600 font-medium">Total Teachers</div>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">{certifiedTeachers}+</div>
            <div className="text-gray-600 font-medium">Certified Online Teachers</div>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">{teachingHours.toLocaleString()}+</div>
            <div className="text-gray-600 font-medium">Teaching Hours</div>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-orange-100">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-orange-600 mb-2">4.9/5</div>
            <div className="text-gray-600 font-medium">Average Rating</div>
          </div>
        </motion.div>

        {/* Teachers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
            >
              {/* Teacher Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold text-gray-900">{teacher.rating}</span>
                </div>

                {/* Experience Badge */}
                <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {teacher.experience}
                </div>
              </div>

              {/* Teacher Info */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{teacher.subject}</p>
                  <p className="text-gray-600 text-sm">{teacher.qualification}</p>
                </div>

                {/* Specializations */}
                <div className="flex flex-wrap gap-2">
                  {teacher.specialization.map((spec, specIndex) => (
                    <span
                      key={specIndex}
                      className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">{teacher.studentsCount}+</div>
                    <div className="text-gray-600 text-xs">Students Taught</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(teacher.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <div className="text-gray-600 text-xs">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">98%</div>
                    <div className="text-gray-600 text-xs">Success Rate</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Teacher Qualifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Our Teachers Are Special</h3>
            <p className="text-xl text-gray-600">Every teacher at St Haroon School meets our highest standards of excellence</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "Highly Qualified",
                description: "Masters/PhD degrees from top universities",
                color: "from-blue-500 to-indigo-600"
              },
              {
                icon: Award,
                title: "Certified Online",
                description: "Specialized training in online teaching methods",
                color: "from-green-500 to-emerald-600"
              },
              {
                icon: Globe,
                title: "Global Experience",
                description: "Experience teaching international curricula",
                color: "from-purple-500 to-pink-600"
              },
              {
                icon: Heart,
                title: "Student-Focused",
                description: "Passionate about student success and growth",
                color: "from-orange-500 to-red-600"
              }
            ].map((quality, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${quality.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <quality.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{quality.title}</h4>
                <p className="text-gray-600 text-sm">{quality.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white to-transparent"></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Learn from the Best Teachers in the World
              </h3>
              <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                Our carefully selected educators bring years of experience, passion for teaching, and commitment to your child's success
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300"
                >
                  Meet Our Teachers
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
                >
                  Book Free Demo Class
                </motion.button>
              </div>

              {/* Teacher Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">15:1</div>
                  <div className="text-sm opacity-75">Student-Teacher Ratio</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">24/7</div>
                  <div className="text-sm opacity-75">Support Available</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">100%</div>
                  <div className="text-sm opacity-75">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Contact CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Meet Our Amazing Teachers?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
            Schedule a free consultation to discuss your child's learning goals with our expert educators.
          </p>
          <CTAButtons className="justify-center" />
        </motion.div>
      </div>
    </section>
  )
}