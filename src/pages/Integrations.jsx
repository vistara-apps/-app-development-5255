import React, { useState } from 'react'
import { Plus, Check, X, Settings, Trash2 } from 'lucide-react'

export default function Integrations() {
  const [integrations, setIntegrations] = useState([
    {
      integrationId: 'int-1',
      provider: 'AWS CloudWatch',
      status: 'Active',
      createdAt: '2024-01-10T00:00:00Z',
      metrics: 156,
      icon: '☁️'
    },
    {
      integrationId: 'int-2',
      provider: 'Datadog',
      status: 'Active',
      createdAt: '2024-01-12T00:00:00Z',
      metrics: 89,
      icon: '🐕'
    },
    {
      integrationId: 'int-3',
      provider: 'Prometheus',
      status: 'Inactive',
      createdAt: '2024-01-15T00:00:00Z',
      metrics: 0,
      icon: '🔥'
    }
  ])

  const [showAddModal, setShowAddModal] = useState(false)

  const availableProviders = [
    { name: 'AWS CloudWatch', icon: '☁️', description: 'Monitor AWS resources and applications' },
    { name: 'Google Cloud Monitoring', icon: '🌐', description: 'Monitor GCP infrastructure' },
    { name: 'Azure Monitor', icon: '💙', description: 'Monitor Azure services' },
    { name: 'Datadog', icon: '🐕', description: 'Full-stack observability platform' },
    { name: 'New Relic', icon: '📊', description: 'Application performance monitoring' },
    { name: 'Prometheus', icon: '🔥', description: 'Open-source monitoring system' }
  ]

  const handleAddIntegration = (provider) => {
    const newIntegration = {
      integrationId: `int-${Date.now()}`,
      provider: provider.name,
      status: 'Active',
      createdAt: new Date().toISOString(),
      metrics: Math.floor(Math.random() * 100) + 20,
      icon: provider.icon
    }
    setIntegrations([...integrations, newIntegration])
    setShowAddModal(false)
  }

  const handleToggleStatus = (id) => {
    setIntegrations(integrations.map(int => 
      int.integrationId === id 
        ? { ...int, status: int.status === 'Active' ? 'Inactive' : 'Active' }
        : int
    ))
  }

  const handleDeleteIntegration = (id) => {
    setIntegrations(integrations.filter(int => int.integrationId !== id))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Integrations</h1>
          <p className="text-slate-300 mt-1">Connect your monitoring tools and cloud providers</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Integration</span>
        </button>
      </div>

      {/* Active Integrations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <div
            key={integration.integrationId}
            className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6 hover:border-slate-600 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{integration.icon}</span>
                <div>
                  <h3 className="text-white font-semibold">{integration.provider}</h3>
                  <p className="text-slate-400 text-sm">
                    {integration.metrics} metrics monitored
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleStatus(integration.integrationId)}
                  className={`p-1 rounded-full ${
                    integration.status === 'Active' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-600 text-gray-300'
                  }`}
                >
                  {integration.status === 'Active' ? 
                    <Check className="h-4 w-4" /> : 
                    <X className="h-4 w-4" />
                  }
                </button>
                <button className="p-1 text-slate-400 hover:text-white">
                  <Settings className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDeleteIntegration(integration.integrationId)}
                  className="p-1 text-slate-400 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Status</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  integration.status === 'Active' 
                    ? 'bg-green-900/50 text-green-300' 
                    : 'bg-red-900/50 text-red-300'
                }`}>
                  {integration.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-slate-400">Added</span>
                <span className="text-slate-300">
                  {new Date(integration.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Integration Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 max-w-2xl w-full m-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-white">Add New Integration</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableProviders.map((provider) => (
                <button
                  key={provider.name}
                  onClick={() => handleAddIntegration(provider)}
                  className="bg-slate-700/50 hover:bg-slate-600/50 rounded-lg p-4 text-left transition-colors border border-slate-600 hover:border-slate-500"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{provider.icon}</span>
                    <div>
                      <h3 className="text-white font-medium">{provider.name}</h3>
                      <p className="text-slate-400 text-sm mt-1">{provider.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Integration Guide */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
        <h3 className="text-white font-semibold text-lg mb-4">Integration Setup Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <h4 className="text-blue-400 font-medium">1. Connect Provider</h4>
            <p className="text-slate-300 text-sm">
              Select your monitoring tool or cloud provider from the available options above.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-blue-400 font-medium">2. Configure Access</h4>
            <p className="text-slate-300 text-sm">
              Provide API keys or OAuth credentials with appropriate read permissions.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-blue-400 font-medium">3. Start Monitoring</h4>
            <p className="text-slate-300 text-sm">
              Our AI will begin analyzing your metrics and providing insights immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}