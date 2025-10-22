'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Eye, 
  EyeOff, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Users, 
  GraduationCap,
  School,
  MessageCircle,
  Globe,
  Upload,
  Check,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Lock
} from 'lucide-react'
import { PublicHeader } from '@/components/public/Header'
import { PublicFooter } from '@/components/public/Footer'
import Logo from '@/components/ui/Logo'

interface RegistrationData {
  role?: string
  categories?: string[]
  grade?: string
  spokenEnglishLevel?: string
  firstName?: string
  lastName?: string
  email?: string
  mobile?: string
  whatsapp?: string
  country?: string
  address?: string
  previousSchool?: string
  idCardType?: string
  idCardFile?: File
  password?: string
  confirmPassword?: string
  agreeTerms?: boolean
  agreePrivacy?: boolean
  gdprConsent?: boolean
}

const countries = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria', 'Bangladesh', 'Belgium', 'Brazil', 'Canada',
  'China', 'Denmark', 'Egypt', 'France', 'Germany', 'India', 'Indonesia', 'Iran', 'Iraq', 'Italy', 'Japan', 'Jordan',
  'Kenya', 'Malaysia', 'Mexico', 'Netherlands', 'Nigeria', 'Norway', 'Pakistan', 'Philippines', 'Poland', 'Russia',
  'Saudi Arabia', 'Singapore', 'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand', 'Turkey',
  'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Vietnam'
]

const grades = [
  'Pre-Nursery', 'Nursery', 'LKG', 'UKG', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
  'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'
]

