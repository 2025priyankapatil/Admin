'use client'

import React, { useEffect } from 'react'

export default function Toast({ open, message, onClose }: { open: boolean; message: string; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(onClose, 2400)
    return () => window.clearTimeout(timer)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-xs rounded-2xl bg-slate-950 p-4 text-white shadow-2xl shadow-slate-900/20">
      <div className="text-sm font-semibold">{message}</div>
    </div>
  )
}
