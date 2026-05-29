import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { Settings, Save, Plus, X, CreditCard, Hash } from 'lucide-react'

export default function SettingsPage() {
  const { settings, updateSettings } = useApp()
  const [form, setForm] = useState({ ...settings })
  const [saved, setSaved] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    updateSettings(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const addCard = () => {
    const card = prompt("Karta raqamini kiriting:")
    if (card?.trim()) set('cards', [...(form.cards || []), card.trim()])
  }
  const removeCard = (i) => set('cards', form.cards.filter((_, idx) => idx !== i))

  const addChannel = () => {
    const ch = prompt("Kanal ID yoki @username:")
    if (ch?.trim()) set('subChannels', [...(form.subChannels || []), ch.trim()])
  }
  const removeChannel = (i) => set('subChannels', form.subChannels.filter((_, idx) => idx !== i))

  const addAdmin = () => {
    const id = prompt("Admin Telegram ID:")
    if (id?.trim()) set('admins', [...(form.admins || []), id.trim()])
  }
  const removeAdmin = (i) => set('admins', form.admins.filter((_, idx) => idx !== i))

  const addSupport = () => {
    const id = prompt("Support Telegram ID:")
    if (id?.trim()) set('supports', [...(form.supports || []), id.trim()])
  }
  const removeSupport = (i) => set('supports', form.supports.filter((_, idx) => idx !== i))

  return (
    <div className="space-y-6 animate-slide-up max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-white">Sozlamalar</h1>
        <p className="text-sm text-dark-400">Tizim konfiguratsiyasi</p>
      </div>

      {/* Main settings */}
      <div className="card space-y-4">
        <h2 className="text-sm font-semibold text-dark-300 flex items-center gap-2">
          <Settings size={15} /> Asosiy sozlamalar
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Bot narxi (so'm)</label>
            <input className="input" type="number" value={form.botPrice}
                   onChange={e => set('botPrice', Number(e.target.value))} />
          </div>
          <div>
            <label className="label">Trial kunlar</label>
            <input className="input" type="number" value={form.trialDays}
                   onChange={e => set('trialDays', Number(e.target.value))} />
          </div>
          <div>
            <label className="label">Referral bonus (so'm)</label>
            <input className="input" type="number" value={form.referralBonus}
                   onChange={e => set('referralBonus', Number(e.target.value))} />
          </div>
          <div>
            <label className="label">Kunlik bonus (so'm)</label>
            <input className="input" type="number" value={form.dailyBonus}
                   onChange={e => set('dailyBonus', Number(e.target.value))} />
          </div>
        </div>

        <div>
          <label className="label">Owner ID</label>
          <input className="input" placeholder="Telegram ID" value={form.ownerId || ''}
                 onChange={e => set('ownerId', e.target.value)} />
        </div>
      </div>

      {/* Admins */}
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-dark-300">Adminlar</h2>
          <button className="btn-secondary text-xs py-1.5" onClick={addAdmin}>
            <Plus size={13} /> Qo'shish
          </button>
        </div>
        {(form.admins || []).length === 0 ? (
          <p className="text-xs text-dark-500">Admin yo'q</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {(form.admins || []).map((id, i) => (
              <div key={i} className="flex items-center gap-1 bg-dark-800 px-2 py-1 rounded-lg text-xs text-dark-200">
                <Hash size={11} className="text-primary-400" />{id}
                <button onClick={() => removeAdmin(i)} className="text-dark-500 hover:text-red-400 ml-1">
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Supports */}
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-dark-300">Support xodimlar</h2>
          <button className="btn-secondary text-xs py-1.5" onClick={addSupport}>
            <Plus size={13} /> Qo'shish
          </button>
        </div>
        {(form.supports || []).length === 0 ? (
          <p className="text-xs text-dark-500">Support yo'q</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {(form.supports || []).map((id, i) => (
              <div key={i} className="flex items-center gap-1 bg-dark-800 px-2 py-1 rounded-lg text-xs text-dark-200">
                <Hash size={11} className="text-blue-400" />{id}
                <button onClick={() => removeSupport(i)} className="text-dark-500 hover:text-red-400 ml-1">
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cards */}
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-dark-300 flex items-center gap-2">
            <CreditCard size={14} /> To'lov kartalari
          </h2>
          <button className="btn-secondary text-xs py-1.5" onClick={addCard}>
            <Plus size={13} /> Qo'shish
          </button>
        </div>
        {(form.cards || []).length === 0 ? (
          <p className="text-xs text-dark-500">Karta qo'shilmagan</p>
        ) : (
          <div className="space-y-1.5">
            {(form.cards || []).map((card, i) => (
              <div key={i} className="flex items-center justify-between bg-dark-800 px-3 py-2 rounded-lg">
                <code className="text-sm text-dark-200">{card}</code>
                <button onClick={() => removeCard(i)} className="text-dark-500 hover:text-red-400">
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sub Channels */}
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-dark-300">Majburiy kanallar</h2>
          <button className="btn-secondary text-xs py-1.5" onClick={addChannel}>
            <Plus size={13} /> Qo'shish
          </button>
        </div>
        {(form.subChannels || []).length === 0 ? (
          <p className="text-xs text-dark-500">Kanal qo'shilmagan</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {(form.subChannels || []).map((ch, i) => (
              <div key={i} className="flex items-center gap-1 bg-dark-800 px-2 py-1 rounded-lg text-xs text-dark-200">
                {ch}
                <button onClick={() => removeChannel(i)} className="text-dark-500 hover:text-red-400 ml-1">
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Save */}
      <button className={`btn-primary w-full ${saved ? '!bg-emerald-600' : ''}`} onClick={handleSave}>
        <Save size={16} />
        {saved ? 'Saqlandi ✓' : 'Saqlash'}
      </button>
    </div>
  )
}
