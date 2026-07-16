'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Student } from '../data/dummy'
import ConfirmDialog from './ConfirmDialog'

export default function StudentTable({ data }: { data: Student[] }) {
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [showDelete, setShowDelete] = useState(false)
  const selectedCount = Object.values(selected).filter(Boolean).length

  const toggle = (id: string) => setSelected((s) => ({ ...s, [id]: !s[id] }))
  const selectAll = (on: boolean) => {
    if (on) {
      const all = Object.fromEntries(data.map((d) => [d.id, true]))
      setSelected(all)
    } else setSelected({})
  }

  const bulkDelete = () => {
    setShowDelete(false)
    setSelected({})
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2"><input type="checkbox" onChange={(e) => selectAll(e.target.checked)} /> Select all</label>
          {selectedCount > 0 && <div className="text-sm text-slate-600">{selectedCount} selected</div>}
        </div>
        <div className="flex items-center gap-2">
          <button disabled={selectedCount === 0} onClick={() => setShowDelete(true)} className="px-3 py-2 border rounded-md">Delete</button>
          <button disabled={selectedCount === 0} className="px-3 py-2 bg-primary text-white rounded-md">Allocate Room</button>
        </div>
      </div>

      <div className="overflow-auto bg-white rounded-lg shadow-sm">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-2">&nbsp;</th>
              <th className="p-3 text-left">Photo</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Student ID</th>
              <th className="p-3 text-left">College</th>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Rent Status</th>
              <th className="p-3 text-left">Attendance</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((s) => (
              <tr key={s.id} className="border-b hover:bg-slate-50">
                <td className="p-2"><input type="checkbox" checked={!!selected[s.id]} onChange={() => toggle(s.id)} /></td>
                <td className="p-3"><div className="h-10 w-10 rounded-full bg-slate-200" /></td>
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.studentId}</td>
                <td className="p-3">{s.college}</td>
                <td className="p-3">{s.room}</td>
                <td className="p-3">{s.rentStatus}</td>
                <td className="p-3">{s.attendanceStatus}</td>
                <td className="p-3">
                  <Link href={`/students/${s.id}`} className="text-primary hover:underline">View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog open={showDelete} title="Delete students" description={`Delete ${selectedCount} selected students? This action cannot be undone (UI-only).`} onCancel={() => setShowDelete(false)} onConfirm={bulkDelete} />
    </div>
  )
}
