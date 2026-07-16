'use client'

import React, { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { visitors } from '../data/dummy'
import type { Visitor } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'
import EditModal from '../components/EditModal'

export default function Visitors() {
  const [items, setItems] = useState<Visitor[]>(visitors)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [editing, setEditing] = useState<Visitor | null>(null)
  const [draft, setDraft] = useState<Visitor | null>(null)

  useEffect(() => {
    if (editing) {
      setDraft({ ...editing })
    }
  }, [editing])

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (filters.q && !(`${item.name} ${item.studentName} ${item.relation} ${item.purpose}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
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
      name: '',
      studentName: '',
      relation: '',
      phone: '',
      purpose: '',
      checkIn: new Date().toISOString().split('T')[0],
      checkOut: '',
      status: 'Checked In'
    })
  }

  const closeModal = () => {
    setEditing(null)
    setDraft(null)
  }

  const saveVisitor = () => {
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
      <PageHeader title="Visitors" subtitle="Manage visitor check-ins, approvals, and visitor history." actionLabel="Register Visitor" onAction={openCreateModal} />
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Visitor</th>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Relation</th>
              <th className="p-3 text-left">Purpose</th>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Check-in</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3">{item.studentName}</td>
                <td className="p-3">{item.relation}</td>
                <td className="p-3">{item.purpose}</td>
                <td className="p-3">{item.room}</td>
                <td className="p-3">{item.checkIn}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">
                  <button onClick={() => setEditing(item)} className="text-primary hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={!!draft} title="Visitor" onClose={closeModal} onSave={saveVisitor}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            {[
              { label: 'Visitor Name', value: draft.name, key: 'name' },
              { label: 'Student Name', value: draft.studentName, key: 'studentName' },
              { label: 'Relation', value: draft.relation, key: 'relation' },
              { label: 'Purpose', value: draft.purpose, key: 'purpose' },
              { label: 'Room', value: draft.room, key: 'room' },
              { label: 'Check-in', value: draft.checkIn, key: 'checkIn' },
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
