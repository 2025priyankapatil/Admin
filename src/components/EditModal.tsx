import React from 'react'

export default function EditModal({
  open,
  title,
  onClose,
  onSave,
  children
}: {
  open: boolean
  title: string
  onClose: () => void
  onSave: () => void
  children: React.ReactNode
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-6">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-xl font-semibold">Edit {title}</div>
            <div className="text-sm text-slate-500">Update the information and save changes.</div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-900 text-sm">Close</button>
        </div>
        <div className="space-y-4">{children}</div>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-full border border-slate-200 text-slate-600">Cancel</button>
          <button onClick={onSave} className="px-4 py-2 rounded-full bg-primary text-white">Save changes</button>
        </div>
      </div>
    </div>
  )
}
