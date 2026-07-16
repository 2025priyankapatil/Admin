'use client'

import React, { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { complaints } from '../data/dummy'
import type { Complaint } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'
import EditModal from '../components/EditModal'

export default function Complaints() {
  const [items, setItems] = useState<Complaint[]>(complaints)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [editing, setEditing] = useState<Complaint | null>(null)
  const [draft, setDraft] = useState<Complaint | null>(null)

  useEffect(() => {
    if (editing) {
      setDraft({ ...editing })
    }
  }, [editing])

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (filters.q && !(`${item.studentName} ${item.room} ${item.type} ${item.assignedStaff}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.room && item.room !== filters.room) return false
        if (filters.status && item.status !== filters.status) return false
        return true
      }),
    [filters, items]
  )

  const openCreateModal = () => {
    setEditing(null)
    setDraft({
      id: String(items.length + 1),
      studentName: '',
      room: '',
      type: '',
      priority: 'Low',
      assignedStaff: '',
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0]
    })
  }

  const closeModal = () => {
    setEditing(null)
    setDraft(null)
  }

  const saveComplaint = () => {
    if (!draft) return
    if (editing) {
      setItems((current) => current.map((item) => (item.id === draft.id ? draft : item)))
    } else {
      setItems((current) => [...current, draft])
    }
    closeModal()
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Complaints" subtitle="Track complaints and keep feedback moving to resolution." actionLabel="Add Complaint" onAction={openCreateModal} />
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Issue</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-left">Assigned</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Created</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.studentName}</td>
                <td className="p-3">{item.room}</td>
                <td className="p-3">{item.type}</td>
                <td className="p-3">{item.priority}</td>
                <td className="p-3">{item.assignedStaff}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">{item.createdAt}</td>
                <td className="p-3">
                  <button onClick={() => setEditing(item)} className="text-primary hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={!!draft} title="Complaint" onClose={closeModal} onSave={saveComplaint}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            {[
              { label: 'Student Name', value: draft.studentName, key: 'studentName' },
              { label: 'Room', value: draft.room, key: 'room' },
              { label: 'Issue', value: draft.type, key: 'type' },
              { label: 'Priority', value: draft.priority, key: 'priority' },
              { label: 'Assigned Staff', value: draft.assignedStaff, key: 'assignedStaff' },
              { label: 'Status', value: draft.status, key: 'status' }
            ].map((field) => (
              <label key={field.key} className="block text-sm text-slate-700">
                <div className="mb-2 font-medium">{field.label}</div>
                <input
                  value={field.value}
                  onChange={(e) => setDraft((prev) => (prev ? { ...prev, [field.key]: e.target.value } : prev))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                />
              </label>
            ))}
          </div>
        )}
      </EditModal>
    </div>
  )
}
