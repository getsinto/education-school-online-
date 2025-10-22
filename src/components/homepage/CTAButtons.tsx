'use client'

import { motion } from 'framer-motion'
import { Phone, MessageCircle } from 'lucide-react'

interface CTAButtonsProps {
  variant?: 'floating' | 'inline'
  className?: string
}

export default function CTAButtons({ variant = 'inline', className = '' }: CTAButtonsProps) {
  const schoolPhone = '+923001234567' // Replace with actual school number
  const whatsappNumber = '923001234567' // Replace with actual WhatsApp number

  const buttonVariants = {
    hover: { scale: 1.05, y: -2 },
    tap: { scale: 0.95 }
  }

  if (variant === 'floating') {
    return (
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3 ${className}`}>
        {/* WhatsApp Button */}
        <motion.a
          href={`https://wa.me/${whatsappNumber}?text=Hello! I'm interested in St Haroon English Medium Online School. Please provide more information.`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg flex items-center justify-center group"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-full mr-3 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Chat on WhatsApp
          </span>
        </motion.a>

        {/* Call Button */}
        <motion.a
          href={`tel:${schoolPhone}`}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg flex items-center justify-center group"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-full mr-3 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Call Now
          </span>
        </motion.a>
      </div>
    )
  }

  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
      {/* Call Now Button */}
      <motion.a
        href={`tel:${schoolPhone}`}
        className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-3 flex items-center justify-center gap-3 font-semibold shadow-lg transition-all duration-300"
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
      >
        <Phone className="w-5 h-5" />
        <span>Call Now</span>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${whatsappNumber}?text=Hello! I'm interested in St Haroon English Medium Online School. Please provide more information.`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white rounded-full px-6 py-3 flex items-center justify-center gap-3 font-semibold shadow-lg transition-all duration-300"
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </motion.a>
    </div>
  )
}