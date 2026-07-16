'use client'

import React, { useState } from 'react'
import Sidebar from './Sidebar'
import TopNav from './TopNav'

export default function Layout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar collapsed={collapsed} onCollapse={(v) => setCollapsed(v)} />
      <div className="flex-1 flex flex-col bg-bg">
        <TopNav />
        <main className="p-6 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
