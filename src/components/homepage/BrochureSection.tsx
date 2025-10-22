'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, ZoomIn, ZoomOut, RotateCw, FileText, ArrowRight } from 'lucide-react'

export default function BrochureSection() {
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  const handleDownload = () => {
    // In a real app, this would trigger the actual PDF download
    const link = document.createElement('a')
    link.href = '/brochure/st-haroon-school-brochure.pdf' // Replace with actual PDF path
    link.download = 'St-Haroon-School-Brochure.pdf'
    link.click()
  }

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.25, 3))
  }

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.25, 0.5))
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative">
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
            Download Our School Brochure
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get detailed information about our curriculum, teaching methodology, fee structure, and admission process
          </p>
        </motion.div>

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
              <h3 className="text-3xl font-bold text-gray-900">
                Everything You Need to Know About St Haroon School
              </h3>
              
              <div className="space-y-4">
                {[
                  "Complete curriculum details for all grades",
                  "Teaching methodology and learning approach", 
                  "Fee structure and payment options",
                  "Admission requirements and process",
                  "Student support services",
                  "Technology and platform features"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownload}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
              >
                <Download className="mr-2 w-5 h-5" />
                Download Brochure
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsViewerOpen(true)}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-300 flex items-center justify-center"
              >
                <Eye className="mr-2 w-5 h-5" />
                Preview Online
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">24</div>
                <div className="text-gray-600 text-sm">Pages</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">5MB</div>
                <div className="text-gray-600 text-sm">File Size</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">PDF</div>
                <div className="text-gray-600 text-sm">Format</div>
              </div>
            </div>
          </motion.div>

          {/* Right Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              {/* Brochure Preview */}
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl overflow-hidden relative group cursor-pointer"
                   onClick={() => setIsViewerOpen(true)}>
                
                {/* Mock Brochure Cover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white">
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 bg-white/20 rounded-lg mb-4 flex items-center justify-center">
                        <FileText className="w-6 h-6" />
                      </div>
                      <h4 className="text-2xl font-bold mb-2">St Haroon</h4>
                      <p className="text-lg opacity-90">English Medium Online School</p>
                    </div>
                    
                    <div className="space-y-2 text-sm opacity-75">
                      <p>• Pre-Nursery to Grade 10</p>
                      <p>• Global Online Education</p>
                      <p>• Certified Teachers</p>
                      <p>• Interactive Learning</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm opacity-75">Academic Year 2024-25</p>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setIsViewerOpen(true)}
                  className="flex-1 bg-blue-50 text-blue-600 py-3 px-4 rounded-lg font-semibold hover:bg-blue-100 transition-colors flex items-center justify-center"
                >
                  <Eye className="mr-2 w-4 h-4" />
                  View
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 bg-green-50 text-green-600 py-3 px-4 rounded-lg font-semibold hover:bg-green-100 transition-colors flex items-center justify-center"
                >
                  <Download className="mr-2 w-4 h-4" />
                  Download
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* PDF Viewer Modal */}
        {isViewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsViewerOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Viewer Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">St Haroon School Brochure</h3>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleZoomOut}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ZoomOut className="w-5 h-5" />
                  </button>
                  <span className="text-sm text-gray-600 min-w-[60px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleDownload}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setIsViewerOpen(false)}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Viewer Content */}
              <div className="h-[70vh] overflow-auto bg-gray-100 flex items-center justify-center">
                <div 
                  className="bg-white shadow-lg"
                  style={{ transform: `scale(${zoom})` }}
                >
                  {/* Mock PDF Content */}
                  <div className="w-[600px] h-[800px] p-8 bg-white">
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold text-blue-600 mb-2">St Haroon English Medium Online School</h1>
                      <p className="text-gray-600">Empowering Global Education</p>
                    </div>
                    
                    <div className="space-y-6 text-gray-700">
                      <div>
                        <h2 className="text-xl font-bold mb-3 text-gray-900">About Our School</h2>
                        <p className="leading-relaxed">
                          St Haroon English Medium Online School is a premier educational institution 
                          dedicated to providing world-class education to students globally...
                        </p>
                      </div>
                      
                      <div>
                        <h2 className="text-xl font-bold mb-3 text-gray-900">Our Programs</h2>
                        <ul className="space-y-2">
                          <li>• Pre-Nursery to Grade 10</li>
                          <li>• Online Tuition Classes</li>
                          <li>• Spoken English Courses</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}