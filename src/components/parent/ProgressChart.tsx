'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface ProgressData {
  date: string
  progress: number
  time_spent: number
}

interface ProgressChartProps {
  childId: string
}

export function ProgressChart({ childId }: ProgressChartProps) {
  const [data, setData] = useState<ProgressData[]>([])
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState<'week' | 'month'>('week')

  useEffect(() => {
    fetchProgressData()
  }, [childId, timeframe])

  const fetchProgressData = async () => {
    try {
      const response = await fetch(`/api/parent/progress/${childId}?timeframe=${timeframe}`)
      if (response.ok) {
        const result = await response.json()
        setData(result.data || [])
      }
    } catch (error) {
      console.error('Error fetching progress data:', error)
    } finally {
      setLoading(false)
    }
  }

  const maxProgress = Math.max(...data.map(d => d.progress), 100)
  const maxTime = Math.max(...data.map(d => d.time_spent), 1)

  const getProgressTrend = () => {
    if (data.length < 2) return null
    
    const recent = data.slice(-3).reduce((sum, d) => sum + d.progress, 0) / 3
    const previous = data.slice(-6, -3).reduce((sum, d) => sum + d.progress, 0) / 3
    
    if (recent > previous) {
      return { type: 'increase', value: Math.round(((recent - previous) / previous) * 100) }
    } else {
      return { type: 'decrease', value: Math.round(((previous - recent) / previous) * 100) }
    }
  }

  const trend = getProgressTrend()

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-64 bg-gray-200 rounded"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-gray-900">Progress Trend</h3>
          {trend && (
            <div className={`flex items-center gap-1 text-sm ${
              trend.type === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend.type === 'increase' ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{trend.value}%</span>
            </div>
          )}
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setTimeframe('week')}
            className={`px-3 py-1 text-sm rounded-lg ${
              timeframe === 'week' 
                ? 'bg-primary-100 text-primary-700' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setTimeframe('month')}
            className={`px-3 py-1 text-sm rounded-lg ${
              timeframe === 'month' 
                ? 'bg-primary-100 text-primary-700' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Month
          </button>
        </div>
      </div>

      <div className="relative h-64">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 pr-2">
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>

        {/* Chart area */}
        <div className="ml-8 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0">
            {[0, 25, 50, 75, 100].map((value) => (
              <div
                key={value}
                className="absolute w-full border-t border-gray-200"
                style={{ bottom: `${value}%` }}
              />
            ))}
          </div>

          {/* Progress line */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            
            {data.length > 1 && (
              <>
                {/* Area under the line */}
                <path
                  d={`M 0 ${256 - (data[0].progress / maxProgress) * 256} ${data.map((point, index) => 
                    `L ${(index / (data.length - 1)) * 100}% ${256 - (point.progress / maxProgress) * 256}`
                  ).join(' ')} L 100% 256 L 0 256 Z`}
                  fill="url(#progressGradient)"
                />
                
                {/* Progress line */}
                <path
                  d={`M 0 ${256 - (data[0].progress / maxProgress) * 256} ${data.map((point, index) => 
                    `L ${(index / (data.length - 1)) * 100}% ${256 - (point.progress / maxProgress) * 256}`
                  ).join(' ')}`}
                  stroke="#3B82F6"
                  strokeWidth="2"
                  fill="none"
                />
              </>
            )}

            {/* Data points */}
            {data.map((point, index) => (
              <circle
                key={index}
                cx={`${(index / (data.length - 1)) * 100}%`}
                cy={256 - (point.progress / maxProgress) * 256}
                r="4"
                fill="#3B82F6"
                className="hover:r-6 transition-all cursor-pointer"
              >
                <title>{`${point.date}: ${point.progress}% progress, ${point.time_spent}h spent`}</title>
              </circle>
            ))}
          </svg>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 pt-2">
            {data.map((point, index) => (
              <span key={index} className={index % 2 === 0 ? '' : 'hidden sm:block'}>
                {new Date(point.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-gray-600">Progress %</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-gray-600">Time Spent (hours)</span>
        </div>
      </div>
    </div>
  )
}