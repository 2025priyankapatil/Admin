import React from 'react'

export default function ConfirmDialog({open, title, description, onCancel, onConfirm}:{
  open:boolean
  title:string
  description?:string
  onCancel:()=>void
  onConfirm:()=>void
}){
  if(!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="text-lg font-semibold">{title}</div>
        {description && <div className="text-sm text-slate-500 mt-2">{description}</div>}
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onCancel} className="px-3 py-2 border rounded-md">Cancel</button>
          <button onClick={onConfirm} className="px-3 py-2 bg-danger text-white rounded-md">Confirm</button>
        </div>
      </div>
    </div>
  )
}
