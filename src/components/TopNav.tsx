import React from 'react'
import { Moon, Sun, Search, Bell, Plus } from 'lucide-react'

export default function TopNav(){
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative">
          <input className="pl-10 pr-4 py-2 rounded-md border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Search students, rooms..." />
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md hover:bg-slate-100"><Bell className="w-5 h-5 text-slate-600" /></button>
        <button className="p-2 rounded-md hover:bg-slate-100"><Plus className="w-5 h-5 text-slate-600" /></button>
        <button className="p-2 rounded-md hover:bg-slate-100"><Sun className="w-5 h-5 text-slate-600" /></button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-slate-200" />
          <div className="text-sm">Admin</div>
        </div>
      </div>
    </header>
  )
}
