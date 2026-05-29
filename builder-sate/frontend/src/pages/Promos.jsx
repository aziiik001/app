import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { Tag, Plus, Trash2, Copy, Check } from 'lucide-react'

function PromoModal({ onClose, onSave }) {
  const [form, setForm] = useState({ code: '', discount: 0, type: 'fixed', maxUses: 0, active: true })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const generateCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    set('code', Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join(''))
  }

  const handleSave = () => {
    if (!form.code.trim()) return
    onSave({ ...form, discount: Number(form.discount), maxUses: Number(form.maxUses) })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md animate-slide-up">
        <h2 className="text-base font-bold text-white mb-4">Promokod yaratish</h2>
        <div className="space-y-3">
          <div>
            <label className="label">Kod *</label>
            <div className="flex gap-2">
              <input className="input" placeholder="PROMO2025" value={form.code}
                     onChange={e => set('code', e.target.value.toUpperCase())} />
              <button className="btn-secondary shrink-0" onClick={generateCode}>Auto</button>
            </div>
          </div>
          <div>
            <label className="label">Chegirma turi</label>
            <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
              <option value="fixed">Miqdor (so'm)</option>
              <option value="percent">Foiz (%)</option>
            </select>
          </div>
          <div>
            <label className="label">Chegirma miqdori</label>
            <input className="input" type="number" value={form.discount}
                   onChange={e => set('discount', e.target.value)}
                   placeholder={form.type === 'percent' ? '10' : '5000'} />
          </div>
          <div>
            <label className="label">Maksimal foydalanish (0 = cheksiz)</label>
            <input className="input" type="number" value={form.maxUses}
                   onChange={e => set('maxUses', e.target.value)} />
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button className="btn-secondary flex-1" onClick={onClose}>Bekor</button>
          <button className="btn-primary flex-1" onClick={handleSave}>Yaratish</button>
        </div>
      </div>
    </div>
  )
}

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }
  return (
    <button onClick={handleCopy}
            className="ml-1 text-dark-500 hover:text-primary-400 transition-colors">
      {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
    </button>
  )
}

export default function Promos() {
  const { allPromos, addPromo, deletePromo } = useApp()
  const [showModal, setShowModal] = useState(false)
  const promos = allPromos()

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Promokodlar</h1>
          <p className="text-sm text-dark-400">{promos.length} ta promokod</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Yaratish
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800/50">
            <tr>
              <th className="table-head">Kod</th>
              <th className="table-head">Turi</th>
              <th className="table-head">Chegirma</th>
              <th className="table-head">Ishlatildi</th>
              <th className="table-head">Limit</th>
              <th className="table-head">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {promos.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-dark-500 text-sm">
                  <Tag size={32} className="mx-auto mb-2 opacity-30" />
                  Promokodlar yo'q
                </td>
              </tr>
            ) : promos.map(p => (
              <tr key={p.id} className="table-row">
                <td className="table-cell">
                  <div className="flex items-center">
                    <code className="font-mono text-sm text-primary-300 bg-primary-900/20 px-2 py-0.5 rounded">
                      {p.code}
                    </code>
                    <CopyBtn text={p.code} />
                  </div>
                </td>
                <td className="table-cell">
                  <span className={p.type === 'percent' ? 'badge-blue' : 'badge-purple'}>
                    {p.type === 'percent' ? 'Foiz' : 'Miqdor'}
                  </span>
                </td>
                <td className="table-cell font-semibold text-emerald-400">
                  {p.type === 'percent' ? `${p.discount}%` : `${(p.discount||0).toLocaleString()} so'm`}
                </td>
                <td className="table-cell text-dark-300">{p.uses || 0}</td>
                <td className="table-cell text-dark-400">{p.maxUses || '∞'}</td>
                <td className="table-cell">
                  <button onClick={() => deletePromo(p.id)}
                          className="text-dark-400 hover:text-red-400 transition-colors">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <PromoModal onClose={() => setShowModal(false)} onSave={addPromo} />}
    </div>
  )
}
