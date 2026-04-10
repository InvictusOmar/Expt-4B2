import { useState, useMemo, useCallback } from 'react'
import { INITIAL_USERS, SORT_MODES } from '../data/users.js'

export function useUsers() {
  const [users, setUsers]           = useState(INITIAL_USERS)
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [filter, setFilter]         = useState('all')
  const [search, setSearch]         = useState('')
  const [sortIdx, setSortIdx]       = useState(0)

  // ── Derived list ──────────────────────────────────────────────
  const filteredUsers = useMemo(() => {
    let list = users.filter(u => {
      const q = search.toLowerCase()
      const matchSearch =
        !q ||
        `${u.first} ${u.last} ${u.email} ${u.dept}`
          .toLowerCase()
          .includes(q)
      if (!matchSearch) return false
      if (filter === 'all') return true
      if (['active', 'pending', 'suspended'].includes(filter))
        return u.status === filter
      if (['owner', 'admin', 'editor', 'viewer'].includes(filter))
        return u.role === filter
      return true
    })

    // Sort
    const mode = SORT_MODES[sortIdx]
    list = [...list].sort((a, b) => {
      if (mode === 'Name')     return `${a.first}${a.last}`.localeCompare(`${b.first}${b.last}`)
      if (mode === 'Email')    return a.email.localeCompare(b.email)
      if (mode === 'Role')     return a.role.localeCompare(b.role)
      if (mode === 'Activity') return b.activity - a.activity
      if (mode === 'Joined')   return new Date(a.joined) - new Date(b.joined)
      return 0
    })

    return list
  }, [users, filter, search, sortIdx])

  // ── Stats ─────────────────────────────────────────────────────
  const stats = useMemo(() => ({
    total:     users.length,
    active:    users.filter(u => u.online === 'online').length,
    pending:   users.filter(u => u.status === 'pending').length,
    suspended: users.filter(u => u.status === 'suspended').length,
  }), [users])

  // ── Selection helpers ─────────────────────────────────────────
  const toggleSelect = useCallback((id) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const toggleSelectAll = useCallback(() => {
    setSelectedIds(prev =>
      prev.size === filteredUsers.length
        ? new Set()
        : new Set(filteredUsers.map(u => u.id))
    )
  }, [filteredUsers])

  const clearSelection = useCallback(() => setSelectedIds(new Set()), [])

  // ── User mutations ────────────────────────────────────────────
  const addUser = useCallback((userData) => {
    setUsers(prev => [
      ...prev,
      {
        ...userData,
        id:       prev.length + 100 + Math.floor(Math.random() * 999),
        activity: 0,
        online:   'offline',
        joined:   new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        status:   'pending',
      },
    ])
  }, [])

  const removeUser = useCallback((id) => {
    setUsers(prev => prev.filter(u => u.id !== id))
    setSelectedIds(prev => { const n = new Set(prev); n.delete(id); return n })
  }, [])

  const updateUser = useCallback((id, patch) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...patch } : u))
  }, [])

  const bulkUpdateRole = useCallback((role) => {
    setUsers(prev =>
      prev.map(u => selectedIds.has(u.id) ? { ...u, role } : u)
    )
    clearSelection()
  }, [selectedIds, clearSelection])

  const bulkSuspend = useCallback(() => {
    setUsers(prev =>
      prev.map(u => selectedIds.has(u.id) ? { ...u, status: 'suspended', online: 'offline' } : u)
    )
    clearSelection()
  }, [selectedIds, clearSelection])

  const bulkRemove = useCallback(() => {
    setUsers(prev => prev.filter(u => !selectedIds.has(u.id)))
    clearSelection()
  }, [selectedIds, clearSelection])

  const cycleSort = useCallback(() => {
    setSortIdx(i => (i + 1) % SORT_MODES.length)
  }, [])

  return {
    users, filteredUsers, stats,
    selectedIds, filter, search, sortIdx,
    setFilter, setSearch,
    toggleSelect, toggleSelectAll, clearSelection,
    addUser, removeUser, updateUser,
    bulkUpdateRole, bulkSuspend, bulkRemove,
    cycleSort,
  }
}
