'use client'

import React, { useState } from 'react'
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts'
import PageHeader from '../components/PageHeader'
import EditModal from '../components/EditModal'
import { attendanceRecords, complaints, rooms, students } from '../data/dummy'

const attendanceStatusData = ['Present', 'Absent', 'Leave', 'Medical Leave', 'Late Entry'].map((status) => ({
  name: status,
  value: attendanceRecords.filter((item) => item.status === status).length
}))

const floorData = Object.values(
  rooms.reduce((acc, room) => {
    const floor = room.floor
    if (!acc[floor]) acc[floor] = { floor: `Floor ${floor}`, occupied: 0, capacity: 0 }
    acc[floor].occupied += room.occupiedBeds
    acc[floor].capacity += room.capacity
    return acc
  }, {} as Record<number, { floor: string; occupied: number; capacity: number }>)
).map((item) => ({
  ...item,
  available: item.capacity - item.occupied
}))

const complaintStatusData = ['Pending', 'Assigned', 'In Progress', 'Resolved'].map((status) => ({
  name: status,
  value: complaints.filter((item) => item.status === status).length
}))

export default function Reports() {
  const [showGenerateModal, setShowGenerateModal] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader title="Reports" subtitle="View enrollment, attendance, room utilization, and complaint reports." actionLabel="Generate Report" onAction={() => setShowGenerateModal(true)} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Students Enrolled</div>
          <div className="text-3xl font-semibold mt-3">{students.length}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Rooms Managed</div>
          <div className="text-3xl font-semibold mt-3">{rooms.length}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Active Complaints</div>
          <div className="text-3xl font-semibold mt-3">{complaints.filter((item) => item.status !== 'Resolved').length}</div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="font-semibold">Attendance Breakdown</div>
            <div className="text-xs text-slate-400">Last 30 days</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceStatusData} margin={{ left: -10, right: 10, top: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="font-semibold">Room Occupancy</div>
            <div className="text-xs text-slate-400">By floor</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={floorData} margin={{ left: -10, right: 10, top: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="floor" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="occupied" stroke="#0f766e" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <div className="font-semibold mb-4">Complaint Status</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {complaintStatusData.map((item) => (
            <div key={item.name} className="bg-slate-50 p-4 rounded-3xl">
              <div className="text-sm text-slate-500">{item.name}</div>
              <div className="text-2xl font-semibold mt-2">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <EditModal open={showGenerateModal} title="Generate Report" onClose={() => setShowGenerateModal(false)} onSave={() => setShowGenerateModal(false)}>
        <div className="space-y-4">
          <div className="text-sm text-slate-500">Choose the report period and type, then generate a downloadable summary.</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Report Type</div>
              <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10">
                <option>Attendance Summary</option>
                <option>Room Utilization</option>
                <option>Complaint Trend</option>
              </select>
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Date Range</div>
              <input type="text" defaultValue="Last 30 days" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10" />
            </label>
          </div>
        </div>
      </EditModal>
    </div>
  )
}
