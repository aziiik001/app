import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { CreditCard, Plus, CheckCircle, XCircle, Clock } from 'lucide-react'

const STATUS_BADGE = {
  paid:    <span className="badge-green"><CheckCircle size={10} />To'landi</span>,
  pending: <span className="badge-yellow"><Clock size={10} />Kutilmoqda</span>,
  failed:  <span className="badge-red"><XCircle size={10} />Xatolik</span>,
}

function PaymentModal({ onClose, onSave }) {
  const [form, setForm] = useState({ userId: '', amount: '', botId: '', status: 'paid', note: '' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const handleSave = () => {
    if (!form.userId.trim() || !form.amount) return
    onSave({ ...form, amount: Number(form.amount) })
    onClose()
  }
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md animate-slide-up">
        <h2 className="text-base font-bold text-white mb-4">To'lov qo'shish</h2>
        <div className="space-y-3">
          <div>
            <label className="label">Foydalanuvchi ID *</label>
            <input className="input" placeholder="123456789" value={form.userId}
                   onChange={e => set('userId', e.target.value)} />
          </div>
          <div>
            <label className="label">Miqdor (so'm) *</label>
            <input className="input" type="number" placeholder="10000" value={form.amount}
                   onChange={e => set('amount', e.target.value)} />
          </div>
          <div>
            <label className="label">Bot ID</label>
            <input className="input" placeholder="bot_123" value={form.botId}
                   onChange={e => set('botId', e.target.value)} />
          </div>
          <div>
            <label className="label">Holat</label>
            <select className="input" value={form.status} onChange={e => set('status', e.target.value)}>
              <option value="paid">To'landi</option>
              <option value="pending">Kutilmoqda</option>
              <option value="failed">Xatolik</option>
            </select>
          </div>
          <div>
            <label className="label">Izoh</label>
            <input className="input" placeholder="Ixtiyoriy izoh" value={form.note}
                   onChange={e => set('note', e.target.value)} />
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

export default function Payments() {
  const { allPayments, addPayment } = useApp()
  const [showModal, setShowModal] = useState(false)
  const payments = allPayments()
  const total = payments.filter(p => p.status === 'paid').reduce((s, p) => s + (p.amount || 0), 0)

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">To'lovlar</h1>
          <p className="text-sm text-dark-400">
            {payments.length} ta to'lov · Jami: <span className="text-emerald-400 font-semibold">{total.toLocaleString()} so'm</span>
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800/50">
            <tr>
              <th className="table-head">Sana</th>
              <th className="table-head">Foydalanuvchi</th>
              <th className="table-head">Bot</th>
              <th className="table-head">Miqdor</th>
              <th className="table-head">Holat</th>
              <th className="table-head">Izoh</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-dark-500 text-sm">
                  <CreditCard size={32} className="mx-auto mb-2 opacity-30" />
                  To'lovlar topilmadi
                </td>
              </tr>
            ) : payments.map(p => (
              <tr key={p.id} className="table-row">
                <td className="table-cell text-xs text-dark-500">
                  {new Date(p.createdAt).toLocaleDateString('uz-UZ')}
                </td>
                <td className="table-cell"><code className="text-xs text-dark-400">{p.userId}</code></td>
                <td className="table-cell text-dark-400 text-xs">{p.botId || '—'}</td>
                <td className="table-cell font-semibold text-emerald-400">
                  {(p.amount || 0).toLocaleString()} so'm
                </td>
                <td className="table-cell">{STATUS_BADGE[p.status] || STATUS_BADGE.pending}</td>
                <td className="table-cell text-dark-500 text-xs">{p.note || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <PaymentModal onClose={() => setShowModal(false)} onSave={addPayment} />}
    </div>
  )
}
