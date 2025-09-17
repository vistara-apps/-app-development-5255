import React, { useState } from 'react'
import { Save, Bell, DollarSign, Shield, Key, User, Mail } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')

  const [settings, setSettings] = useState({
    profile: {
      email: user?.email || '',
      name: 'Demo User',
      company: 'ProactiveAI Demo'
    },
    notifications: {
      email: true,
      slack: false,
      sms: false,
      criticalOnly: false,
      quietHours: false,
      quietStart: '22:00',
      quietEnd: '08:00'
    },
    integrations: {
      awsAccessKey: '••••••••••••••••',
      awsSecretKey: '••••••••••••••••••••••••••••••••',
      datadogApiKey: '••••••••••••••••••••••••••••••••',
      slackWebhook: '••••••••••••••••••••••••••••••••'
    },
    billing: {
      plan: user?.subscriptionTier || 'Pro',
      billingEmail: user?.email || '',
      autoUpgrade: true,
      costAlerts: true,
      budgetLimit: 500
    }
  })

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }))
  }

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'integrations', name: 'Integrations', icon: Key },
    { id: 'billing', name: 'Billing', icon: DollarSign },
    { id: 'security', name: 'Security', icon: Shield }
  ]

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
        <input
          type="text"
          value={settings.profile.name}
          onChange={(e) => updateSetting('profile', 'name', e.target.value)}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
        <input
          type="email"
          value={settings.profile.email}
          onChange={(e) => updateSetting('profile', 'email', e.target.value)}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Company</label>
        <input
          type="text"
          value={settings.profile.company}
          onChange={(e) => updateSetting('profile', 'company', e.target.value)}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Notification Channels</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <label className="text-slate-300 font-medium">Email Notifications</label>
            <p className="text-slate-400 text-sm">Receive alerts via email</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.email}
              onChange={(e) => updateSetting('notifications', 'email', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="text-slate-300 font-medium">Slack Integration</label>
            <p className="text-slate-400 text-sm">Send alerts to Slack channels</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.slack}
              onChange={(e) => updateSetting('notifications', 'slack', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="text-slate-300 font-medium">Critical Alerts Only</label>
            <p className="text-slate-400 text-sm">Only receive critical and high-priority alerts</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.criticalOnly}
              onChange={(e) => updateSetting('notifications', 'criticalOnly', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Quiet Hours</h3>
        <div className="flex items-center justify-between">
          <div>
            <label className="text-slate-300 font-medium">Enable Quiet Hours</label>
            <p className="text-slate-400 text-sm">Suppress non-critical alerts during specified hours</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications.quietHours}
              onChange={(e) => updateSetting('notifications', 'quietHours', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {settings.notifications.quietHours && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Start Time</label>
              <input
                type="time"
                value={settings.notifications.quietStart}
                onChange={(e) => updateSetting('notifications', 'quietStart', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">End Time</label>
              <input
                type="time"
                value={settings.notifications.quietEnd}
                onChange={(e) => updateSetting('notifications', 'quietEnd', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const renderIntegrationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">AWS Integration</h3>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Access Key ID</label>
          <input
            type="password"
            value={settings.integrations.awsAccessKey}
            onChange={(e) => updateSetting('integrations', 'awsAccessKey', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Secret Access Key</label>
          <input
            type="password"
            value={settings.integrations.awsSecretKey}
            onChange={(e) => updateSetting('integrations', 'awsSecretKey', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Third-party Services</h3>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Datadog API Key</label>
          <input
            type="password"
            value={settings.integrations.datadogApiKey}
            onChange={(e) => updateSetting('integrations', 'datadogApiKey', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Slack Webhook URL</label>
          <input
            type="password"
            value={settings.integrations.slackWebhook}
            onChange={(e) => updateSetting('integrations', 'slackWebhook', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  )

  const renderBillingSettings = () => (
    <div className="space-y-6">
      <div className="bg-blue-900/20 border border-blue-500/50 rounded-lg p-4">
        <h3 className="text-blue-400 font-semibold text-lg mb-2">Current Plan: {settings.billing.plan}</h3>
        <p className="text-blue-200 text-sm">
          {settings.billing.plan === 'Pro' ? '$49/month - Advanced AI features, unlimited integrations' : 'Free plan with limited features'}
        </p>
        <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          Upgrade Plan
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Billing Email</label>
          <input
            type="email"
            value={settings.billing.billingEmail}
            onChange={(e) => updateSetting('billing', 'billingEmail', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="text-slate-300 font-medium">Auto-upgrade for Incidents</label>
            <p className="text-slate-400 text-sm">Temporarily upgrade during critical incidents</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.billing.autoUpgrade}
              onChange={(e) => updateSetting('billing', 'autoUpgrade', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Budget Limit</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
            <input
              type="number"
              value={settings.billing.budgetLimit}
              onChange={(e) => updateSetting('billing', 'budgetLimit', parseInt(e.target.value))}
              className="w-full pl-8 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Password & Authentication</h3>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          Change Password
        </button>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
          Enable Two-Factor Authentication
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">API Access</h3>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">API Key</label>
          <div className="flex space-x-2">
            <input
              type="password"
              value="••••••••••••••••••••••••••••••••"
              readOnly
              className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
            />
            <button className="bg-slate-600 hover:bg-slate-500 text-white px-4 py-2 rounded-lg transition-colors">
              Regenerate
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Data & Privacy</h3>
        <div className="space-y-2">
          <button className="block w-full text-left bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-lg transition-colors">
            Download Account Data
          </button>
          <button className="block w-full text-left bg-red-900/20 hover:bg-red-900/30 border border-red-500/50 text-red-300 p-3 rounded-lg transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'integrations':
        return renderIntegrationSettings()
      case 'billing':
        return renderBillingSettings()
      case 'security':
        return renderSecuritySettings()
      default:
        return renderProfileSettings()
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-slate-300 mt-1">Manage your account and application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
            {renderTabContent()}
            
            <div className="mt-8 pt-6 border-t border-slate-700">
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}