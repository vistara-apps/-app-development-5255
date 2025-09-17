import React, { useState, useEffect } from 'react'
import MetricChart from '../components/MetricChart'
import AlertCard from '../components/AlertCard'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Shield, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Zap
} from 'lucide-react'

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    uptime: 99.9,
    responseTime: 145,
    errorRate: 0.02,
    costSavings: 12400
  })

  const [recentAlerts, setRecentAlerts] = useState([
    {
      alertId: 'alert-1',
      metricName: 'High CPU Usage',
      source: 'AWS CloudWatch',
      severity: 'warning',
      timestamp: new Date().toISOString(),
      isActionable: true
    },
    {
      alertId: 'alert-2',
      metricName: 'Database Connection Pool',
      source: 'Datadog',
      severity: 'critical',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      isActionable: true
    },
    {
      alertId: 'alert-3',
      metricName: 'Memory Usage Normal',
      source: 'Prometheus',
      severity: 'info',
      timestamp: new Date(Date.now() - 600000).toISOString(),
      isActionable: false
    }
  ])

  // Generate mock time series data
  const generateTimeSeriesData = (points = 24) => {
    return Array.from({ length: points }, (_, i) => ({
      time: `${String(i).padStart(2, '0')}:00`,
      value: Math.floor(Math.random() * 100) + 50
    }))
  }

  const uptimeData = generateTimeSeriesData()
  const responseTimeData = generateTimeSeriesData().map(d => ({ ...d, value: d.value * 2 + 100 }))
  const predictiveData = generateTimeSeriesData().map(d => ({ ...d, value: Math.random() * 10 + 85 }))

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">AI-Powered Operations Dashboard</h1>
        <p className="text-slate-300">Real-time monitoring with predictive insights and automated remediation</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">System Uptime</p>
              <p className="text-2xl font-bold">{metrics.uptime}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-200" />
          </div>
          <div className="mt-2 flex items-center text-green-100 text-sm">
            <CheckCircle className="h-4 w-4 mr-1" />
            <span>All systems operational</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Avg Response Time</p>
              <p className="text-2xl font-bold">{metrics.responseTime}ms</p>
            </div>
            <Activity className="h-8 w-8 text-blue-200" />
          </div>
          <div className="mt-2 flex items-center text-blue-100 text-sm">
            <TrendingDown className="h-4 w-4 mr-1" />
            <span>12% improvement</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">Error Rate</p>
              <p className="text-2xl font-bold">{metrics.errorRate}%</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-yellow-200" />
          </div>
          <div className="mt-2 flex items-center text-yellow-100 text-sm">
            <Shield className="h-4 w-4 mr-1" />
            <span>Within SLA limits</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Cost Savings</p>
              <p className="text-2xl font-bold">${metrics.costSavings.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-purple-200" />
          </div>
          <div className="mt-2 flex items-center text-purple-100 text-sm">
            <Zap className="h-4 w-4 mr-1" />
            <span>AI optimizations</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricChart 
          data={uptimeData} 
          title="System Uptime (24h)" 
          color="#10b981" 
          type="area"
        />
        <MetricChart 
          data={responseTimeData} 
          title="Response Time Trends" 
          color="#3b82f6" 
          type="line"
        />
      </div>

      {/* Predictive Analytics & Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <MetricChart 
            data={predictiveData} 
            title="AI Failure Prediction Score" 
            color="#f59e0b" 
            type="area"
            height={250}
          />
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
            <h3 className="text-white font-semibold mb-2">AI Insights</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p>• High confidence: System stable for next 6 hours</p>
              <p>• Recommendation: Scale down non-critical services to save $200/day</p>
              <p>• Predicted maintenance window: Sunday 2-4 AM optimal</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-white font-semibold text-lg">Recent Alerts</h3>
          {recentAlerts.map((alert) => (
            <AlertCard key={alert.alertId} alert={alert} />
          ))}
          <button className="w-full bg-slate-700/50 hover:bg-slate-600/50 text-white py-3 rounded-lg transition-colors">
            View All Alerts
          </button>
        </div>
      </div>

      {/* AI Remediation Actions */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
        <h3 className="text-white font-semibold text-lg mb-4">Recent AI Remediation Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4">
            <h4 className="text-green-400 font-medium">Auto-scaled EC2 instances</h4>
            <p className="text-green-200 text-sm mt-1">Detected traffic spike, scaled from 3 to 5 instances</p>
            <p className="text-green-300 text-xs mt-2">Cost impact: +$12/hour</p>
          </div>
          <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
            <h4 className="text-blue-400 font-medium">Restarted unhealthy service</h4>
            <p className="text-blue-200 text-sm mt-1">API Gateway health check failed, service restarted</p>
            <p className="text-blue-300 text-xs mt-2">Resolution time: 45 seconds</p>
          </div>
          <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4">
            <h4 className="text-purple-400 font-medium">Optimized database queries</h4>
            <p className="text-purple-200 text-sm mt-1">AI identified slow queries, applied index optimization</p>
            <p className="text-purple-300 text-xs mt-2">Performance gain: 67%</p>
          </div>
        </div>
      </div>
    </div>
  )
}