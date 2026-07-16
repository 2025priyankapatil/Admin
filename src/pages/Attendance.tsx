'use client'

import React, { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import AttendanceCalendar from '../components/AttendanceCalendar'
import EditModal from '../components/EditModal'
import { attendanceRecords } from '../data/dummy'
import type { AttendanceRecord } from '../data/dummy'
import StudentFilters from '../components/StudentFilters'

export default function Attendance() {
  const [filters, setFilters] = useState({ q: '', college: '', room: '', status: '' })
  const [draft, setDraft] = useState<AttendanceRecord | null>(null)

  const attendance = attendanceRecords.map((record) => ({
    ...record,
    status: record.status
  }))

  const filtered = useMemo(
    () =>
      attendance.filter((item) => {
        if (filters.q && !(`${item.studentName} ${item.studentId}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
        if (filters.room && item.room !== filters.room) return false
        if (filters.status && item.status !== filters.status) return false
        return true
      }),
    [attendance, filters]
  )

  const summary = {
    total: attendance.length,
    present: attendance.filter((item) => item.status === 'Present').length,
    absent: attendance.filter((item) => item.status === 'Absent').length,
    leaves: attendance.filter((item) => item.status.includes('Leave')).length,
    late: attendance.filter((item) => item.status === 'Late Entry').length
  }

  const openMarkModal = () => {
    setDraft({
      id: String(attendance.length + 1),
      studentId: 'S1100',
      studentName: 'New Student',
      room: 'R1',
      date: new Date().toISOString().split('T')[0],
      time: '09:00 AM',
      status: 'Present',
      remark: ''
    })
  }

  const closeModal = () => setDraft(null)

  const saveAttendance = () => {
    closeModal()
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Attendance" subtitle="Track student attendance, leave records, and monthly performance." actionLabel="Mark Attendance" onAction={openMarkModal} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <div className="bg-white rounded-3xl p-5 shadow-sm xl:col-span-2">
          <div className="text-sm text-slate-500 uppercase tracking-[0.2em]">Monthly Attendance</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-3xl bg-slate-50 p-4">
              <div className="text-xs text-slate-400">Total Records</div>
              <div className="text-3xl font-semibold mt-2">{summary.total}</div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <div className="text-xs text-slate-400">Present</div>
              <div className="text-3xl font-semibold mt-2">{summary.present}</div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <div className="text-xs text-slate-400">Absent</div>
              <div className="text-3xl font-semibold mt-2">{summary.absent}</div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <div className="text-xs text-slate-400">Leave</div>
              <div className="text-3xl font-semibold mt-2">{summary.leaves}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 shadow-sm xl:col-span-3">
          <AttendanceCalendar />
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <StudentFilters onFilter={setFilters} />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Time</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Remark</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 60).map((item) => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">{item.studentName}</td>
                <td className="p-3">{item.room}</td>
                <td className="p-3">{item.date}</td>
                <td className="p-3">{item.time}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">{item.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditModal open={!!draft} title="Mark Attendance" onClose={closeModal} onSave={saveAttendance}>
        {draft && (
          <div className="grid grid-cols-1 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Student Name</div>
              <input
                value={draft.studentName}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, studentName: e.target.value } : prev))}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Room</div>
              <input
                value={draft.room}
                onChange={(e) => setDraft((prev) => (prev ? { ...prev, room: e.target.value } : prev))}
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
          </div>
        )}
      </EditModal>
    </div>
  )
}
