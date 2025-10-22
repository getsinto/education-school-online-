'use client'

import { motion } from 'framer-motion'
import { Home, School, MessageCircle, ArrowRight, Users, BookOpen, Globe, Award, Clock, Star } from 'lucide-react'

export default function RegistrationCards() {
  const primaryOptions = [
    {
      icon: Home,
      title: "Online School Classes",
      subtitle: "Complete Home Schooling",
      description: "Full curriculum for home-schooled students with live classes and personalized attention",
      color: "from-blue-500 to-blue-700",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: School,
      title: "Online Tuition Classes", 
      subtitle: "Supplementary Learning",
      description: "Extra support for students attending brick-and-mortar schools",
      color: "from-purple-500 to-purple-700",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    }
  ]

  const registrationCategories = [
    {
      icon: BookOpen,
      title: "Online School Classes",
      subtitle: "Pre-Nursery to Grade 10",
      description: "Complete curriculum with certified teachers, interactive lessons, and comprehensive assessments",
      features: ["Live Interactive Classes", "Recorded Sessions", "Digital Assignments", "Progress Tracking"],
      price: "Starting from $99/month",
      popular: true,
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: Users,
      title: "Online Tuition Classes",
      subtitle: "Subject-wise Support",
      description: "Targeted help in specific subjects with flexible scheduling and personalized attention",
      features: ["Flexible Timing", "One-on-One Sessions", "Homework Help", "Exam Preparation"],
      price: "Starting from $49/month",
      popular: false,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: MessageCircle,
      title: "Spoken English Courses",
      subtitle: "All Age Groups Welcome",
      description: "Comprehensive English speaking program from beginner to advanced levels",
      features: ["Conversation Practice", "Pronunciation Training", "Grammar Basics", "Confidence Building"],
      price: "Starting from $29/month",
      popular: false,
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the perfect educational program tailored to your needs and learning goals
          </p>
        </motion.div>

        {/* Primary CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-20"
        >
          {primaryOptions.map((option, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`${option.bgColor} ${option.borderColor} border-2 rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300 cursor-pointer group`}
            >
              <div className={`w-20 h-20 bg-gradient-to-r ${option.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <option.icon className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{option.title}</h3>
              <p className="text-lg font-semibold text-gray-600 mb-4">{option.subtitle}</p>
              <p className="text-gray-600 mb-6">{option.description}</p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`bg-gradient-to-r ${option.color} text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center mx-auto`}
              >
                Learn More
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Registration Category Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {registrationCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className={`${category.bgColor} rounded-3xl p-8 border-2 border-gray-100 hover:border-gray-200 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group`}
            >
              {/* Popular Badge */}
              {category.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                  <Star className="w-4 h-4 mr-1 fill-current" />
                  Popular
                </div>
              )}

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-lg font-semibold text-gray-600 mb-3">{category.subtitle}</p>
                  <p className="text-gray-600">{category.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {category.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-2xl font-bold text-gray-900 mb-4">{category.price}</p>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full bg-gradient-to-r ${category.color} text-white py-3 px-6 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center`}
                  >
                    Register Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Background Decoration */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/20 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-500"></div>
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
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Still Have Questions?</h3>
            <p className="text-xl mb-6 opacity-90">
              Our education counselors are here to help you choose the right program
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
              >
                Schedule Free Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Download Brochure
              </motion.button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}