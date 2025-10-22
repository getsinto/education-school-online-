'use client'

import { useState, useEffect } from 'react'
import { 
  Download, 
  Filter, 
  Search, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  Mail
} from 'lucide-react'

interface Student {
  id: string
  full_name: string
  email: string
  avatar_url?: string
  assignments: { [key: string]: number | null }
  quizzes: { [key: string]: number | null }
  overall_grade: number
  status: 'excellent' | 'good' | 'average' | 'struggling'
}

interface Assignment {
  id: string
  title: string
  max_marks: number
  due_date: string
}

interface Quiz {
  id: string
  title: string
  max_marks: number
  created_at: string
}

interface Course {
  id: string
  title: string
}

export default function GradebookPage() {
  const [selectedCourse, setSelectedCourse] = useState<string>('')
  const [courses, setCourses] = useState<Course[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchCourses()
  }, [])

  useEffect(() => {
    if (selectedCourse) {
      fetchGradebookData()
    }
  }, [selectedCourse])

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/teacher/courses')
      if (response.ok) {
        const data = await response.json()
        setCourses(data.courses || [])
        if (data.courses?.length > 0) {
          setSelectedCourse(data.courses[0].id)
        }
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    }
  }

  const fetchGradebookData = async () => {
    if (!selectedCourse) return
    
    setLoading(true)
    try {
      const response = await fetch(`/api/teacher/gradebook/${selectedCourse}`)
      if (response.ok) {
        const data = await response.json()
        setStudents(data.students || [])
        setAssignments(data.assignments || [])
        setQuizzes(data.quizzes || [])
      }
    } catch (error) {
      console.error('Error fetching gradebook data:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredStudents = students.filter(student =>
    student.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getGradeColor = (grade: number | null) => {
    if (grade === null) return 'text-gray-400'
    if (grade >= 90) return 'text-green-600'
    if (grade >= 80) return 'text-blue-600'
    if (grade >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'struggling':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <TrendingDown className="h-4 w-4 text-gray-400" />
    }
  }

  const exportGradebook = () => {
    // Implementation for exporting gradebook to Excel/CSV
    console.log('Exporting gradebook...')
  }

  const sendReminderEmails = () => {
    // Implementation for sending reminder emails to struggling students
    console.log('Sending reminder emails...')
  }

  if (loading && selectedCourse) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
          <div className="animate-pulse">
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gradebook</h1>
          <p className="text-gray-600 mt-1">Track and manage student grades</p>
        </div>
        <div className="flex gap-2 mt-4 sm:mt-0">
          <button
            onClick={sendReminderEmails}
            className="btn-outline"
          >
            <Mail className="h-4 w-4 mr-2" />
            Send Reminders
          </button>
          <button
            onClick={exportGradebook}
            className="btn-primary"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Course Selection and Filters */}
      <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Course
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Students
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {selectedCourse && (
        <>
          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Class Average</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {students.length > 0 
                      ? Math.round(students.reduce((sum, s) => sum + s.overall_grade, 0) / students.length)
                      : 0
                    }%
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Excellent (90%+)</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {students.filter(s => s.status === 'excellent').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <TrendingDown className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Average (70-79%)</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {students.filter(s => s.status === 'average').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Struggling (&lt;70%)</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {students.filter(s => s.status === 'struggling').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Gradebook Table */}
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="sticky left-0 bg-gray-50 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Student
                    </th>
                    {assignments.map((assignment) => (
                      <th key={assignment.id} className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                        <div className="truncate" title={assignment.title}>
                          {assignment.title}
                        </div>
                        <div className="text-gray-400 font-normal">
                          /{assignment.max_marks}
                        </div>
                      </th>
                    ))}
                    {quizzes.map((quiz) => (
                      <th key={quiz.id} className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                        <div className="truncate" title={quiz.title}>
                          {quiz.title}
                        </div>
                        <div className="text-gray-400 font-normal">
                          /{quiz.max_marks}
                        </div>
                      </th>
                    ))}
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Overall Grade
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="sticky left-0 bg-white px-6 py-4 whitespace-nowrap border-r border-gray-200">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8">
                            {student.avatar_url ? (
                              <img
                                className="h-8 w-8 rounded-full"
                                src={student.avatar_url}
                                alt={student.full_name}
                              />
                            ) : (
                              <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-700">
                                  {student.full_name.charAt(0)}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {student.full_name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {student.email}
                            </div>
                          </div>
                          <div className="ml-2">
                            {getStatusIcon(student.status)}
                          </div>
                        </div>
                      </td>
                      {assignments.map((assignment) => (
                        <td key={assignment.id} className="px-3 py-4 whitespace-nowrap text-center">
                          <span className={`text-sm font-medium ${getGradeColor(student.assignments[assignment.id] ?? null)}`}>
                            {student.assignments[assignment.id] ?? '-'}
                          </span>
                        </td>
                      ))}
                      {quizzes.map((quiz) => (
                        <td key={quiz.id} className="px-3 py-4 whitespace-nowrap text-center">
                          <span className={`text-sm font-medium ${getGradeColor(student.quizzes[quiz.id] ?? null)}`}>
                            {student.quizzes[quiz.id] ?? '-'}
                          </span>
                        </td>
                      ))}
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`text-sm font-bold ${getGradeColor(student.overall_grade)}`}>
                          {student.overall_grade}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
              <p className="text-gray-600">
                {searchTerm 
                  ? 'Try adjusting your search term' 
                  : 'No students are enrolled in this course yet'
                }
              </p>
            </div>
          )}
        </>
      )}

      {!selectedCourse && (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Select a course</h3>
          <p className="text-gray-600">Choose a course to view the gradebook</p>
        </div>
      )}
    </div>
  )
}