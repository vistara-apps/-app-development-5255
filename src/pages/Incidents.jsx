import React, { useState } from 'react'
import DataTable from '../components/DataTable'
import RunbookStep from '../components/RunbookStep'
import { Clock, CheckCircle, AlertTriangle, Play, X } from 'lucide-react'

export default function Incidents() {
  const [incidents, setIncidents] = useState([
    {
      incidentId: 'inc-1',
      title: 'Database Performance Degradation',
      status: 'Investigating',
      severity: 'critical',
      detectedAt: '2024-01-20T10:30:00Z',
      resolvedAt: null,
      rootCause: null,
      affectedServices: ['User API', 'Payment Service'],
      estimatedImpact: 'High'
    },
    {
      incidentId: 'inc-2',
      title: 'High Memory Usage - Web Servers',
      status: 'Mitigated',
      severity: 'warning',
      detectedAt: '2024-01-20T09:15:00Z',
      resolvedAt: null,
      rootCause: 'Memory leak in user session handler',
      affectedServices: ['Web Frontend'],
      estimatedImpact: 'Medium'
    },
    {
      incidentId: 'inc-3',
      title: 'API Rate Limiting Issues',
      status: 'Resolved',
      severity: 'warning',
      detectedAt: '2024-01-20T08:00:00Z',
      resolvedAt: '2024-01-20T08:45:00Z',
      rootCause: 'Third-party service rate limits exceeded',
      affectedServices: ['External API Gateway'],
      estimatedImpact: 'Low'
    }
  ])

  const [selectedIncident, setSelectedIncident] = useState(null)

  const runbookSteps = [
    {
      title: 'Initial Assessment',
      description: 'Check system metrics and identify scope of impact',
      command: 'kubectl get pods --all-namespaces | grep -v Running',
      estimatedTime: '2-3 minutes',
      status: 'completed'
    },
    {
      title: 'Database Connection Analysis',
      description: 'Analyze database connection pool and query performance',
      command: 'SELECT * FROM pg_stat_activity WHERE state = \'active\';',
      estimatedTime: '5 minutes',
      status: 'in-progress'
    },
    {
      title: 'Scale Database Connections',
      description: 'Increase database connection pool size temporarily',
      command: 'kubectl scale deployment db-proxy --replicas=5',
      estimatedTime: '1-2 minutes',
      status: 'pending'
    },
    {
      title: 'Monitor Recovery',
      description: 'Verify system metrics return to normal levels',
      estimatedTime: '10-15 minutes',
      status: 'pending'
    }
  ]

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
      key: 'title',
      label: 'Incident',
      render: (value, row) => (
        <div>
          <p className="font-medium text-white">{value}</p>
          <p className="text-sm text-slate-400">
            {row.affectedServices.join(', ')}
          </p>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const getStatusIcon = () => {
          switch (value) {
            case 'Resolved':
              return <CheckCircle className="h-4 w-4 text-green-400" />
            case 'Investigating':
              return <Clock className="h-4 w-4 text-yellow-400" />
            case 'Mitigated':
              return <AlertTriangle className="h-4 w-4 text-blue-400" />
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
      key: 'detectedAt',
      label: 'Detected',
      render: (value) => (
        <span className="text-sm">
          {new Date(value).toLocaleString()}
        </span>
      )
    },
    {
      key: 'estimatedImpact',
      label: 'Impact',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'High' ? 'bg-red-900/50 text-red-300' :
          value === 'Medium' ? 'bg-yellow-900/50 text-yellow-300' :
          'bg-green-900/50 text-green-300'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <button
          onClick={() => setSelectedIncident(row)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
        >
          View Details
        </button>
      )
    }
  ]

  const incidentCounts = {
    total: incidents.length,
    active: incidents.filter(i => i.status !== 'Resolved').length,
    critical: incidents.filter(i => i.severity === 'critical' && i.status !== 'Resolved').length,
    resolved: incidents.filter(i => i.status === 'Resolved').length
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Incident Management</h1>
          <p className="text-slate-300 mt-1">AI-guided incident response and resolution</p>
        </div>
        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <AlertTriangle className="h-4 w-4" />
          <span>Create Incident</span>
        </button>
      </div>

      {/* Incident Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
          <p className="text-slate-400 text-sm">Total Incidents</p>
          <p className="text-white text-2xl font-bold">{incidentCounts.total}</p>
        </div>
        <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4">
          <p className="text-yellow-300 text-sm">Active</p>
          <p className="text-white text-2xl font-bold">{incidentCounts.active}</p>
        </div>
        <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
          <p className="text-red-300 text-sm">Critical</p>
          <p className="text-white text-2xl font-bold">{incidentCounts.critical}</p>
        </div>
        <div className="bg-green-900/20 border border-green-500/50 rounded-lg p-4">
          <p className="text-green-300 text-sm">Resolved Today</p>
          <p className="text-white text-2xl font-bold">{incidentCounts.resolved}</p>
        </div>
      </div>

      {/* Incidents Table */}
      <DataTable 
        data={incidents} 
        columns={columns} 
        variant="sortable"
      />

      {/* Incident Detail Modal */}
      {selectedIncident && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedIncident.title}</h2>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedIncident.severity === 'critical' ? 'bg-red-900/50 text-red-300' :
                      selectedIncident.severity === 'warning' ? 'bg-yellow-900/50 text-yellow-300' :
                      'bg-blue-900/50 text-blue-300'
                    }`}>
                      {selectedIncident.severity.toUpperCase()}
                    </span>
                    <span className="text-slate-400">
                      Detected: {new Date(selectedIncident.detectedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedIncident(null)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Incident Details */}
                <div className="space-y-4">
                  <div className="bg-slate-900/50 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-3">Incident Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Status:</span>
                        <span className="text-white">{selectedIncident.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Impact:</span>
                        <span className="text-white">{selectedIncident.estimatedImpact}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Affected Services:</span>
                        <span className="text-white">{selectedIncident.affectedServices.join(', ')}</span>
                      </div>
                      {selectedIncident.rootCause && (
                        <div className="pt-2 border-t border-slate-700">
                          <span className="text-slate-400">Root Cause:</span>
                          <p className="text-white mt-1">{selectedIncident.rootCause}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
                    <h3 className="text-blue-400 font-semibold mb-3">AI Insights</h3>
                    <div className="space-y-2 text-sm text-blue-200">
                      <p>• Similar incident resolved 2 weeks ago with database scaling</p>
                      <p>• 89% confidence this is connection pool exhaustion</p>
                      <p>• Estimated resolution time: 15-30 minutes</p>
                      <p>• Recommended action: Scale database proxy instances</p>
                    </div>
                  </div>
                </div>

                {/* AI-Guided Runbook */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">AI-Guided Runbook</h3>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm flex items-center space-x-1">
                      <Play className="h-4 w-4" />
                      <span>Auto-Execute</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    {runbookSteps.map((step, index) => (
                      <RunbookStep 
                        key={index} 
                        step={step} 
                        variant={step.status}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
        <h3 className="text-white font-semibold text-lg mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-slate-400">10:45 AM</span>
            <span className="text-white">AI auto-scaled database connections (+2 instances)</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-slate-400">10:42 AM</span>
            <span className="text-white">Runbook step 2 completed: Database analysis finished</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-slate-400">10:30 AM</span>
            <span className="text-white">New incident detected: Database Performance Degradation</span>
          </div>
        </div>
      </div>
    </div>
  )
}