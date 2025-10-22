'use client'

import { motion } from 'framer-motion'
import { MapPin, Award, Users } from 'lucide-react'

interface Student {
  id: number
  name: string
  grade: string
  country: string
  image: string
  achievement?: string
}

const students: Student[] = [
  {
    id: 1,
    name: "Emma Johnson",
    grade: "Grade 5",
    country: "United Kingdom",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    achievement: "Top Student 2024"
  },
  {
    id: 2,
    name: "Omar Hassan",
    grade: "Grade 8",
    country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Sofia Garcia",
    grade: "Grade 3",
    country: "Spain",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    achievement: "Best Improvement"
  },
  {
    id: 4,
    name: "Lucas Chen",
    grade: "Grade 7",
    country: "Singapore",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "Arjun Sharma",
    grade: "Grade 6",
    country: "India",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face",
    achievement: "Excellence Award"
  },
  {
    id: 6,
    name: "Zara Ahmed",
    grade: "Grade 4",
    country: "Pakistan",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face"
  },
  {
    id: 7,
    name: "Michael Smith",
    grade: "Grade 9",
    country: "Canada",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    achievement: "Leadership Award"
  },
  {
    id: 8,
    name: "Fatima Al-Zahra",
    grade: "Grade 2",
    country: "Saudi Arabia",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
  },
  {
    id: 9,
    name: "James Wilson",
    grade: "Grade 10",
    country: "Australia",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    achievement: "Academic Excellence"
  }
]

export default function StudentPhotos() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-pink-500 rounded-full animate-ping"></div>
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
            Our Global Student Community
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Meet our amazing students from around the world who are excelling in their studies with St Haroon Online School
          </p>
          
          {/* Global Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-gray-700">15,000+ Students</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <MapPin className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-gray-700">50+ Countries</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <Award className="w-5 h-5 text-purple-600" />
              <span className="font-semibold text-gray-700">98% Success Rate</span>
            </div>
          </div>
        </motion.div>

        {/* Student Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
          {students.map((student, index) => (
            <motion.div
              key={student.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
                {/* Student Image */}
                <div className="relative mb-4">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Achievement Badge */}
                  {student.achievement && (
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                      <Award className="w-3 h-3 inline mr-1" />
                      Top
                    </div>
                  )}
                  
                  {/* Country Flag Placeholder */}
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center text-xs">
                    🌍
                  </div>
                </div>

                {/* Student Info */}
                <div className="text-center space-y-2">
                  <h3 className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                    {student.name}
                  </h3>
                  <p className="text-blue-600 font-semibold text-xs">{student.grade}</p>
                  <div className="flex items-center justify-center text-gray-500 text-xs">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span>{student.country}</span>
                  </div>
                  
                  {/* Achievement */}
                  {student.achievement && (
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 text-orange-600 text-xs font-semibold px-2 py-1 rounded-full">
                      {student.achievement}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white to-transparent"></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Join Our Global Family Today!
              </h3>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Become part of our diverse, international community of learners and achieve your academic dreams
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300"
                >
                  Start Your Journey
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
                >
                  View All Students
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}