const spokenEnglishLevels = ['Beginner', 'Intermediate', 'Advanced']

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [registrationData, setRegistrationData] = useState<RegistrationData>({})
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const router = useRouter()

  const totalSteps = 6

  const validateStep = (step: number, data: RegistrationData): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!data.role) newErrors.role = 'Please select a role'
        break
      case 2:
        if (data.role !== 'teacher') {
          if (!data.categories || data.categories.length === 0) {
            newErrors.categories = 'Please select at least one category'
          }
        }
        break
      case 3:
        if (!data.firstName || data.firstName.length < 2) {
          newErrors.firstName = 'First name must be at least 2 characters'
        }
        if (!data.lastName || data.lastName.length < 2) {
          newErrors.lastName = 'Last name must be at least 2 characters'
        }
        if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
          newErrors.email = 'Please enter a valid email address'
        }
        if (!data.mobile || data.mobile.length < 10) {
          newErrors.mobile = 'Please enter a valid mobile number'
        }
        if (!data.whatsapp || data.whatsapp.length < 10) {
          newErrors.whatsapp = 'Please enter a valid WhatsApp number'
        }
        if (!data.country) newErrors.country = 'Please select a country'
        if (!data.address || data.address.length < 10) {
          newErrors.address = 'Address must be at least 10 characters'
        }
        break
      case 4:
        if (!data.idCardType) newErrors.idCardType = 'Please select ID card type'
        break
      case 5:
        if (!data.password || data.password.length < 8) {
          newErrors.password = 'Password must be at least 8 characters'
        }
        if (data.password !== data.confirmPassword) {
          newErrors.confirmPassword = "Passwords don't match"
        }
        if (!data.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms'
        if (!data.agreePrivacy) newErrors.agreePrivacy = 'You must agree to the privacy policy'
        if (!data.gdprConsent) newErrors.gdprConsent = 'GDPR consent is required'
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep, registrationData)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1)
        setErrors({})
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setErrors({})
    }
  }

  const updateData = (field: keyof RegistrationData, value: any) => {
    setRegistrationData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async () => {
    if (currentStep === 6) {
      setIsLoading(true)
      try {
        console.log('Final registration data:', registrationData)
        await new Promise(resolve => setTimeout(resolve, 2000))
        router.push('/login?message=Registration successful! Please check your email to verify your account.')
      } catch (error) {
        console.error('Registration failed:', error)
      } finally {
        setIsLoading(false)
      }
    } else {
      nextStep()
    }
  }

  const renderProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Step {currentStep} of {totalSteps}</span>
        <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  )

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Role</h2>
        <p className="text-gray-600">Select how you'll be using our platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { value: 'student', icon: User, title: 'Student', desc: 'I want to learn and take classes' },
          { value: 'guardian', icon: Users, title: 'Guardian/Parent', desc: 'I want to enroll my child' },
          { value: 'teacher', icon: GraduationCap, title: 'Teacher', desc: 'I want to teach students' },
        ].map((role) => (
          <motion.div
            key={role.value}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => updateData('role', role.value)}
            className={`relative cursor-pointer rounded-xl border-2 p-6 text-center transition-all ${
              registrationData.role === role.value
                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <role.icon className={`mx-auto h-12 w-12 mb-4 ${
              registrationData.role === role.value ? 'text-blue-600' : 'text-gray-400'
            }`} />
            <h3 className="text-lg font-semibold text-gray-900">{role.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{role.desc}</p>
            {registrationData.role === role.value && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center"
              >
                <Check className="w-4 h-4 text-white" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {errors.role && (
        <p className="text-red-600 text-sm text-center">{errors.role}</p>
      )}
    </motion.div>
  )

  const renderStep2 = () => {
    if (registrationData.role === 'teacher') {
      return (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="text-center py-12"
        >
          <GraduationCap className="mx-auto h-16 w-16 text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome, Teacher!</h2>
          <p className="text-gray-600 mb-8">Let's proceed to collect your information</p>
        </motion.div>
      )
    }

    const toggleCategory = (category: string) => {
      const current = registrationData.categories || []
      const updated = current.includes(category)
        ? current.filter(c => c !== category)
        : [...current, category]
      updateData('categories', updated)
    }

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Programs</h2>
          <p className="text-gray-600">Choose the programs you're interested in</p>
        </div>

        <div className="space-y-4">
          {[
            { value: 'online-school', icon: School, title: 'Online School Class', desc: 'Complete curriculum with live classes' },
            { value: 'online-tuition', icon: BookOpen, title: 'Online Tuition', desc: 'Subject-wise support and guidance' },
            { value: 'spoken-english', icon: MessageCircle, title: 'Spoken English Course', desc: 'Improve your English speaking skills' },
          ].map((category) => (
            <motion.div
              key={category.value}
              whileHover={{ scale: 1.01 }}
              onClick={() => toggleCategory(category.value)}
              className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                registrationData.categories?.includes(category.value)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <category.icon className={`h-8 w-8 mr-4 ${
                registrationData.categories?.includes(category.value) ? 'text-blue-600' : 'text-gray-400'
              }`} />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{category.title}</h3>
                <p className="text-sm text-gray-600">{category.desc}</p>
              </div>
              {registrationData.categories?.includes(category.value) && (
                <Check className="h-5 w-5 text-blue-600" />
              )}
            </motion.div>
          ))}
        </div>

        {errors.categories && (
          <p className="text-red-600 text-sm">{errors.categories}</p>
        )}
      </motion.div>
    )
  }

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h2>
        <p className="text-gray-600">Tell us about yourself</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
          <input
            type="text"
            value={registrationData.firstName || ''}
            onChange={(e) => updateData('firstName', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter first name"
          />
          {errors.firstName && <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
          <input
            type="text"
            value={registrationData.lastName || ''}
            onChange={(e) => updateData('lastName', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter last name"
          />
          {errors.lastName && <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="email"
            value={registrationData.email || ''}
            onChange={(e) => updateData('email', e.target.value)}
            className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter email address"
          />
        </div>
        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="tel"
              value={registrationData.mobile || ''}
              onChange={(e) => updateData('mobile', e.target.value)}
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter mobile number"
            />
          </div>
          {errors.mobile && <p className="text-red-600 text-sm mt-1">{errors.mobile}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Number</label>
          <div className="relative">
            <MessageCircle className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="tel"
              value={registrationData.whatsapp || ''}
              onChange={(e) => updateData('whatsapp', e.target.value)}
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter WhatsApp number"
            />
          </div>
          {errors.whatsapp && <p className="text-red-600 text-sm mt-1">{errors.whatsapp}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
        <div className="relative">
          <Globe className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <select
            value={registrationData.country || ''}
            onChange={(e) => updateData('country', e.target.value)}
            className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Country</option>
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>
        {errors.country && <p className="text-red-600 text-sm mt-1">{errors.country}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Full Address</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <textarea
            rows={3}
            value={registrationData.address || ''}
            onChange={(e) => updateData('address', e.target.value)}
            className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your full address"
          />
        </div>
        {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
      </div>

      {registrationData.role === 'student' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Previous School Name</label>
          <input
            type="text"
            value={registrationData.previousSchool || ''}
            onChange={(e) => updateData('previousSchool', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter previous school name"
          />
        </div>
      )}
    </motion.div>
  )

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">ID Card Upload</h2>
        <p className="text-gray-600">Upload a valid government-issued ID for verification</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">ID Card Type</label>
        <select
          value={registrationData.idCardType || ''}
          onChange={(e) => updateData('idCardType', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select ID Type</option>
          <option value="aadhar">Aadhar Card</option>
          <option value="passport">Passport</option>
          <option value="national-id">National ID</option>
          <option value="drivers-license">Driver's License</option>
          <option value="other">Other Government ID</option>
        </select>
        {errors.idCardType && <p className="text-red-600 text-sm mt-1">{errors.idCardType}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Upload ID Card</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-600 mb-2">Drag and drop your ID card here, or click to browse</p>
          <p className="text-sm text-gray-500">Supported formats: JPG, PNG, PDF (Max 5MB)</p>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={(e) => updateData('idCardFile', e.target.files?.[0])}
            className="hidden"
            id="id-upload"
          />
          <label
            htmlFor="id-upload"
            className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Choose File
          </label>
          {registrationData.idCardFile && (
            <p className="mt-2 text-sm text-green-600">File selected: {registrationData.idCardFile.name}</p>
          )}
        </div>
      </div>
    </motion.div>
  )

  const renderStep5 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Setup</h2>
        <p className="text-gray-600">Create your password and agree to our terms</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={registrationData.password || ''}
            onChange={(e) => updateData('password', e.target.value)}
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Create a strong password"
          />
          <button
            type="button"
            className="absolute right-3 top-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
          </button>
        </div>
        {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            value={registrationData.confirmPassword || ''}
            onChange={(e) => updateData('confirmPassword', e.target.value)}
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Confirm your password"
          />
          <button
            type="button"
            className="absolute right-3 top-3"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
          </button>
        </div>
        {errors.confirmPassword && <p className="text-red-600 text-sm mt-1">{errors.confirmPassword}</p>}
      </div>

      <div className="space-y-4">
        <label className="flex items-start">
          <input
            type="checkbox"
            checked={registrationData.agreeTerms || false}
            onChange={(e) => updateData('agreeTerms', e.target.checked)}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="ml-2 text-sm text-gray-700">
            I agree to the{' '}
            <Link href="/terms" className="text-blue-600 hover:text-blue-500">Terms & Conditions</Link>
          </span>
        </label>
        {errors.agreeTerms && <p className="text-red-600 text-sm">{errors.agreeTerms}</p>}

        <label className="flex items-start">
          <input
            type="checkbox"
            checked={registrationData.agreePrivacy || false}
            onChange={(e) => updateData('agreePrivacy', e.target.checked)}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="ml-2 text-sm text-gray-700">
            I agree to the{' '}
            <Link href="/privacy" className="text-blue-600 hover:text-blue-500">Privacy Policy</Link>
          </span>
        </label>
        {errors.agreePrivacy && <p className="text-red-600 text-sm">{errors.agreePrivacy}</p>}

        <label className="flex items-start">
          <input
            type="checkbox"
            checked={registrationData.gdprConsent || false}
            onChange={(e) => updateData('gdprConsent', e.target.checked)}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="ml-2 text-sm text-gray-700">
            I consent to the processing of my personal data in accordance with GDPR
          </span>
        </label>
        {errors.gdprConsent && <p className="text-red-600 text-sm">{errors.gdprConsent}</p>}
      </div>
    </motion.div>
  )

  const renderStep6 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit</h2>
        <p className="text-gray-600">Please review your information before submitting</p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Role & Programs</h3>
          <p className="text-gray-700">Role: {registrationData.role}</p>
          <p className="text-gray-700">Programs: {registrationData.categories?.join(', ') || 'N/A'}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Personal Information</h3>
          <p className="text-gray-700">Name: {registrationData.firstName} {registrationData.lastName}</p>
          <p className="text-gray-700">Email: {registrationData.email}</p>
          <p className="text-gray-700">Country: {registrationData.country}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Verification</h3>
          <p className="text-gray-700">ID Type: {registrationData.idCardType}</p>
          <p className="text-gray-700">Password: {registrationData.password ? 'Set ✓' : 'Not set'}</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertCircle className="h-5 w-5 text-blue-600 mr-2" />
          <p className="text-blue-800 text-sm">
            After submission, you'll receive a verification email. Please check your inbox and follow the instructions to activate your account.
          </p>
        </div>
      </div>
    </motion.div>
  )

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1()
      case 2: return renderStep2()
      case 3: return renderStep3()
      case 4: return renderStep4()
      case 5: return renderStep5()
      case 6: return renderStep6()
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <PublicHeader />
      
      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mb-4"
              >
                <Logo size="lg" showText={false} />
              </motion.div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Join St Haroon School
              </h1>
              <p className="text-gray-600">
                Create your account to start your learning journey
              </p>
            </div>

            {/* Progress Bar */}
            {renderProgressBar()}

            {/* Form */}
            <div>
              <AnimatePresence mode="wait">
                {renderCurrentStep()}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </div>
                  ) : currentStep === totalSteps ? (
                    'Submit Registration'
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      
      <PublicFooter />
    </div>
  )
}