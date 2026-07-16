'use client'

import React, { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { announcements } from '../data/dummy'
import type { Announcement } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'
import EditModal from '../components/EditModal'

export default function Announcements() {
  const [items, setItems] = useState<Announcement[]>(announcements)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [editing, setEditing] = useState<Announcement | null>(null)
  const [draft, setDraft] = useState<Announcement | null>(null)

  useEffect(() => {
    if (editing) {
      setDraft({ ...editing })
    }
  }, [editing])

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (filters.q && !(`${item.title} ${item.category}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.status && item.status !== filters.status) return false
        return true
      }),
    [filters, items]
  )

  const openCreateModal = () => {
    setEditing(null)
    setDraft({
      id: String(items.length + 1),
      title: '',
      category: '',
      status: 'Active',
      publishedAt: new Date().toISOString().split('T')[0]
    })
  }

  const closeModal = () => {
    setEditing(null)
    setDraft(null)
  }

  const saveAnnouncement = () => {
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
      <PageHeader title="Announcements" subtitle="Create and manage notices for hostel students and staff." actionLabel="Create Notice" onAction={openCreateModal} />
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Published</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.title}</td>
                <td className="p-3">{item.category}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">{item.publishedAt}</td>
                <td className="p-3">
                  <button onClick={() => setEditing(item)} className="text-primary hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={!!draft} title="Announcement" onClose={closeModal} onSave={saveAnnouncement}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Title</div>
              <input
                value={draft.title}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, title: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Category</div>
              <input
                value={draft.category}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, category: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Status</div>
              <input
                value={draft.status}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, status: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Published Date</div>
              <input
                value={draft.publishedAt}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, publishedAt: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
          </div>
        )}
      </EditModal>
    </div>
  )
}
