'use client'

import React from 'react'
import { motion } from 'framer-motion'
import QuickActions from '../components/QuickActions'
import Timeline from '../components/Timeline'
import { students, rooms } from '../data/dummy'
import Widgets from '../components/Widgets'

const summaryItems = (studentsCount:number, roomsData:any[])=>[
  { key:'totalStudents', label:'Total Students', value:studentsCount, icon:'👩‍🎓', bg:'from-primary/10 to-secondary/10' },
  { key:'occupiedRooms', label:'Occupied Rooms', value: roomsData.filter(r=> r.occupiedBeds>0).length, icon:'🏠', bg:'from-primary/8 to-secondary/8' },
  { key:'availableBeds', label:'Available Beds', value: roomsData.reduce((s:any,r:any)=> s + (r.capacity - r.occupiedBeds), 0), icon:'🛏️', bg:'from-success/8 to-primary/8' },
  { key:'pendingComplaints', label:'Pending Complaints', value: Math.floor(Math.random()*6), icon:'⚠️', bg:'from-warning/8 to-primary/8' },
  { key:'visitorsToday', label:'Visitors Today', value: Math.floor(Math.random()*10), icon:'👥', bg:'from-secondary/8 to-primary/8' },
  { key:'pendingRent', label:'Pending Rent', value: Math.floor(Math.random()*25), icon:'💳', bg:'from-danger/8 to-primary/8' }
]

const todaysTasks = [
  {id:1, title:'Mark Attendance', priority:'High', due:'10:00 AM', status:'Pending'},
  {id:2, title:'New Admission - R12', priority:'Medium', due:'11:30 AM', status:'Pending'},
  {id:3, title:'Pending Complaint: R5', priority:'High', due:'ASAP', status:'In Progress'},
  {id:4, title:'Room Cleaning R204', priority:'Low', due:'03:00 PM', status:'Scheduled'},
  {id:5, title:'Students Returning', priority:'Medium', due:'05:00 PM', status:'Pending'},
  {id:6, title:'Visitor Approval', priority:'Low', due:'02:00 PM', status:'Pending'}
]

export default function Dashboard(){
  const summaries = summaryItems(students.length, rooms)

  return (
    <div className="space-y-6">
      {/* Section 1: Welcome */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Good Morning, Admin 👋</h1>
          <p className="text-slate-500 mt-1">Welcome back to Girls Hostel Management System.</p>
        </div>
        <div className="flex items-center gap-4">
          <Widgets />
        </div>
      </div>

      {/* Section 2: Six summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {summaries.map(s=> (
          <motion.div key={s.key} whileHover={{ y:-4 }} className={`bg-white p-5 rounded-xl shadow-md border`}>
            <div className="flex items-center gap-4">
              <div className="text-3xl">{s.icon}</div>
              <div>
                <div className="text-slate-400 text-sm">{s.label}</div>
                <div className="text-2xl font-semibold mt-1">{s.value}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Section 3: Today's Tasks */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold text-lg">Today's Tasks</div>
          <div className="text-xs text-slate-400">{new Date().toLocaleDateString()}</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {todaysTasks.map(t=> (
            <div key={t.id} className="flex items-center justify-between p-3 border rounded-md">
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-xs text-slate-500">Due: {t.due}</div>
              </div>
              <div className="text-right">
                <div className={`px-2 py-1 rounded text-xs ${t.priority==='High'? 'bg-danger/10 text-danger' : t.priority==='Medium'? 'bg-warning/10 text-warning' : 'bg-slate-100 text-slate-600'}`}>{t.priority}</div>
                <div className="text-xs text-slate-400 mt-2">{t.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Quick Actions */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <div className="font-semibold mb-3">Quick Actions</div>
        <QuickActions large />
      </div>

      {/* Section 5: Recent Activity Timeline */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <div className="font-semibold mb-3">Recent Activity</div>
        <Timeline items={[{time:'09:10', text:'Student admitted'}, {time:'10:15', text:'Attendance marked'}, {time:'11:00', text:'Visitor entered'}, {time:'11:45', text:'Complaint resolved'}, {time:'12:20', text:'Room cleaned'}]} />
      </div>

      {/* Section 6: Hostel Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-sm text-slate-500">Room Occupancy</div>
          <div className="mt-2 font-semibold">{Math.round((rooms.reduce((s:any,r:any)=>s+r.occupiedBeds,0) / (rooms.reduce((s:any,r:any)=>s+r.capacity,0))) * 100)}% occupied</div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden mt-3">
            <div style={{width:`${Math.round((rooms.reduce((s:any,r:any)=>s+r.occupiedBeds,0) / (rooms.reduce((s:any,r:any)=>s+r.capacity,0))) * 100)}%`}} className="h-3 bg-gradient-to-r from-primary to-secondary" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-sm text-slate-500">Cleanliness Score</div>
          <div className="mt-2 font-semibold">{Math.floor(80 + Math.random()*20)}/100</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-sm text-slate-500">Maintenance Requests</div>
          <div className="mt-2 font-semibold">{Math.floor(Math.random()*8)}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="text-sm text-slate-500">Attendance Today</div>
          <div className="mt-2 font-semibold">{Math.round(students.length * 0.92)}</div>
        </div>
      </div>
    </div>
  )
}
