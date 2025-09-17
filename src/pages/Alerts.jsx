import React, { useState } from 'react'
import DataTable from '../components/DataTable'
import AlertCard from '../components/AlertCard'
import { Filter, Search, Bell, BellOff } from 'lucide-react'

export default function Alerts() {
  const [alerts, setAlerts] = useState([
    {
      alertId: 'alert-1',
      metricName: 'High CPU Usage - Production',
      source: 'AWS CloudWatch',
      severity: 'critical',
      timestamp: '2024-01-20T10:30:00Z',
      status: 'New',
      isActionable: true,
      threshold: '> 85%'
    },
    {
      alertId: 'alert-2',
      metricName: 'Database Connection Pool',
      source: 'Datadog',
      severity: 'warning',
      timestamp: '2024-01-20T10:25:00Z',
      status: 'Acknowledged',
      isActionable: true,
      threshold: '> 80% pool usage'
    },
    {
      alertId: 'alert-3',
      metricName: 'Memory Usage Normal',
      source: 'Prometheus',
      severity: 'info',
      timestamp: '2024-01-20T10:20:00Z',
      status: 'Resolved',
      isActionable: false,
      threshold: '< 70%'
    },
    {
      alertId: 'alert-4',
      metricName: 'API Response Time Spike',
      source: 'New Relic',
      severity: 'warning',
      timestamp: '2024-01-20T10:15:00Z',
      status: 'New',
      isActionable: true,
      threshold: '> 500ms'
    },
    {
      alertId: 'alert-5',
      metricName: 'Disk Space Low',
      source: 'AWS CloudWatch',
      severity: 'critical',
      timestamp: '2024-01-20T10:10:00Z',
      status: 'Suppressed',
      isActionable: true,
      threshold: '< 10% free'
    }
  ])

  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus
    const matchesSearch = alert.metricName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.source.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSeverity && matchesStatus && matchesSearch
  })

  const handleStatusChange = (alertId, newStatus) => {
    setAlerts(alerts.map(alert => 
      alert.alertId === alertId ? { ...alert, status: newStatus } : alert
    ))
  }

  const columns = [
    {
      key: 'severity',
      label: 'Severity',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'critical' ? 'bg-red-900/50 text-red-300' :
          value === 'warning' ? 'bg-yellow-900/50 text-yellow-300' :
          'bg-blue-900/50 text-blue-300'
        }`}>
          {value.toUpperCase()}
        </span>
      )
    },
    {
      key: 'metricName',
      label: 'Alert',
      render: (value, row) => (
        <div>
          <p className="font-medium text-white">{value}</p>
          <p className="text-sm text-slate-400">{row.source}</p>
        </div>
      )
    },
    {
      key: 'threshold',
      label: 'Threshold',
      render: (value) => (
        <code className="text-sm bg-slate-900/50 px-2 py-1 rounded text-yellow-400">
          {value}
        </code>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value, row) => (
        <select
          value={value}
          onChange={(e) => handleStatusChange(row.alertId, e.target.value)}
          className="bg-slate-700 text-white text-sm rounded px-2 py-1 border border-slate-600"
        >
          <option value="New">New</option>
          <option value="Acknowledged">Acknowledged</option>
          <option value="Resolved">Resolved</option>
          <option value="Suppressed">Suppressed</option>
        </select>
      )
    },
    {
      key: 'timestamp',
      label: 'Time',
      render: (value) => (
        <span className="text-sm">
          {new Date(value).toLocaleString()}
        </span>
      )
    },
    {
      key: 'isActionable',
      label: 'Action',
      render: (value) => (
        value ? (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
            Auto-Fix
          </button>
        ) : (
          <span className="text-slate-500 text-sm">Info only</span>
        )
      )
    }
  ]

  const alertCounts = {
    total: alerts.length,
    critical: alerts.filter(a => a.severity === 'critical').length,
    warning: alerts.filter(a => a.severity === 'warning').length,
    new: alerts.filter(a => a.status === 'New').length
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Alert Management</h1>
          <p className="text-slate-300 mt-1">AI-filtered actionable alerts with noise reduction</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Bell className="h-4 w-4" />
            <span>Configure Alerts</span>
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <BellOff className="h-4 w-4" />
            <span>Silence All</span>
          </button>
        </div>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
          <p className="text-slate-400 text-sm">Total Alerts</p>
          <p className="text-white text-2xl font-bold">{alertCounts.total}</p>
        </div>
        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
          <p className="text-red-300 text-sm">Critical</p>
          <p className="text-white text-2xl font-bold">{alertCounts.critical}</p>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4">
          <p className="text-yellow-300 text-sm">Warning</p>
          <p className="text-white text-2xl font-bold">{alertCounts.warning}</p>
        </div>
        <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
          <p className="text-blue-300 text-sm">New</p>
          <p className="text-white text-2xl font-bold">{alertCounts.new}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="warning">Warning</option>
                <option value="info">Info</option>
              </select>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
            >
              <option value="all">All Status</option>
              <option value="New">New</option>
              <option value="Acknowledged">Acknowledged</option>
              <option value="Resolved">Resolved</option>
              <option value="Suppressed">Suppressed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alert Cards for Mobile */}
      <div className="block lg:hidden space-y-4">
        {filteredAlerts.map((alert) => (
          <AlertCard key={alert.alertId} alert={alert} />
        ))}
      </div>

      {/* Alert Table for Desktop */}
      <div className="hidden lg:block">
        <DataTable 
          data={filteredAlerts} 
          columns={columns} 
          variant="sortable"
        />
      </div>

      {/* AI Noise Reduction Info */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/50 rounded-lg p-6">
        <h3 className="text-purple-400 font-semibold text-lg mb-2">AI Noise Reduction Active</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-purple-300 font-medium">Filtered Out Today</p>
            <p className="text-white text-xl font-bold">127 alerts</p>
            <p className="text-purple-200">Non-actionable or duplicate</p>
          </div>
          <div>
            <p className="text-purple-300 font-medium">Accuracy Rate</p>
            <p className="text-white text-xl font-bold">94.2%</p>
            <p className="text-purple-200">Correctly identified noise</p>
          </div>
          <div>
            <p className="text-purple-300 font-medium">Time Saved</p>
            <p className="text-white text-xl font-bold">3.2 hours</p>
            <p className="text-purple-200">Reduced investigation time</p>
          </div>
        </div>
      </div>
    </div>
  )
}