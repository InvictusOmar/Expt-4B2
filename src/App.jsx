import React, { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import StatsGrid from './components/StatsGrid.jsx'
import UserTable from './components/UserTable.jsx'
import UserPanel from './components/UserPanel.jsx'
import InviteModal from './components/InviteModal.jsx'
import BulkActionBar from './components/BulkActionBar.jsx'
import Toast from './components/Toast.jsx'
import { useUsers } from './hooks/useUsers.js'
import { useToast } from './hooks/useToast.js'
import { INITIAL_USERS } from './data/users.js'
import styles from './App.module.css'

export default function App() {
  const [activeNav,   setActiveNav]   = useState('users')
  const [panelUserId, setPanelUserId] = useState(null)
  const [modalOpen,   setModalOpen]   = useState(false)

  const { toast, showToast } = useToast()

  const {
    users, filteredUsers, stats,
    selectedIds, filter, search, sortIdx,
    setFilter, setSearch,
    toggleSelect, toggleSelectAll, clearSelection,
    addUser, removeUser, updateUser,
    bulkUpdateRole, bulkSuspend, bulkRemove,
    cycleSort,
  } = useUsers()

  const panelUser = panelUserId ? users.find(u => u.id === panelUserId) ?? null : null

  // ── Export helper ────────────────────────────────────────────
  const handleExport = () => {
    const rows = [
      'Name,Email,Role,Status,Department,Joined,Activity',
      ...users.map(u =>
        `${u.first} ${u.last},${u.email},${u.role},${u.status},${u.dept},${u.joined},${u.activity}%`
      ),
    ].join('\n')
    const blob = new Blob([rows], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'nexus-users.csv'
    a.click()
    showToast('CSV exported successfully!')
  }

  const handleInvite = (form) => {
    addUser(form)
    showToast(`Invite sent to ${form.first || form.email}!`)
  }

  const handleRemove = (id) => {
    const u = users.find(x => x.id === id)
    removeUser(id)
    showToast(`${u?.first ?? 'User'} removed from workspace`)
  }

  const handleBulkRemove = () => {
    const n = selectedIds.size
    bulkRemove()
    showToast(`${n} user${n > 1 ? 's' : ''} removed`)
  }

  const handleBulkSuspend = () => {
    const n = selectedIds.size
    bulkSuspend()
    showToast(`${n} user${n > 1 ? 's' : ''} suspended`)
  }

  const handleBulkRole = (role) => {
    const n = selectedIds.size
    bulkUpdateRole(role)
    showToast(`Role updated to "${role}" for ${n} user${n > 1 ? 's' : ''}`)
  }

  return (
    <div className={styles.shell}>
      {/* Background glow */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <TopBar search={search} onSearch={setSearch} />

      <Sidebar activeNav={activeNav} onNav={setActiveNav} />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>User Management</h1>
            <p className={styles.pageSub}>
              {users.length} total members · {stats.pending} pending invite{stats.pending !== 1 ? 's' : ''}
            </p>
          </div>
          <div className={styles.headerActions}>
            <button className="btn btn-ghost" onClick={handleExport}>📤 Export</button>
            <button className="btn btn-ghost" onClick={() => showToast('CSV import — drag your file here!')}>
              📥 Import CSV
            </button>
            <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
              ＋ Invite User
            </button>
          </div>
        </div>

        <StatsGrid stats={stats} />

        <UserTable
          users={filteredUsers}
          selectedIds={selectedIds}
          allSelected={selectedIds.size === filteredUsers.length && filteredUsers.length > 0}
          sortIdx={sortIdx}
          filter={filter}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          onFilterChange={setFilter}
          onCycleSort={cycleSort}
          onRowClick={(id) => setPanelUserId(id)}
          onEdit={(id) => setPanelUserId(id)}
          onRemove={handleRemove}
        />
      </main>

      {/* Side panel */}
      <UserPanel
        user={panelUser}
        onClose={() => setPanelUserId(null)}
        onUpdate={updateUser}
        onRemove={handleRemove}
        showToast={showToast}
      />

      {/* Invite modal */}
      <InviteModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onInvite={handleInvite}
      />

      {/* Bulk action bar */}
      <BulkActionBar
        count={selectedIds.size}
        onChangeRole={handleBulkRole}
        onSuspend={handleBulkSuspend}
        onRemove={handleBulkRemove}
        onClear={clearSelection}
      />

      {/* Toast */}
      <Toast visible={toast.visible} msg={toast.msg} />
    </div>
  )
}
