import React from 'react'
import styles from './StatsGrid.module.css'

const CARDS = [
  { key: 'total',     label: 'Total Users',    trend: '↑ 12% this month', trendUp: true,  accent: 'var(--accent)'  },
  { key: 'active',    label: 'Active Now',      trend: '↑ 6 from yesterday', trendUp: true, accent: 'var(--accent2)' },
  { key: 'pending',   label: 'Pending Invite',  trend: '↓ resend?',       trendUp: false, accent: 'var(--accent4)' },
  { key: 'suspended', label: 'Suspended',       trend: '↑ 1 this week',   trendUp: false, accent: 'var(--accent3)' },
]

export default function StatsGrid({ stats }) {
  return (
    <div className={styles.grid}>
      {CARDS.map(c => (
        <div className={styles.card} key={c.key} style={{ '--card-accent': c.accent }}>
          <div className={styles.label}>{c.label}</div>
          <div className={styles.value} style={{ color: c.accent }}>{stats[c.key]}</div>
          <div className={`${styles.trend} ${c.trendUp ? styles.up : styles.down}`}>
            {c.trend}
          </div>
          <div className={styles.accent} />
        </div>
      ))}
    </div>
  )
}
