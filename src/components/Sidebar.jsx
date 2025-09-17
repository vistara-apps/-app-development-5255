import React from 'react'
import { 
  Shield, 
  Activity, 
  AlertTriangle, 
  Zap, 
  Settings, 
  BarChart3,
  Puzzle
} from 'lucide-react'

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
  { id: 'integrations', name: 'Integrations', icon: Puzzle },
  { id: 'alerts', name: 'Alerts', icon: AlertTriangle },
  { id: 'incidents', name: 'Incidents', icon: Activity },
  { id: 'remediation', name: 'Remediation', icon: Zap },
  { id: 'settings', name: 'Settings', icon: Settings },
]

export default function Sidebar({ currentPage, onPageChange }) {
  return (
    <div className="w-64 bg-slate-800/50 backdrop-blur-sm border-r border-slate-700 min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <Shield className="h-8 w-8 text-blue-400" />
          <div>
            <h1 className="text-white font-bold text-lg">ProactiveAI</h1>
            <p className="text-slate-400 text-sm">Ops</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}