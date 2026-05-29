import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

// Default / demo data — replaces empty JSON files at runtime
const DEFAULT_SETTINGS = {
  ownerId: null,
  admins: [],
  supports: [],
  botPrice: 10000,
  trialDays: 7,
  referralBonus: 1000,
  dailyBonus: 500,
  cards: [],
  subChannels: [],
}

const DEFAULT_USERS = {}
const DEFAULT_BOTS = {}
const DEFAULT_PAYMENTS = {}
const DEFAULT_TASKS = {}
const DEFAULT_PROMOS = {}

// localStorage helpers
const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

export function AppProvider({ children }) {
  const [settings, setSettingsState] = useState(() => load('settings', DEFAULT_SETTINGS))
  const [users,    setUsersState]    = useState(() => load('users', DEFAULT_USERS))
  const [bots,     setBotsState]     = useState(() => load('bots', DEFAULT_BOTS))
  const [payments, setPaymentsState] = useState(() => load('payments', DEFAULT_PAYMENTS))
  const [tasks,    setTasksState]    = useState(() => load('tasks', DEFAULT_TASKS))
  const [promos,   setPromosState]   = useState(() => load('promos', DEFAULT_PROMOS))

  // Persist on change
  useEffect(() => { save('settings', settings) }, [settings])
  useEffect(() => { save('users', users) },       [users])
  useEffect(() => { save('bots', bots) },         [bots])
  useEffect(() => { save('payments', payments) }, [payments])
  useEffect(() => { save('tasks', tasks) },       [tasks])
  useEffect(() => { save('promos', promos) },     [promos])

  // ── Settings helpers ────────────────────────────────────────────────
  const updateSettings = (patch) => setSettingsState(s => ({ ...s, ...patch }))

  // ── Users helpers ───────────────────────────────────────────────────
  const getUser   = (id) => users[id] || null
  const setUser   = (id, data) => setUsersState(u => ({ ...u, [id]: { ...u[id], ...data } }))
  const allUsers  = () => Object.entries(users).map(([id, u]) => ({ id, ...u }))

  // ── Bots helpers ────────────────────────────────────────────────────
  const getBot    = (id) => bots[id] || null
  const setBot    = (id, data) => setBotsState(b => ({ ...b, [id]: { ...b[id], ...data } }))
  const deleteBot = (id) => setBotsState(b => { const nb = { ...b }; delete nb[id]; return nb })
  const allBots   = () => Object.entries(bots).map(([id, b]) => ({ id, ...b }))

  // ── Payments helpers ────────────────────────────────────────────────
  const addPayment = (data) => {
    const id = `pay_${Date.now()}`
    setPaymentsState(p => ({ ...p, [id]: { id, createdAt: new Date().toISOString(), ...data } }))
    return id
  }
  const allPayments = () => Object.values(payments).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  // ── Tasks helpers ───────────────────────────────────────────────────
  const addTask    = (data) => {
    const id = `task_${Date.now()}`
    setTasksState(t => ({ ...t, [id]: { id, createdAt: new Date().toISOString(), status: 'pending', ...data } }))
    return id
  }
  const updateTask = (id, patch) => setTasksState(t => ({ ...t, [id]: { ...t[id], ...patch } }))
  const allTasks   = () => Object.values(tasks).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  // ── Promos helpers ──────────────────────────────────────────────────
  const addPromo    = (data) => {
    const id = `promo_${Date.now()}`
    setPromosState(p => ({ ...p, [id]: { id, uses: 0, ...data } }))
    return id
  }
  const deletePromo = (id) => setPromosState(p => { const np = { ...p }; delete np[id]; return np })
  const allPromos   = () => Object.values(promos)

  // ── Stats ───────────────────────────────────────────────────────────
  const getStats = () => ({
    totalUsers:    Object.keys(users).length,
    totalBots:     Object.keys(bots).length,
    activeBots:    Object.values(bots).filter(b => b.active).length,
    totalPayments: Object.values(payments).reduce((s, p) => s + (p.amount || 0), 0),
    pendingTasks:  Object.values(tasks).filter(t => t.status === 'pending').length,
  })

  return (
    <AppContext.Provider value={{
      settings, updateSettings,
      users, getUser, setUser, allUsers,
      bots, getBot, setBot, deleteBot, allBots,
      payments, addPayment, allPayments,
      tasks, addTask, updateTask, allTasks,
      promos, addPromo, deletePromo, allPromos,
      getStats,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
