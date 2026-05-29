import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { ClipboardList, Plus, Check, X, Clock } from 'lucide-react'

function TaskModal({ onClose, onSave }) {
  const [form, setForm] = useState({ title: '', description: '', assignedTo: '', priority: 'normal' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const handleSave = () => {
    if (!form.title.trim()) return
    onSave(form)
    onClose()
  }
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md animate-slide-up">
        <h2 className="text-base font-bold text-white mb-4">Yangi vazifa</h2>
        <div className="space-y-3">
          <div>
            <label className="label">Sarlavha *</label>
            <input className="input" placeholder="Vazifa nomi" value={form.title}
                   onChange={e => set('title', e.target.value)} />
          </div>
          <div>
            <label className="label">Tavsif</label>
            <textarea className="input resize-none h-20" placeholder="Batafsil tavsif..."
                      value={form.description} onChange={e => set('description', e.target.value)} />
          </div>
          <div>
            <label className="label">Mas'ul (User ID)</label>
            <input className="input" placeholder="123456789" value={form.assignedTo}
                   onChange={e => set('assignedTo', e.target.value)} />
          </div>
          <div>
            <label className="label">Muhimlik</label>
            <select className="input" value={form.priority} onChange={e => set('priority', e.target.value)}>
              <option value="low">Past</option>
              <option value="normal">O'rta</option>
              <option value="high">Yuqori</option>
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

const PRIORITY = {
  high:   <span className="badge-red">Yuqori</span>,
  normal: <span className="badge-yellow">O'rta</span>,
  low:    <span className="badge-blue">Past</span>,
}

const STATUS = {
  pending:   <span className="badge-yellow"><Clock size={10} />Kutilmoqda</span>,
  done:      <span className="badge-green"><Check size={10} />Bajarildi</span>,
  cancelled: <span className="badge-red"><X size={10} />Bekor</span>,
}

export default function Tasks() {
  const { allTasks, addTask, updateTask } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState('all')
  const tasks = allTasks().filter(t => filter === 'all' || t.status === filter)

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Vazifalar</h1>
          <p className="text-sm text-dark-400">{allTasks().length} ta vazifa</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {[['all','Hammasi'],['pending','Kutilmoqda'],['done','Bajarildi'],['cancelled','Bekor']].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    filter === v ? 'bg-primary-600 text-white' : 'bg-dark-800 text-dark-400 hover:text-dark-200'
                  }`}>
            {l}
          </button>
        ))}
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800/50">
            <tr>
              <th className="table-head">Sarlavha</th>
              <th className="table-head">Mas'ul</th>
              <th className="table-head">Muhimlik</th>
              <th className="table-head">Holat</th>
              <th className="table-head">Sana</th>
              <th className="table-head">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-dark-500 text-sm">
                  <ClipboardList size={32} className="mx-auto mb-2 opacity-30" />
                  Vazifalar topilmadi
                </td>
              </tr>
            ) : tasks.map(t => (
              <tr key={t.id} className="table-row">
                <td className="table-cell">
                  <div className="font-medium text-white">{t.title}</div>
                  {t.description && <div className="text-xs text-dark-500 mt-0.5">{t.description}</div>}
                </td>
                <td className="table-cell text-dark-400 text-xs">{t.assignedTo || '—'}</td>
                <td className="table-cell">{PRIORITY[t.priority] || PRIORITY.normal}</td>
                <td className="table-cell">{STATUS[t.status] || STATUS.pending}</td>
                <td className="table-cell text-xs text-dark-500">
                  {new Date(t.createdAt).toLocaleDateString('uz-UZ')}
                </td>
                <td className="table-cell">
                  {t.status === 'pending' && (
                    <div className="flex gap-1.5">
                      <button onClick={() => updateTask(t.id, { status: 'done' })}
                              className="p-1 rounded hover:bg-emerald-900/30 text-dark-400 hover:text-emerald-400 transition-colors" title="Bajarildi">
                        <Check size={14} />
                      </button>
                      <button onClick={() => updateTask(t.id, { status: 'cancelled' })}
                              className="p-1 rounded hover:bg-red-900/30 text-dark-400 hover:text-red-400 transition-colors" title="Bekor qilish">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <TaskModal onClose={() => setShowModal(false)} onSave={addTask} />}
    </div>
  )
}
