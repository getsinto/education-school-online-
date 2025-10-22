'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Users, Clock, Award, ArrowRight, Star, Globe, Mic } from 'lucide-react'

export default function SpokenEnglishSection() {
  const courses = [
    {
      level: "Beginner",
      title: "Foundation English Speaking",
      description: "Perfect for those starting their English speaking journey. Learn basic conversation skills, pronunciation, and confidence building.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&h=300&fit=crop",
      features: ["Basic Vocabulary", "Simple Conversations", "Pronunciation Practice", "Confidence Building"],
      duration: "3 Months",
      sessions: "24 Sessions",
      price: "$29/month",
      color: "from-green-500 to-emerald-600"
    },
    {
      level: "Intermediate", 
      title: "Conversational English Mastery",
      description: "Enhance your speaking skills with advanced grammar, fluency exercises, and real-world conversation practice.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop",
      features: ["Advanced Grammar", "Fluency Training", "Business English", "Presentation Skills"],
      duration: "4 Months",
      sessions: "32 Sessions", 
      price: "$39/month",
      color: "from-blue-500 to-indigo-600"
    },
    {
      level: "Advanced",
      title: "Professional English Excellence", 
      description: "Master advanced English for professional and academic success. Perfect for career advancement and higher education.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop",
      features: ["Professional Communication", "Academic English", "Public Speaking", "Interview Preparation"],
      duration: "6 Months",
      sessions: "48 Sessions",
      price: "$49/month", 
      color: "from-purple-500 to-pink-600"
    }
  ]

  const ageGroups = [
    { age: "5-10 Years", icon: "👶", description: "Fun and interactive learning for young minds" },
    { age: "11-17 Years", icon: "🧒", description: "Structured learning for school students" },
    { age: "18-25 Years", icon: "👨‍🎓", description: "Career-focused English for young professionals" },
    { age: "26+ Years", icon: "👨‍💼", description: "Professional English for career advancement" }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="w-96 h-96 bg-orange-500 rounded-full absolute top-20 -right-48 animate-pulse"></div>
          <div className="w-80 h-80 bg-red-500 rounded-full absolute bottom-20 -left-40 animate-bounce"></div>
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
          <div className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            🗣️ Special Program
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Spoken English Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Master the art of English communication with our comprehensive speaking programs designed for all age groups and skill levels
          </p>

          {/* All Age Groups Welcome Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-center space-x-4">
              <Users className="w-8 h-8" />
              <div>
                <h3 className="text-2xl font-bold">All Age Groups Welcome!</h3>
                <p className="opacity-90">From 5 years old to adults - we have the perfect program for everyone</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Age Groups */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {ageGroups.map((group, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-orange-100"
            >
              <div className="text-4xl mb-3">{group.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{group.age}</h3>
              <p className="text-gray-600 text-sm">{group.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Course Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${course.color} opacity-80`}></div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-900">{course.level}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6 space-y-4">
                <p className="text-gray-600">{course.description}</p>

                {/* Features */}
                <div className="space-y-2">
                  {course.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Course Details */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Mic className="w-4 h-4 mr-1" />
                      <span>{course.sessions}</span>
                    </div>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold text-gray-900">{course.price}</div>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.9/5</span>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full bg-gradient-to-r ${course.color} text-white py-3 px-6 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center`}
                  >
                    Enroll Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">
                Why Choose Our Spoken English Program?
              </h3>
              
              <div className="space-y-4">
                {[
                  { icon: MessageCircle, title: "Interactive Conversations", description: "Practice with native speakers and AI tutors" },
                  { icon: Globe, title: "Global Accent Training", description: "Learn British, American, and neutral accents" },
                  { icon: Award, title: "Certified Curriculum", description: "Internationally recognized speaking standards" },
                  { icon: Users, title: "Small Group Classes", description: "Maximum 6 students per class for personalized attention" }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-orange-100 to-red-100">
                <img
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=500&h=500&fit=crop"
                  alt="English Speaking Class"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">95%</div>
                  <div className="text-gray-600 text-sm">Fluency Rate</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">5K+</div>
                  <div className="text-gray-600 text-sm">Success Stories</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Speak English Confidently?</h3>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of students who have transformed their English speaking skills with us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300"
              >
                Start Free Trial
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
              >
                Schedule Assessment
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}