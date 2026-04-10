import React from 'react'
import styles from './Toast.module.css'

export default function Toast({ visible, msg }) {
  return (
    <div className={`${styles.toast} ${visible ? styles.show : ''}`} role="status" aria-live="polite">
      <span className={styles.icon}>✓</span>
      <span>{msg}</span>
    </div>
  )
}
