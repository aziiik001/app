import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Bots from './pages/Bots.jsx'
import UsersPage from './pages/Users.jsx'
import Payments from './pages/Payments.jsx'
import Tasks from './pages/Tasks.jsx'
import Promos from './pages/Promos.jsx'
import SettingsPage from './pages/SettingsPage.jsx'

export default function App() {
  return (
    <AppProvider>
      <div className="flex h-screen overflow-hidden bg-dark-950">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 animate-fade-in">
            <Routes>
              <Route path="/"         element={<Dashboard />} />
              <Route path="/bots"     element={<Bots />} />
              <Route path="/users"    element={<UsersPage />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/tasks"    element={<Tasks />} />
              <Route path="/promos"   element={<Promos />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </AppProvider>
  )
}
