import React from 'react'
import { AlertTriangle, CheckCircle, XCircle, Clock } from 'lucide-react'

const AlertCard = ({ alert, variant = 'default' }) => {
  const getVariantStyles = () => {
    switch (alert.severity || variant) {
      case 'critical':
        return {
          bg: 'bg-red-900/20 border-red-500/50',
          icon: XCircle,
          iconColor: 'text-red-400',
          textColor: 'text-red-100'
        }
      case 'warning':
        return {
          bg: 'bg-yellow-900/20 border-yellow-500/50',
          icon: AlertTriangle,
          iconColor: 'text-yellow-400',
          textColor: 'text-yellow-100'
        }
      case 'info':
        return {
          bg: 'bg-blue-900/20 border-blue-500/50',
          icon: CheckCircle,
          iconColor: 'text-blue-400',
          textColor: 'text-blue-100'
        }
      default:
        return {
          bg: 'bg-slate-800/50 border-slate-600',
          icon: Clock,
          iconColor: 'text-slate-400',
          textColor: 'text-slate-100'
        }
    }
  }

  const { bg, icon: Icon, iconColor, textColor } = getVariantStyles()

  return (
    <div className={`${bg} backdrop-blur-sm rounded-lg border p-4 transition-all hover:scale-105`}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-5 w-5 ${iconColor} mt-0.5`} />
        <div className="flex-1 min-w-0">
          <h4 className={`font-medium ${textColor}`}>{alert.metricName}</h4>
          <p className="text-slate-400 text-sm mt-1">{alert.source}</p>
          <div className="flex items-center justify-between mt-2">
            <span className={`text-xs px-2 py-1 rounded-full ${
              alert.isActionable ? 'bg-green-900/50 text-green-300' : 'bg-gray-900/50 text-gray-400'
            }`}>
              {alert.isActionable ? 'Actionable' : 'Informational'}
            </span>
            <span className="text-slate-500 text-xs">
              {new Date(alert.timestamp).toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertCard