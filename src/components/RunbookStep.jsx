import React from 'react'
import { CheckCircle, Clock, Play, AlertCircle } from 'lucide-react'

const RunbookStep = ({ step, variant = 'pending' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'completed':
        return {
          bg: 'bg-green-900/20 border-green-500/50',
          icon: CheckCircle,
          iconColor: 'text-green-400'
        }
      case 'in-progress':
        return {
          bg: 'bg-blue-900/20 border-blue-500/50',
          icon: Play,
          iconColor: 'text-blue-400'
        }
      case 'failed':
        return {
          bg: 'bg-red-900/20 border-red-500/50',
          icon: AlertCircle,
          iconColor: 'text-red-400'
        }
      default:
        return {
          bg: 'bg-slate-800/50 border-slate-600',
          icon: Clock,
          iconColor: 'text-slate-400'
        }
    }
  }

  const { bg, icon: Icon, iconColor } = getVariantStyles()

  return (
    <div className={`${bg} backdrop-blur-sm rounded-lg border p-4`}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-5 w-5 ${iconColor} mt-0.5`} />
        <div className="flex-1">
          <h4 className="text-white font-medium">{step.title}</h4>
          <p className="text-slate-400 text-sm mt-1">{step.description}</p>
          {step.command && (
            <code className="block bg-slate-900/50 rounded px-2 py-1 text-sm text-green-400 mt-2 font-mono">
              {step.command}
            </code>
          )}
          {step.estimatedTime && (
            <span className="text-xs text-slate-500 mt-2 block">
              Est. time: {step.estimatedTime}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default RunbookStep