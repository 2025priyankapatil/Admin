import React from 'react'

export default function AttendanceCalendar(){
  const days = Array.from({length:30}).map((_,i)=>i+1)
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="font-medium">Attendance - July 2024</div>
        <div className="text-xs text-slate-500">Summary: 92% Present</div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=> <div key={d} className="text-xs text-slate-400 text-center">{d}</div>)}
        {days.map(d=> (
          <div key={d} className="h-12 flex items-center justify-center rounded-md hover:bg-slate-50">{d}</div>
        ))}
      </div>
    </div>
  )
}
