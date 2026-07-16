'use client'

import React, { useMemo, useState } from 'react'
import { students as allStudents } from '../data/dummy'
import EditModal from '../components/EditModal'
import StudentTable from '../components/StudentTable'
import StudentFilters from '../components/StudentFilters'
import type { Student } from '../data/dummy'

export default function Students(){
  const [filters, setFilters] = useState({q:'', college:'', room:'', status:''})
  const [page, setPage] = useState(1)
  const [draft, setDraft] = useState<Student | null>(null)
  const per = 12

  const filtered = useMemo(()=> allStudents.filter(s=> {
    if(filters.q && !(`${s.name} ${s.studentId}`.toLowerCase().includes(filters.q.toLowerCase()))) return false
    if(filters.college && s.college!==filters.college) return false
    if(filters.room && s.room!==filters.room) return false
    if(filters.status && s.status!==filters.status) return false
    return true
  }),[filters])

  const pageData = filtered.slice((page-1)*per, page*per)
  const counts = {
    total: allStudents.length,
    active: allStudents.filter((student) => student.status === 'Active').length,
    left: allStudents.filter((student) => student.status === 'Left').length,
    leave: allStudents.filter((student) => student.status === 'On Leave').length
  }

  const openCreateModal = () => {
    setDraft({
      id: String(allStudents.length + 1),
      studentId: `S${1100 + allStudents.length}`,
      name: '',
      dob: '',
      bloodGroup: '',
      gender: '',
      college: '',
      course: '',
      year: 1,
      email: '',
      mobile: '',
      parentName: '',
      guardianName: '',
      emergencyContact: '',
      room: '',
      bed: '',
      admissionDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      rentStatus: 'Paid',
      attendanceStatus: 'Present',
      medicalNotes: ''
    })
  }

  const closeModal = () => setDraft(null)

  const saveStudent = () => {
    closeModal()
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Student Management</h2>
          <p className="text-sm text-slate-500 mt-1">Search, filter and review student accommodation details.</p>
        </div>
        <button onClick={openCreateModal} className="bg-primary text-white px-4 py-2 rounded-full">Add Student</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Total Students</div>
          <div className="mt-3 text-3xl font-semibold">{counts.total}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Active Residents</div>
          <div className="mt-3 text-3xl font-semibold">{counts.active}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">Checked Out</div>
          <div className="mt-3 text-3xl font-semibold">{counts.left}</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="text-sm text-slate-500">On Leave</div>
          <div className="mt-3 text-3xl font-semibold">{counts.leave}</div>
        </div>
      </div>

      <div className="bg-bg p-4 rounded-lg">
        <StudentFilters onFilter={(f)=>{ setFilters(f); setPage(1) }} />
      </div>

      <StudentTable data={pageData} />

      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-500">Showing {(page-1)*per+1}-{Math.min(page*per, filtered.length)} of {filtered.length}</div>
        <div className="flex items-center gap-2">
          <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 border rounded-md">Prev</button>
          <button disabled={page*per>=filtered.length} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 border rounded-md">Next</button>
        </div>
      </div>

      <EditModal open={!!draft} title="Add Student" onClose={closeModal} onSave={saveStudent}>
        {draft && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Full Name</div>
              <input value={draft.name} onChange={(e) => setDraft(prev => prev ? { ...prev, name: e.target.value } : prev)} className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10" />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Student ID</div>
              <input value={draft.studentId} readOnly className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm" />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">College</div>
              <input value={draft.college} onChange={(e) => setDraft(prev => prev ? { ...prev, college: e.target.value } : prev)} className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10" />
            </label>
            <label className="block text-sm text-slate-700">
              <div className="mb-2 font-medium">Course</div>
              <input value={draft.course} onChange={(e) => setDraft(prev => prev ? { ...prev, course: e.target.value } : prev)} className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10" />
            </label>
          </div>
        )}
      </EditModal>
    </div>
  )
}
