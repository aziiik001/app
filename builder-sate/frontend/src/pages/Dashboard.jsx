import React from 'react'
import { useApp } from '../context/AppContext.jsx'
import { Bot, Users, CreditCard, ClipboardList, TrendingUp, Activity } from 'lucide-react'

function StatCard({ icon: Icon, label, value, color = 'primary', sub }) {
  const colors = {
    primary:  'text-primary-400  bg-primary-900/30  border-primary-800/50',
    emerald:  'text-emerald-400  bg-emerald-900/30  border-emerald-800/50',
    blue:     'text-blue-400     bg-blue-900/30     border-blue-800/50',
    yellow:   'text-yellow-400   bg-yellow-900/30   border-yellow-800/50',
    red:      'text-red-400      bg-red-900/30      border-red-800/50',
  }
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-dark-400 uppercase tracking-wider">{label}</span>
        <div className={`p-2 rounded-lg border ${colors[color]}`}>
          <Icon size={15} />
        </div>
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {sub && <div className="text-xs text-dark-500 mt-1">{sub}</div>}
    </div>
  )
}

export default function Dashboard() {
  const { getStats, allPayments, allBots } = useApp()
  const stats = getStats()
  const recentPayments = allPayments().slice(0, 5)
  const recentBots = allBots().slice(0, 5)

  const formatMoney = (n) => n.toLocaleString('uz-UZ') + " so'm"

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-dark-400 mt-0.5">Tizim umumiy ko'rinishi</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users}       label="Foydalanuvchilar" value={stats.totalUsers}    color="blue"   />
        <StatCard icon={Bot}         label="Jami botlar"      value={stats.totalBots}     color="primary"
                  sub={`${stats.activeBots} faol`} />
        <StatCard icon={CreditCard}  label="Jami to'lovlar"   value={formatMoney(stats.totalPayments)} color="emerald" />
        <StatCard icon={ClipboardList} label="Kutilayotgan"   value={stats.pendingTasks}  color="yellow" />
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent payments */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-primary-400" />
            <h2 className="text-sm font-semibold text-white">So'nggi to'lovlar</h2>
          </div>
          {recentPayments.length === 0 ? (
            <p className="text-sm text-dark-500 py-4 text-center">Hozircha to'lov yo'q</p>
          ) : (
            <div className="space-y-2">
              {recentPayments.map(p => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-dark-800 last:border-0">
                  <div>
                    <div className="text-sm text-dark-200 font-medium">{p.userId || '—'}</div>
                    <div className="text-xs text-dark-500">{new Date(p.createdAt).toLocaleDateString('uz-UZ')}</div>
                  </div>
                  <span className="text-sm font-semibold text-emerald-400">{formatMoney(p.amount || 0)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent bots */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={16} className="text-primary-400" />
            <h2 className="text-sm font-semibold text-white">So'nggi botlar</h2>
          </div>
          {recentBots.length === 0 ? (
            <p className="text-sm text-dark-500 py-4 text-center">Hozircha bot yo'q</p>
          ) : (
            <div className="space-y-2">
              {recentBots.map(b => (
                <div key={b.id} className="flex items-center justify-between py-2 border-b border-dark-800 last:border-0">
                  <div>
                    <div className="text-sm text-dark-200 font-medium">@{b.username || b.id}</div>
                    <div className="text-xs text-dark-500">{b.ownerId || '—'}</div>
                  </div>
                  <span className={b.active ? 'badge-green' : 'badge-red'}>
                    {b.active ? 'Faol' : 'Nofaol'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
