'use client'

import React, { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import EditModal from '../components/EditModal'
import { admissions } from '../data/dummy'
import type { Admission } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'

export default function Admissions() {
  const [items, setItems] = useState<Admission[]>(admissions)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [draft, setDraft] = useState<Admission | null>(null)
  const [creating, setCreating] = useState(false)

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (filters.q && !(`${item.studentName} ${item.course} ${item.requestedRoom} ${item.requestedBed}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.status && item.status !== filters.status) return false
        return true
      }),
    [filters, items]
  )

  const summary = {
    pending: items.filter((item) => item.status === 'Pending').length,
    approved: items.filter((item) => item.status === 'Approved').length,
    rejected: items.filter((item) => item.status === 'Rejected').length,
    cancelled: items.filter((item) => item.status === 'Cancelled').length
  }

  const openCreateModal = () => {
    setDraft({
      id: String(items.length + 1),
      studentName: '',
      college: '',
      course: '',
      status: 'Pending',
      requestedRoom: '',
      requestedBed: '',
      createdAt: new Date().toISOString().split('T')[0]
    })
    setCreating(true)
  }

  const closeModal = () => {
    setDraft(null)
    setCreating(false)
  }

  const saveAdmission = () => {
    if (draft) {
      setItems((current) => [...current, draft])
      closeModal()
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Admissions" subtitle="Manage new and pending admissions with fast approval workflows." actionLabel="Create Admission" onAction={openCreateModal} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Pending Requests</div>
          <div className="text-3xl font-semibold mt-3">{summary.pending}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Approved</div>
          <div className="text-3xl font-semibold mt-3">{summary.approved}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Rejected</div>
          <div className="text-3xl font-semibold mt-3">{summary.rejected}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Cancelled</div>
          <div className="text-3xl font-semibold mt-3">{summary.cancelled}</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Applicant</th>
              <th className="p-3 text-left">Course</th>
              <th className="p-3 text-left">Requested Room</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.studentName}</td>
                <td className="p-3">{item.course}</td>
                <td className="p-3">{item.requestedRoom} / {item.requestedBed}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">{item.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={creating} title="Admission Request" onClose={closeModal} onSave={saveAdmission}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Applicant Name</div>
              <input
                value={draft.studentName}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, studentName: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">College</div>
              <input
                value={draft.college}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, college: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Course</div>
              <input
                value={draft.course}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, course: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block text-sm text-slate-700">
                <div className="mb-2 font-medium">Requested Room</div>
                <input
                  value={draft.requestedRoom}
                  onChange={(e) => setDraft((prev) => (prev ? { ...prev, requestedRoom: e.target.value } : prev))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                />
              </label>
              <label className="block text-sm text-slate-700">
                <div className="mb-2 font-medium">Requested Bed</div>
                <input
                  value={draft.requestedBed}
                  onChange={(e) => setDraft((prev) => (prev ? { ...prev, requestedBed: e.target.value } : prev))}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                />
              </label>
            </div>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Status</div>
              <input
                value={draft.status}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, status: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
          </div>
        )}
      </EditModal>
    </div>
  )
}
