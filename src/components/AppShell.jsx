import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

export default function AppShell({ children, currentPage, onPageChange }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <div className="flex">
        <Sidebar currentPage={currentPage} onPageChange={onPageChange} />
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 p-4 lg:p-6">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}