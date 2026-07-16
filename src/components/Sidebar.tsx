'use client'

import React from 'react'
import { Home, Users, Calendar, CreditCard, Settings, Bell, Clipboard, Box, LayoutList, UserPlus, MapPin, Flag, BarChart2 } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/students', icon: Users, label: 'Students' },
  { to: '/admissions', icon: UserPlus, label: 'Admissions' },
  { to: '/attendance', icon: Calendar, label: 'Attendance' },
  { to: '/rooms', icon: MapPin, label: 'Rooms' },
  { to: '/visitors', icon: Flag, label: 'Visitors' },
  { to: '/complaints', icon: Clipboard, label: 'Complaints' },
  { to: '/maintenance', icon: Box, label: 'Maintenance' },
  { to: '/food', icon: LayoutList, label: 'Food Menu' },
  { to: '/payments', icon: CreditCard, label: 'Payments' },
  { to: '/announcements', icon: Bell, label: 'Announcements' },
  { to: '/staff', icon: Users, label: 'Staff' },
  { to: '/reports', icon: BarChart2, label: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Settings' }
]

export default function Sidebar({ collapsed, onCollapse }: { collapsed: boolean; onCollapse: (v: boolean) => void }) {
  const pathname = usePathname()
  return (
    <aside className={`bg-white shadow-md ${collapsed ? 'w-20' : 'w-64'} transition-all duration-300`}>
      <div className="h-full flex flex-col">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">GH</div>
            {!collapsed && <div className="text-lg font-semibold">Girls Hostel</div>}
          </div>
          <button className="text-slate-500" onClick={() => onCollapse(!collapsed)}>
            {collapsed ? '>' : '<'}
          </button>
        </div>
        <nav className="flex-1 px-2">
          {items.map((it) => {
            const Icon = it.icon
            const active = pathname?.startsWith(it.to)
            return (
              <Link key={it.to} href={it.to} className={`flex items-center gap-3 p-2 rounded-md my-1 ${active ? 'bg-gradient-to-r from-primary/10 to-secondary/10 shadow-sm' : 'hover:bg-slate-50'}`}>
                <Icon className={`w-5 h-5 ${active ? 'text-primary' : 'text-slate-500'}`} />
                {!collapsed && <span className="text-sm">{it.label}</span>}
              </Link>
            )
          })}
        </nav>
        <div className="p-4">
          {!collapsed && <div className="text-xs text-slate-400">v0.1.0</div>}
        </div>
      </div>
    </aside>
  )
}
