import React from 'react'
import { motion } from 'framer-motion'

export default function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction
}: {
  title: string
  subtitle: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
      <div>
        <div className="text-sm uppercase tracking-[0.24em] text-slate-400">Hostel Management System</div>
        <h2 className="text-3xl font-semibold mt-2">{title}</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-2xl">{subtitle}</p>
      </div>
      {actionLabel && onAction && (
        <button onClick={onAction} className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 hover:bg-indigo-600 transition">
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}
