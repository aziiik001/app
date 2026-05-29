import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Bot, Users, CreditCard, ClipboardList,
  Tag, Settings, ChevronLeft, ChevronRight, Zap
} from 'lucide-react'

const NAV = [
  { to: '/',         icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/bots',     icon: Bot,             label: 'Botlar' },
  { to: '/users',    icon: Users,           label: "Foydalanuvchilar" },
  { to: '/payments', icon: CreditCard,      label: "To'lovlar" },
  { to: '/tasks',    icon: ClipboardList,   label: 'Vazifalar' },
  { to: '/promos',   icon: Tag,             label: 'Promokodlar' },
  { to: '/settings', icon: Settings,        label: 'Sozlamalar' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <aside className={`
      flex flex-col bg-dark-900 border-r border-dark-800
      transition-all duration-300 ease-in-out shrink-0
      ${collapsed ? 'w-16' : 'w-56'}
    `}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-dark-800">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-sm text-white tracking-wide">BotBuilder</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 space-y-0.5 px-2">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
              transition-all duration-150 group
              ${isActive
                ? 'bg-primary-600/20 text-primary-400 border border-primary-800/50'
                : 'text-dark-400 hover:bg-dark-800 hover:text-dark-100'
              }
            `}
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-dark-800">
        <button
          onClick={() => setCollapsed(c => !c)}
          className="w-full flex items-center justify-center p-2 rounded-lg
                     text-dark-500 hover:bg-dark-800 hover:text-dark-200 transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  )
}
