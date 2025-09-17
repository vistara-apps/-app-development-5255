import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Integrations from './pages/Integrations'
import Alerts from './pages/Alerts'
import Incidents from './pages/Incidents'
import Remediation from './pages/Remediation'
import Settings from './pages/Settings'
import AuthProvider from './contexts/AuthContext'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'integrations':
        return <Integrations />
      case 'alerts':
        return <Alerts />
      case 'incidents':
        return <Incidents />
      case 'remediation':
        return <Remediation />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <AuthProvider>
      <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
        {renderPage()}
      </AppShell>
    </AuthProvider>
  )
}

export default App