'use client'

import React, { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { maintenanceRequests } from '../data/dummy'
import type { MaintenanceRequest } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'
import EditModal from '../components/EditModal'

export default function Maintenance() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>(maintenanceRequests)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [editing, setEditing] = useState<MaintenanceRequest | null>(null)
  const [draft, setDraft] = useState<MaintenanceRequest | null>(null)

  useEffect(() => {
    if (editing) {
      setDraft({ ...editing })
    }
  }, [editing])

  const filtered = useMemo(
    () =>
      requests.filter((item) => {
        if (filters.q && !(`${item.issue} ${item.room} ${item.requestedBy} ${item.assignedStaff}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.room && item.room !== filters.room) return false
        if (filters.status && item.status !== filters.status) return false
        return true
      }),
    [filters, requests]
  )

  const openCreateModal = () => {
    setEditing(null)
    setDraft({
      id: String(requests.length + 1),
      room: '',
      issue: '',
      priority: 'Low',
      requestedBy: '',
      assignedStaff: '',
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    })
  }

  const closeModal = () => {
    setEditing(null)
    setDraft(null)
  }

  const saveRequest = () => {
    if (!draft) return
    if (editing) {
      setRequests((current) => current.map((item) => (item.id === draft.id ? draft : item)))
    } else {
      setRequests((current) => [...current, draft])
    }
    closeModal()
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Maintenance" subtitle="Manage repair requests, work orders, and room maintenance status." actionLabel="Add Request" onAction={openCreateModal} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Open Requests</div>
          <div className="text-3xl font-semibold mt-3">{requests.filter((item) => item.status !== 'Completed').length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">In Progress</div>
          <div className="text-3xl font-semibold mt-3">{requests.filter((item) => item.status === 'In Progress').length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Completed</div>
          <div className="text-3xl font-semibold mt-3">{requests.filter((item) => item.status === 'Completed').length}</div>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Issue</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-left">Requested By</th>
              <th className="p-3 text-left">Assigned Staff</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Created</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.room}</td>
                <td className="p-3">{item.issue}</td>
                <td className="p-3">{item.priority}</td>
                <td className="p-3">{item.requestedBy}</td>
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

      <EditModal open={!!draft} title="Maintenance Request" onClose={closeModal} onSave={saveRequest}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            {[
              { label: 'Room', value: draft.room, key: 'room' },
              { label: 'Issue', value: draft.issue, key: 'issue' },
              { label: 'Priority', value: draft.priority, key: 'priority' },
              { label: 'Requested By', value: draft.requestedBy, key: 'requestedBy' },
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
