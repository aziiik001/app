import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { Users, Search, Plus, Shield, Headphones } from 'lucide-react'

function UserModal({ onClose, onSave }) {
  const [form, setForm] = useState({ userId: '', name: '', balance: 0, role: 'user' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const handleSave = () => {
    if (!form.userId.trim()) return
    onSave(form)
    onClose()
  }
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md animate-slide-up">
        <h2 className="text-base font-bold text-white mb-4">Foydalanuvchi qo'shish</h2>
        <div className="space-y-3">
          <div>
            <label className="label">Telegram ID *</label>
            <input className="input" placeholder="123456789" value={form.userId}
                   onChange={e => set('userId', e.target.value)} />
          </div>
          <div>
            <label className="label">Ism</label>
            <input className="input" placeholder="Ali Valiyev" value={form.name}
                   onChange={e => set('name', e.target.value)} />
          </div>
          <div>
            <label className="label">Balans (so'm)</label>
            <input className="input" type="number" value={form.balance}
                   onChange={e => set('balance', Number(e.target.value))} />
          </div>
          <div>
            <label className="label">Rol</label>
            <select className="input" value={form.role} onChange={e => set('role', e.target.value)}>
              <option value="user">Foydalanuvchi</option>
              <option value="admin">Admin</option>
              <option value="support">Support</option>
            </select>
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

const roleBadge = (role) => {
  if (role === 'admin')   return <span className="badge-purple"><Shield size={10} />Admin</span>
  if (role === 'support') return <span className="badge-blue"><Headphones size={10} />Support</span>
  return <span className="badge-yellow">User</span>
}

export default function UsersPage() {
  const { allUsers, setUser } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')

  const users = allUsers().filter(u =>
    !search || (u.name || '').toLowerCase().includes(search.toLowerCase()) || u.id.includes(search)
  )

  const handleSave = (form) => {
    setUser(form.userId, {
      name: form.name,
      balance: form.balance,
      role: form.role,
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Foydalanuvchilar</h1>
          <p className="text-sm text-dark-400">{allUsers().length} ta foydalanuvchi</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
        <input className="input pl-9" placeholder="Qidirish (ism, ID)..." value={search}
               onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800/50">
            <tr>
              <th className="table-head">ID</th>
              <th className="table-head">Ism</th>
              <th className="table-head">Balans</th>
              <th className="table-head">Rol</th>
              <th className="table-head">Sana</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-dark-500 text-sm">
                  <Users size={32} className="mx-auto mb-2 opacity-30" />
                  Foydalanuvchilar topilmadi
                </td>
              </tr>
            ) : users.map(u => (
              <tr key={u.id} className="table-row">
                <td className="table-cell"><code className="text-xs text-dark-400">{u.id}</code></td>
                <td className="table-cell font-medium text-white">{u.name || '—'}</td>
                <td className="table-cell text-emerald-400 font-semibold">
                  {(u.balance || 0).toLocaleString()} so'm
                </td>
                <td className="table-cell">{roleBadge(u.role)}</td>
                <td className="table-cell text-dark-500 text-xs">
                  {u.createdAt ? new Date(u.createdAt).toLocaleDateString('uz-UZ') : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <UserModal onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  )
}
