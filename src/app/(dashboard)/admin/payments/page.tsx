'use client'

import { useState, useEffect } from 'react'
import { DollarSign, CreditCard, TrendingUp, RefreshCw, Download, Filter } from 'lucide-react'
import { DataTable, Column } from '@/components/admin/DataTable'
import { StatsCard } from '@/components/admin/StatsCard'
import { ChartCard } from '@/components/admin/ChartCard'
import { Breadcrumbs } from '@/components/admin/Breadcrumbs'

interface Payment {
  id: string
  user_name: string
  course_title: string
  amount: number
  currency: string
  payment_method: 'stripe' | 'paypal' | 'razorpay'
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  transaction_id: string
  created_at: string
}

const mockPayments: Payment[] = [
  {
    id: '1',
    user_name: 'John Doe',
    course_title: 'Introduction to Mathematics',
    amount: 99.99,
    currency: 'USD',
    payment_method: 'stripe',
    status: 'completed',
    transaction_id: 'pi_1234567890',
    created_at: '2024-01-20T10:30:00Z',
  },
  {
    id: '2',
    user_name: 'Sarah Wilson',
    course_title: 'Advanced Physics',
    amount: 149.99,
    currency: 'USD',
    payment_method: 'paypal',
    status: 'completed',
    transaction_id: 'PAYID-1234567890',
    created_at: '2024-01-19T15:45:00Z',
  },
  {
    id: '3',
    user_name: 'Mike Johnson',
    course_title: 'English Literature',
    amount: 89.99,
    currency: 'USD',
    payment_method: 'razorpay',
    status: 'pending',
    transaction_id: 'pay_1234567890',
    created_at: '2024-01-18T09:15:00Z',
  },
]

const revenueData = [
  { name: 'Jan', value: 12500 },
  { name: 'Feb', value: 15800 },
  { name: 'Mar', value: 18200 },
  { name: 'Apr', value: 16900 },
  { name: 'May', value: 21300 },
  { name: 'Jun', value: 19800 },
]

