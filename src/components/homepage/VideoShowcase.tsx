'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, ArrowRight, Users, Clock, Award, Globe } from 'lucide-react'
import ReactPlayer from 'react-player'

export default function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPlayer, setShowPlayer] = useState(false)

  const handlePlayVideo = () => {
    setShowPlayer(true)
    setIsPlaying(true)
  }

  const features = [
    {
      icon: Users,
      title: "Interactive Classes",
      description: "Live sessions with real-time interaction"
    },
    {
      icon: Clock,
      title: "Flexible Timing",
      description: "Study at your convenient time"
    },
    {
      icon: Award,
      title: "Certified Curriculum",
      description: "Internationally recognized standards"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Learn from anywhere in the world"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-block"
              >
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  🎥 Experience Our Teaching
                </span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Discover Excellence at{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Our Online School
                </span>
              </h2>

              <p className="text-xl text-gray-600 leading-relaxed">
                Empowering learners globally with innovative teaching methods, 
                personalized attention, and world-class curriculum designed for the digital age.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start space-x-3">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
                      <p className="text-gray-600 text-xs mt-1">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
              >
                Enroll Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-300 flex items-center justify-center"
              >
                View Courses
              </motion.button>
            </div>
          </motion.div>

          {/* Right Video Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 shadow-2xl">
              {!showPlayer ? (
                <div className="relative aspect-video bg-black/20 rounded-2xl overflow-hidden group cursor-pointer" onClick={handlePlayVideo}>
                  {/* Video Thumbnail */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop")'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300"></div>
                  </div>

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-lg group-hover:bg-white transition-all duration-300"
                    >
                      <Play className="w-12 h-12 text-blue-600 ml-1" fill="currentColor" />
                    </motion.div>
                  </div>

                  {/* Video Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                      <h3 className="font-bold text-gray-900 mb-1">Sample Class: English Grammar</h3>
                      <p className="text-gray-600 text-sm">Watch how our teachers make learning engaging and fun</p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>3:45 minutes</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <ReactPlayer
                    url="https://www.youtube.com/watch?v=dQw4w9WgXcQ" // Replace with actual video URL
                    width="100%"
                    height="100%"
                    playing={isPlaying}
                    controls={true}
                    onEnded={() => setIsPlaying(false)}
                  />
                </div>
              )}

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-400 rounded-full opacity-20 animate-bounce"></div>
            </div>

            {/* Stats Cards */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">10K+</div>
                <div className="text-gray-600 text-sm">Happy Students</div>
              </div>
            </div>

            <div className="absolute -top-8 -right-8 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">95%</div>
                <div className="text-gray-600 text-sm">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}