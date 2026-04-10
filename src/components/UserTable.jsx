import React from 'react'
import { getInitials, getAvatarClass, SORT_MODES } from '../data/users.js'
import styles from './UserTable.module.css'

export default function UserTable({
  users,
  selectedIds,
  allSelected,
  sortIdx,
  filter,
  onToggleSelect,
  onToggleSelectAll,
  onFilterChange,
  onCycleSort,
  onRowClick,
  onEdit,
  onRemove,
}) {
  const STATUS_FILTERS = [
    { value: 'all', label: 'All Users' },
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
    { value: 'suspended', label: 'Suspended' },
  ]
  const ROLE_FILTERS = [
    { value: 'owner', label: 'Owner' },
    { value: 'admin', label: 'Admin' },
    { value: 'editor', label: 'Editor' },
    { value: 'viewer', label: 'Viewer' },
  ]

  return (
    <>
      {/* Filter Bar */}
      <div className={styles.filterBar}>
        {STATUS_FILTERS.map(f => (
          <button
            key={f.value}
            className={`${styles.pill} ${filter === f.value ? styles.pillActive : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
        <div className={styles.sep} />
        {ROLE_FILTERS.map(f => (
          <button
            key={f.value}
            className={`${styles.pill} ${filter === f.value ? styles.pillActive : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
        <button className={styles.sortBtn} onClick={onCycleSort}>
          ↕ Sort: {SORT_MODES[sortIdx]}
        </button>
      </div>

      {/* Table */}
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div
            className={styles.th}
            onClick={onToggleSelectAll}
            title={allSelected ? 'Deselect all' : 'Select all'}
          >
            <span className={`${styles.checkbox} ${allSelected ? styles.checked : ''}`}>
              {allSelected ? '✓' : ''}
            </span>
          </div>
          <div className={styles.th}>User</div>
          <div className={styles.th}>Role</div>
          <div className={styles.th}>Status</div>
          <div className={styles.th}>Joined</div>
          <div className={styles.th}>Activity</div>
          <div className={styles.th} />
        </div>

        {users.length === 0 && (
          <div className={styles.empty}>No users match this filter.</div>
        )}

        {users.map(u => {
          const sel = selectedIds.has(u.id)
          return (
            <div
              key={u.id}
              className={`${styles.row} ${sel ? styles.rowSelected : ''}`}
              onClick={() => onRowClick(u.id)}
            >
              <div
                className={`${styles.checkbox} ${sel ? styles.checked : ''}`}
                onClick={e => { e.stopPropagation(); onToggleSelect(u.id) }}
              >
                {sel ? '✓' : ''}
              </div>

              <div className={styles.userInfo}>
                <div className={`${styles.avatar} ${getAvatarClass(u.id)}`}>
                  {getInitials(u.first, u.last)}
                  <span className={`${styles.onlineDot} ${styles[u.online]}`} />
                </div>
                <div>
                  <div className={styles.userName}>{u.first} {u.last}</div>
                  <div className={styles.userEmail}>{u.email}</div>
                </div>
              </div>

              <div>
                <span className={`badge badge-${u.role}`}>{u.role}</span>
              </div>

              <div>
                <span className="status-badge">
                  <span className={`status-dot dot-${u.status}`} />
                  {u.status}
                </span>
              </div>

              <div className={styles.joined}>{u.joined}</div>

              <div className="activity-bar-wrap">
                <div className="activity-bar">
                  <div className="activity-fill" style={{ width: `${u.activity}%` }} />
                </div>
                <span className="activity-pct">{u.activity}%</span>
              </div>

              <div className={styles.rowActions}>
                <button
                  className="icon-btn"
                  title="Edit"
                  onClick={e => { e.stopPropagation(); onEdit(u.id) }}
                >
                  ✎
                </button>
                <button
                  className="icon-btn danger"
                  title="Remove"
                  onClick={e => { e.stopPropagation(); onRemove(u.id) }}
                >
                  ✕
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
