import React, { useState } from 'react'
import DataTable from '../components/DataTable'
import MetricChart from '../components/MetricChart'
import { Play, Pause, DollarSign, Clock, CheckCircle, XCircle, Zap } from 'lucide-react'

export default function Remediation() {
  const [remediationActions, setRemediationActions] = useState([
    {
      actionId: 'action-1',
      incidentId: 'inc-1',
      actionType: 'scale_up',
      description: 'Scale EC2 instances from 3 to 5',
      parameters: { instances: 5, instanceType: 't3.medium' },
      costImpact: 24.50,
      status: 'Executed',
      timestamp: '2024-01-20T10:45:00Z',
      estimatedTime: '2-3 minutes',
      actualTime: '2m 15s'
    },
    {
      actionId: 'action-2',
      incidentId: 'inc-1',
      actionType: 'restart_service',
      description: 'Restart unhealthy API gateway pods',
      parameters: { service: 'api-gateway', replicas: 3 },
      costImpact: 0,
      status: 'Executed',
      timestamp: '2024-01-20T10:42:00Z',
      estimatedTime: '30-60 seconds',
      actualTime: '45s'
    },
    {
      actionId: 'action-3',
      incidentId: 'inc-2',
      actionType: 'optimize_memory',
      description: 'Clear memory caches and restart workers',
      parameters: { workers: 8, cache_size: '2GB' },
      costImpact: 0,
      status: 'Pending',
      timestamp: '2024-01-20T10:50:00Z',
      estimatedTime: '1-2 minutes',
      actualTime: null
    },
    {
      actionId: 'action-4',
      incidentId: 'inc-3',
      actionType: 'rate_limit_adjust',
      description: 'Increase API rate limits temporarily',
      parameters: { limit: 1000, duration: '1hour' },
      costImpact: 5.25,
      status: 'Failed',
      timestamp: '2024-01-20T09:15:00Z',
      estimatedTime: '10 seconds',
      actualTime: '15s'
    }
  ])

  const [autoRemediationEnabled, setAutoRemediationEnabled] = useState(true)

  const executeAction = (actionId) => {
    setRemediationActions(actions =>
      actions.map(action =>
        action.actionId === actionId
          ? { ...action, status: 'Executed', actualTime: '1m 30s' }
          : action
      )
    )
  }

  const columns = [
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const getStatusIcon = () => {
          switch (value) {
            case 'Executed':
              return <CheckCircle className="h-4 w-4 text-green-400" />
            case 'Pending':
              return <Clock className="h-4 w-4 text-yellow-400" />
            case 'Failed':
              return <XCircle className="h-4 w-4 text-red-400" />
            default:
              return <Clock className="h-4 w-4 text-gray-400" />
          }
        }
        
        return (
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <span>{value}</span>
          </div>
        )
      }
    },
    {
      key: 'description',
      label: 'Action',
      render: (value, row) => (
        <div>
          <p className="font-medium text-white">{value}</p>
          <p className="text-sm text-slate-400 capitalize">
            {row.actionType.replace('_', ' ')}
          </p>
        </div>
      )
    },
    {
      key: 'costImpact',
      label: 'Cost Impact',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-4 w-4 text-green-400" />
          <span className={value > 0 ? 'text-yellow-400' : 'text-green-400'}>
            {value > 0 ? `+$${value.toFixed(2)}` : 'Free'}
          </span>
        </div>
      )
    },
    {
      key: 'estimatedTime',
      label: 'Time',
      render: (value, row) => (
        <div className="text-sm">
          <p className="text-white">Est: {value}</p>
          {row.actualTime && (
            <p className="text-slate-400">Actual: {row.actualTime}</p>
          )}
        </div>
      )
    },
    {
      key: 'timestamp',
      label: 'Executed',
      render: (value) => (
        <span className="text-sm">
          {new Date(value).toLocaleString()}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Control',
      render: (_, row) => (
        <div className="flex space-x-2">
          {row.status === 'Pending' && (
            <button
              onClick={() => executeAction(row.actionId)}
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition-colors flex items-center space-x-1"
            >
              <Play className="h-3 w-3" />
              <span>Execute</span>
            </button>
          )}
          {row.status === 'Failed' && (
            <button
              onClick={() => executeAction(row.actionId)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Retry
            </button>
          )}
        </div>
      )
    }
  ]

  // Generate cost savings data
  const costSavingsData = Array.from({ length: 12 }, (_, i) => ({
    time: new Date(Date.now() - (11 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
    value: Math.floor(Math.random() * 500) + 200
  }))

  const actionCounts = {
    total: remediationActions.length,
    executed: remediationActions.filter(a => a.status === 'Executed').length,
    pending: remediationActions.filter(a => a.status === 'Pending').length,
    failed: remediationActions.filter(a => a.status === 'Failed').length
  }

  const totalCostImpact = remediationActions
    .filter(a => a.status === 'Executed')
    .reduce((sum, action) => sum + action.costImpact, 0)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Automated Remediation</h1>
          <p className="text-slate-300 mt-1">Cost-aware AI-powered incident resolution</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-slate-300">Auto-Remediation</span>
            <button
              onClick={() => setAutoRemediationEnabled(!autoRemediationEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoRemediationEnabled ? 'bg-green-600' : 'bg-slate-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoRemediationEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Zap className="h-4 w-4" />
            <span>Configure AI</span>
          </button>
        </div>
      </div>

      {/* Remediation Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
          <p className="text-slate-400 text-sm">Total Actions</p>
          <p className="text-white text-2xl font-bold">{actionCounts.total}</p>
        </div>
        <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4">
          <p className="text-green-300 text-sm">Executed</p>
          <p className="text-white text-2xl font-bold">{actionCounts.executed}</p>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4">
          <p className="text-yellow-300 text-sm">Pending</p>
          <p className="text-white text-2xl font-bold">{actionCounts.pending}</p>
        </div>
        <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4">
          <p className="text-purple-300 text-sm">Cost Impact</p>
          <p className="text-white text-2xl font-bold">${totalCostImpact.toFixed(2)}</p>
        </div>
      </div>

      {/* Cost Savings Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricChart 
          data={costSavingsData} 
          title="Daily Cost Savings ($)" 
          color="#10b981" 
          type="bar"
          height={250}
        />
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
          <h3 className="text-white font-semibold text-lg mb-4">Cost Optimization Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">This Month</span>
              <span className="text-green-400 font-semibold">$12,450 saved</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Auto-scaling efficiency</span>
              <span className="text-white">94.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Avg resolution time</span>
              <span className="text-white">2m 15s</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Success rate</span>
              <span className="text-green-400">96.8%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Remediation Actions Table */}
      <DataTable 
        data={remediationActions} 
        columns={columns} 
        variant="sortable"
      />

      {/* AI Configuration */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/50 rounded-lg p-6">
        <h3 className="text-blue-400 font-semibold text-lg mb-4">AI Remediation Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-blue-300 font-medium">Max Cost per Action</label>
            <input 
              type="number" 
              defaultValue="50" 
              className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white"
            />
            <p className="text-blue-200 text-sm">Actions exceeding this cost require approval</p>
          </div>
          <div className="space-y-2">
            <label className="text-blue-300 font-medium">Auto-approval Threshold</label>
            <select className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white">
              <option>Critical incidents only</option>
              <option>Critical and Warning</option>
              <option>All incidents</option>
            </select>
            <p className="text-blue-200 text-sm">When to execute actions automatically</p>
          </div>
          <div className="space-y-2">
            <label className="text-blue-300 font-medium">Confidence Threshold</label>
            <input 
              type="range" 
              min="70" 
              max="95" 
              defaultValue="85" 
              className="w-full"
            />
            <p className="text-blue-200 text-sm">Minimum AI confidence: 85%</p>
          </div>
        </div>
      </div>

      {/* Recent Auto-Remediation Activity */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
        <h3 className="text-white font-semibold text-lg mb-4">Recent Auto-Remediation Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-sm">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <span className="text-slate-400">10:45 AM</span>
            <span className="text-white">Auto-scaled EC2 instances</span>
            <span className="text-green-400">+$24.50/day</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <span className="text-slate-400">10:42 AM</span>
            <span className="text-white">Restarted API gateway pods</span>
            <span className="text-green-400">Free</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <Clock className="h-4 w-4 text-yellow-400" />
            <span className="text-slate-400">10:50 AM</span>
            <span className="text-white">Memory optimization pending approval</span>
            <span className="text-gray-400">Free</span>
          </div>
        </div>
      </div>
    </div>
  )
}