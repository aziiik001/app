import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { Bot, Plus, Trash2, ToggleLeft, ToggleRight, Search } from 'lucide-react'

function BotModal({ onClose, onSave }) {
  const [form, setForm] = useState({ token: '', username: '', ownerId: '', active: true })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.token.trim()) return
    onSave(form)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md animate-slide-up">
        <h2 className="text-base font-bold text-white mb-4">Yangi bot qo'shish</h2>
        <div className="space-y-3">
          <div>
            <label className="label">Bot Token *</label>
            <input className="input" placeholder="123456:ABC-DEF..." value={form.token}
                   onChange={e => set('token', e.target.value)} />
          </div>
          <div>
            <label className="label">Username</label>
            <input className="input" placeholder="@mybotname" value={form.username}
                   onChange={e => set('username', e.target.value)} />
          </div>
          <div>
            <label className="label">Egasi (User ID)</label>
            <input className="input" placeholder="123456789" value={form.ownerId}
                   onChange={e => set('ownerId', e.target.value)} />
          </div>
          <div className="flex items-center gap-2 mt-1">
            <button onClick={() => set('active', !form.active)} className="text-primary-400">
              {form.active ? <ToggleRight size={24} /> : <ToggleLeft size={24} className="text-dark-500" />}
            </button>
            <span className="text-sm text-dark-300">Darhol faollashtirish</span>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button className="btn-secondary flex-1" onClick={onClose}>Bekor</button>
          <button className="btn-primary flex-1" onClick={handleSave}>Saqlash</button>
        </div>
      </div>
    </div>
  )
}

export default function Bots() {
  const { allBots, setBot, deleteBot } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')

  const bots = allBots().filter(b =>
    !search || (b.username || '').toLowerCase().includes(search.toLowerCase()) || b.id.includes(search)
  )

  const handleSave = (form) => {
    const id = `bot_${Date.now()}`
    setBot(id, { ...form, createdAt: new Date().toISOString() })
  }

  const toggleActive = (bot) => setBot(bot.id, { active: !bot.active })

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Botlar</h1>
          <p className="text-sm text-dark-400">{allBots().length} ta bot ro'yxatda</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
        <input className="input pl-9" placeholder="Bot qidirish..." value={search}
               onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800/50">
            <tr>
              <th className="table-head">Username</th>
              <th className="table-head">Egasi</th>
              <th className="table-head">Token</th>
              <th className="table-head">Holat</th>
              <th className="table-head">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {bots.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-dark-500 text-sm">
                  <Bot size={32} className="mx-auto mb-2 opacity-30" />
                  Botlar topilmadi
                </td>
              </tr>
            ) : bots.map(bot => (
              <tr key={bot.id} className="table-row">
                <td className="table-cell font-medium text-white">
                  @{bot.username || '—'}
                </td>
                <td className="table-cell text-dark-400">{bot.ownerId || '—'}</td>
                <td className="table-cell">
                  <code className="text-xs bg-dark-800 px-2 py-0.5 rounded text-dark-300">
                    {bot.token ? bot.token.slice(0, 12) + '...' : '—'}
                  </code>
                </td>
                <td className="table-cell">
                  <span className={bot.active ? 'badge-green' : 'badge-red'}>
                    {bot.active ? 'Faol' : 'Nofaol'}
                  </span>
                </td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleActive(bot)}
                            className="text-dark-400 hover:text-primary-400 transition-colors" title="Holat o'zgartirish">
                      {bot.active ? <ToggleRight size={18} className="text-primary-400" /> : <ToggleLeft size={18} />}
                    </button>
                    <button onClick={() => deleteBot(bot.id)}
                            className="text-dark-400 hover:text-red-400 transition-colors" title="O'chirish">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <BotModal onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  )
}
