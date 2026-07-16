'use client'

import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'
import EditModal from '../components/EditModal'

export default function Settings() {
  const [showSaveModal, setShowSaveModal] = useState(false)

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure hostel rules, notifications, and admin preferences." actionLabel="Save Settings" onAction={() => setShowSaveModal(true)} />
      <div className="grid gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500 mb-4">Hostel Information</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-500">Hostel Name</label>
              <input className="w-full px-3 py-2 border rounded-md" defaultValue="Sunrise Girls Hostel" />
            </div>
            <div>
              <label className="text-xs text-slate-500">Contact Number</label>
              <input className="w-full px-3 py-2 border rounded-md" defaultValue="+91-9876543210" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500 mb-4">Attendance Settings</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-500">Attendance Cutoff</label>
              <input className="w-full px-3 py-2 border rounded-md" defaultValue="10:00 AM" />
            </div>
            <div>
              <label className="text-xs text-slate-500">Late Grace Period</label>
              <input className="w-full px-3 py-2 border rounded-md" defaultValue="15 minutes" />
            </div>
          </div>
        </div>
      </div>

      <EditModal open={showSaveModal} title="Save Settings" onClose={() => setShowSaveModal(false)} onSave={() => setShowSaveModal(false)}>
        <div className="space-y-3">
          <div className="text-sm text-slate-500">Review your settings and confirm save to apply them across the hostel admin portal.</div>
          <div className="bg-slate-50 rounded-3xl p-4">
            <div className="text-sm font-semibold">Current Configuration</div>
            <div className="mt-3 text-sm text-slate-600">Hostel Name: Sunrise Girls Hostel</div>
            <div className="mt-1 text-sm text-slate-600">Contact Number: +91-9876543210</div>
            <div className="mt-1 text-sm text-slate-600">Attendance Cutoff: 10:00 AM</div>
            <div className="mt-1 text-sm text-slate-600">Late Grace Period: 15 minutes</div>
          </div>
        </div>
      </EditModal>
    </div>
  )
}
