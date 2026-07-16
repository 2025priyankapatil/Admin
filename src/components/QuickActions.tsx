import React from 'react'
import { UserPlus, Layers, Repeat, CheckSquare, Clipboard, Truck, CreditCard } from 'lucide-react'

const actions = [
  { icon: UserPlus, label: 'Add Student', color:'bg-primary/10 text-primary' },
  { icon: Layers, label: 'Allocate Room', color:'bg-secondary/10 text-secondary' },
  { icon: Repeat, label: 'Room Transfer', color:'bg-slate-100 text-slate-700' },
  { icon: CheckSquare, label: 'Mark Attendance', color:'bg-success/10 text-success' },
  { icon: Clipboard, label: 'Create Notice', color:'bg-warning/10 text-warning' },
  { icon: CreditCard, label: 'Collect Rent', color:'bg-danger/10 text-danger' }
]

export default function QuickActions({large}:{large?:boolean}){
  return (
    <div className={`grid grid-cols-2 md:grid-cols-6 gap-3 ${large? 'items-stretch': ''}`}>
      {actions.map(a=>{
        const Icon = a.icon
        return (
          <button key={a.label} className={`flex flex-col items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition transform hover:-translate-y-1`}>
            <div className={`${a.color} p-3 rounded-lg flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
            <div className={`text-sm font-semibold ${large? 'text-base': ''}`}>{a.label}</div>
          </button>
        )
      })}
    </div>
  )
}
