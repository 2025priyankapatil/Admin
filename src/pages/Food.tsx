'use client'

import React, { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import EditModal from '../components/EditModal'
import { meals } from '../data/dummy'
import type { Meal } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'

export default function Food() {
  const [items, setItems] = useState<Meal[]>(meals)
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [draft, setDraft] = useState<Meal | null>(null)

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (filters.q && !(`${item.day} ${item.mealType} ${item.menu}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.status && item.status !== filters.status) return false
        return true
      }),
    [filters, items]
  )

  const openCreateModal = () => {
    setDraft({
      id: String(items.length + 1),
      day: 'Monday',
      mealType: 'Breakfast',
      menu: '',
      status: 'Published'
    })
  }

  const closeModal = () => {
    setDraft(null)
  }

  const saveMeal = () => {
    if (!draft) return
    setItems((current) => [...current, draft])
    closeModal()
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Food Menu" subtitle="Edit weekly meal plans and kitchen updates for hostel operations." actionLabel="Add Meal" onAction={openCreateModal} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Meals Published</div>
          <div className="text-3xl font-semibold mt-3">{items.length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Breakfast</div>
          <div className="text-3xl font-semibold mt-3">{items.filter((item) => item.mealType === 'Breakfast').length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Lunch</div>
          <div className="text-3xl font-semibold mt-3">{items.filter((item) => item.mealType === 'Lunch').length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Dinner / Snacks</div>
          <div className="text-3xl font-semibold mt-3">{items.filter((item) => item.mealType !== 'Lunch').length}</div>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>
      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Day</th>
              <th className="p-3 text-left">Meal Type</th>
              <th className="p-3 text-left">Menu</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.day}</td>
                <td className="p-3">{item.mealType}</td>
                <td className="p-3">{item.menu}</td>
                <td className="p-3">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={!!draft} title="Food Item" onClose={closeModal} onSave={saveMeal}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Day</div>
              <input
                value={draft.day}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, day: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Meal Type</div>
              <input
                value={draft.mealType}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, mealType: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Menu</div>
              <input
                value={draft.menu}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, menu: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
          </div>
        )}
      </EditModal>
    </div>
  )
}
