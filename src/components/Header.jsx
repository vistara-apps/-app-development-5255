import React from 'react'
import { Bell, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { user } = useAuth()

  return (
    <header className="bg-white/10 backdrop-blur-sm border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl font-semibold">AI-Powered Uptime Monitoring</h2>
          <p className="text-slate-300 text-sm">Prevent incidents, optimize costs, gain insights</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-slate-300 hover:text-white transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
              3
            </span>
          </button>
          
          <div className="flex items-center space-x-2 bg-slate-800/50 rounded-lg px-3 py-2">
            <User className="h-5 w-5 text-slate-300" />
            <div className="text-sm">
              <p className="text-white font-medium">{user?.email}</p>
              <p className="text-slate-400">{user?.subscriptionTier} Plan</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}