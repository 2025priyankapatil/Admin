'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { students, attendanceRecords, payments, complaints as complaintsData } from '../data/dummy'
import type { Student } from '../data/dummy'
import EditModal from '../components/EditModal'

export default function StudentProfile() {
  const params = useParams()
  const id = params?.id as string | undefined
  const found = students.find((student) => student.id === id)
  const [student, setStudent] = useState<Student | null>(found ?? null)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<Student | null>(found ?? null)

  useEffect(() => {
    if (found) {
      setStudent(found)
      setDraft(found)
    }
  }, [found])

  if (!student) {
    return (
      <div className="bg-white rounded-3xl p-6 shadow-sm">
        <div className="text-lg font-semibold">Student not found</div>
        <div className="text-sm text-slate-500 mt-2">Please select a valid student from the Students page.</div>
        <Link to="/students" className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-white">Back to Students</Link>
      </div>
    )
  }

  const studentComplaints = complaintsData.filter((item) => item.studentName === student.name)
  const studentPayments = payments.filter((item) => item.studentId === student.studentId)
  const studentAttendance = attendanceRecords.filter((item) => item.studentId === student.studentId)

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="h-24 w-24 rounded-full bg-slate-200" />
            <div>
              <div className="text-3xl font-semibold">{student.name}</div>
              <div className="text-sm text-slate-500">{student.studentId} • Room {student.room} • Bed {student.bed}</div>
            </div>
          </div>
          <button onClick={() => setEditing(true)} className="ml-auto rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/10 hover:bg-indigo-600">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500 uppercase tracking-[0.2em]">Personal Info</div>
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <div><span className="font-semibold">DOB:</span> {student.dob}</div>
            <div><span className="font-semibold">Gender:</span> {student.gender}</div>
            <div><span className="font-semibold">Blood Group:</span> {student.bloodGroup}</div>
            <div><span className="font-semibold">Mobile:</span> {student.mobile}</div>
            <div><span className="font-semibold">Email:</span> {student.email}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500 uppercase tracking-[0.2em]">Admission</div>
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <div><span className="font-semibold">College:</span> {student.college}</div>
            <div><span className="font-semibold">Course:</span> {student.course}</div>
            <div><span className="font-semibold">Year:</span> {student.year}</div>
            <div><span className="font-semibold">Admission Date:</span> {student.admissionDate}</div>
            <div><span className="font-semibold">Rent Status:</span> {student.rentStatus}</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500 uppercase tracking-[0.2em]">Emergency</div>
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <div><span className="font-semibold">Parent:</span> {student.parentName}</div>
            <div><span className="font-semibold">Guardian:</span> {student.guardianName}</div>
            <div><span className="font-semibold">Emergency:</span> {student.emergencyContact}</div>
            <div><span className="font-semibold">Attendance Status:</span> {student.attendanceStatus}</div>
            <div><span className="font-semibold">Medical Notes:</span> {student.medicalNotes}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Attendance Records</div>
          <div className="mt-3 text-3xl font-semibold">{studentAttendance.length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Payments Posted</div>
          <div className="mt-3 text-3xl font-semibold">{studentPayments.length}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Open Complaints</div>
          <div className="mt-3 text-3xl font-semibold">{studentComplaints.filter((item) => item.status !== 'Resolved').length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="font-semibold mb-3">Latest Attendance</div>
          <div className="text-sm text-slate-500">Most recent student attendance items for the last month.</div>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            {studentAttendance.slice(0, 5).map((row) => (
              <div key={row.id} className="rounded-2xl bg-slate-50 p-4">
                <div className="font-medium">{row.date} • {row.status}</div>
                <div className="text-slate-500">{row.remark}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="font-semibold mb-3">Payments</div>
          <div className="text-sm text-slate-500">Recent hostel fee payments and rent status.</div>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            {studentPayments.slice(0, 4).map((payment) => (
              <div key={payment.id} className="rounded-2xl bg-slate-50 p-4">
                <div className="font-medium">{payment.month} • ₹{payment.amount}</div>
                <div className="text-slate-500">Status: {payment.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <EditModal
        open={editing}
        title="Student Profile"
        onClose={() => setEditing(false)}
        onSave={() => {
          if (draft) {
            setStudent(draft)
            setEditing(false)
          }
        }}
      >
        {draft && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', value: draft.name, key: 'name' },
              { label: 'Email', value: draft.email, key: 'email' },
              { label: 'Mobile', value: draft.mobile, key: 'mobile' },
              { label: 'College', value: draft.college, key: 'college' },
              { label: 'Course', value: draft.course, key: 'course' },
              { label: 'Year', value: draft.year, key: 'year' },
              { label: 'Room', value: draft.room, key: 'room' },
              { label: 'Bed', value: draft.bed, key: 'bed' },
              { label: 'Status', value: draft.status, key: 'status' },
              { label: 'Rent Status', value: draft.rentStatus, key: 'rentStatus' },
              { label: 'Attendance Status', value: draft.attendanceStatus, key: 'attendanceStatus' },
              { label: 'Emergency Contact', value: draft.emergencyContact, key: 'emergencyContact' }
            ].map((field) => (
              <label key={field.key} className="block text-sm text-slate-700">
                <div className="mb-2 font-medium">{field.label}</div>
                <input
                  value={field.value as string}
                  onChange={(e) => setDraft((prev) => prev ? { ...prev, [field.key]: field.key === 'year' ? Number(e.target.value) : e.target.value } : prev)}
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