const paymentMethodData = [
  { name: 'Stripe', value: 45 },
  { name: 'PayPal', value: 35 },
  { name: 'Razorpay', value: 20 },
]

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('transactions')

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setPayments(mockPayments)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const getStatusBadge = (status: string) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status as keyof typeof colors]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const getPaymentMethodBadge = (method: string) => {
    const colors = {
      stripe: 'bg-blue-100 text-blue-800',
      paypal: 'bg-yellow-100 text-yellow-800',
      razorpay: 'bg-purple-100 text-purple-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[method as keyof typeof colors]}`}>
        {method.charAt(0).toUpperCase() + method.slice(1)}
      </span>
    )
  }

  const columns: Column<Payment>[] = [
    {
      key: 'user_name',
      label: 'User',
      sortable: true,
    },
    {
      key: 'course_title',
      label: 'Course',
      sortable: true,
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (amount, payment) => `${payment.currency} ${amount}`,
    },
    {
      key: 'payment_method',
      label: 'Method',
      sortable: true,
      render: (method) => getPaymentMethodBadge(method),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (status) => getStatusBadge(status),
    },
    {
      key: 'created_at',
      label: 'Date',
      sortable: true,
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, payment) => (
        <div className="flex items-center gap-2">
          {payment.status === 'completed' && (
            <button
              onClick={() => console.log('Refund payment:', payment.id)}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Refund
            </button>
          )}
          <button
            onClick={() => console.log('View details:', payment.id)}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Details
          </button>
        </div>
      ),
    },
  ]

  const tabs = [
    { id: 'transactions', label: 'Transactions' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'methods', label: 'Payment Methods' },
  ]

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  const thisMonthRevenue = payments
    .filter(p => {
      const paymentDate = new Date(p.created_at)
      const now = new Date()
      return paymentDate.getMonth() === now.getMonth() && 
             paymentDate.getFullYear() === now.getFullYear() &&
             p.status === 'completed'
    })
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Payments & Revenue' }]} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments & Revenue</h1>
          <p className="text-gray-600 mt-1">Monitor transactions and revenue analytics</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="btn-outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          <button className="btn-outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
          change={{ value: 23, type: 'increase' }}
          icon={DollarSign}
          color="green"
        />
        <StatsCard
          title="This Month"
          value={`$${thisMonthRevenue.toFixed(2)}`}
          change={{ value: 12, type: 'increase' }}
          icon={TrendingUp}
          color="blue"
        />
        <StatsCard
          title="Total Transactions"
          value={payments.length}
          change={{ value: 8, type: 'increase' }}
          icon={CreditCard}
          color="purple"
        />
        <StatsCard
          title="Success Rate"
          value="94.2%"
          change={{ value: 2, type: 'increase' }}
          icon={TrendingUp}
          color="green"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'transactions' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">All Methods</option>
                  <option value="stripe">Stripe</option>
                  <option value="paypal">PayPal</option>
                  <option value="razorpay">Razorpay</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Range
                </label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="year">This Year</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="btn-outline w-full">
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Transactions Table */}
          <DataTable
            data={payments}
            columns={columns}
            loading={loading}
            pagination={{
              page: 1,
              limit: 10,
              total: payments.length,
              onPageChange: (page) => console.log('Page changed:', page),
            }}
          />
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Revenue Chart */}
          <ChartCard
            title="Revenue Trend"
            subtitle="Monthly revenue for the past 6 months"
            type="line"
            data={revenueData}
            dataKey="value"
            xAxisKey="name"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Methods Distribution */}
            <ChartCard
              title="Payment Methods"
              subtitle="Distribution by payment method"
              type="pie"
              data={paymentMethodData}
              dataKey="value"
              height={250}
            />

            {/* Top Courses by Revenue */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Earning Courses</h3>
              <div className="space-y-4">
                {[
                  { name: 'Advanced Physics', revenue: 2450, students: 16 },
                  { name: 'Introduction to Mathematics', revenue: 2199, students: 22 },
                  { name: 'English Literature', revenue: 1799, students: 20 },
                ].map((course, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{course.name}</p>
                      <p className="text-sm text-gray-500">{course.students} students</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${course.revenue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'methods' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stripe */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Stripe</h3>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                  Active
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Credit card payments with 2.9% + 30¢ per transaction
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Transactions:</span>
                  <span className="font-medium">1,234</span>
                </div>
                <div className="flex justify-between">
                  <span>Volume:</span>
                  <span className="font-medium">$45,230</span>
                </div>
                <div className="flex justify-between">
                  <span>Success Rate:</span>
                  <span className="font-medium">96.2%</span>
                </div>
              </div>
              <button className="mt-4 btn-outline w-full">Configure</button>
            </div>

            {/* PayPal */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">PayPal</h3>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                  Active
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                PayPal payments with 2.9% + fixed fee per transaction
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Transactions:</span>
                  <span className="font-medium">856</span>
                </div>
                <div className="flex justify-between">
                  <span>Volume:</span>
                  <span className="font-medium">$32,180</span>
                </div>
                <div className="flex justify-between">
                  <span>Success Rate:</span>
                  <span className="font-medium">94.8%</span>
                </div>
              </div>
              <button className="mt-4 btn-outline w-full">Configure</button>
            </div>

            {/* Razorpay */}
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Razorpay</h3>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                  Test Mode
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Indian payment gateway with 2% per transaction
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Transactions:</span>
                  <span className="font-medium">423</span>
                </div>
                <div className="flex justify-between">
                  <span>Volume:</span>
                  <span className="font-medium">$18,950</span>
                </div>
                <div className="flex justify-between">
                  <span>Success Rate:</span>
                  <span className="font-medium">92.1%</span>
                </div>
              </div>
              <button className="mt-4 btn-outline w-full">Configure</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}