'use client'

import React, { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import EditModal from '../components/EditModal'
import { staffMembers } from '../data/dummy'
import type { StaffMember } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'

export default function Staff() {
  const [items, setItems] = useState<StaffMember[]>(staffMembers)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [draft, setDraft] = useState<StaffMember | null>(null)

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (filters.q && !(`${item.name} ${item.role} ${item.assignedRooms}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.status && item.attendance !== filters.status) return false
        return true
      }),
    [filters, items]
  )

  const openCreateModal = () => {
    setDraft({
      id: String(items.length + 1),
      name: '',
      role: '',
      phone: '',
      shift: 'Morning',
      assignedRooms: '',
      attendance: 'Present'
    })
  }

  const closeModal = () => setDraft(null)

  const saveStaff = () => {
    if (!draft) return
    setItems((current) => [...current, draft])
    closeModal()
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Staff" subtitle="Manage hostel staff, shifts, and duties in one place." actionLabel="Add Staff" onAction={openCreateModal} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Total Staff</div>
          <div className="text-3xl font-semibold mt-3">{items.length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Present</div>
          <div className="text-3xl font-semibold mt-3">{items.filter((item) => item.attendance === 'Present').length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Absent</div>
          <div className="text-3xl font-semibold mt-3">{items.filter((item) => item.attendance === 'Absent').length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Shift Span</div>
          <div className="text-3xl font-semibold mt-3">{new Set(items.map((item) => item.shift)).size}</div>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Shift</th>
              <th className="p-3 text-left">Rooms</th>
              <th className="p-3 text-left">Attendance</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3">{item.role}</td>
                <td className="p-3">{item.shift}</td>
                <td className="p-3">{item.assignedRooms}</td>
                <td className="p-3">{item.attendance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={!!draft} title="Staff Member" onClose={closeModal} onSave={saveStaff}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Name</div>
              <input
                value={draft.name}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, name: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Role</div>
              <input
                value={draft.role}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, role: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Assigned Rooms</div>
              <input
                value={draft.assignedRooms}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, assignedRooms: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
          </div>
        )}
      </EditModal>
    </div>
  )
}
