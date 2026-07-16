'use client'

import React, { useEffect, useState } from 'react'

export default function Widgets(){
  const [time, setTime] = useState(new Date())
  useEffect(()=>{
    const t = setInterval(()=> setTime(new Date()),1000)
    return ()=> clearInterval(t)
  },[])

  return (
    <div className="flex items-center gap-4">
      <div className="hidden md:flex flex-col items-end">
        <div className="text-sm font-medium">{time.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</div>
        <div className="text-xs text-slate-500">{time.toLocaleDateString()}</div>
      </div>
      <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
        <div className="text-sm">☀️</div>
        <div className="text-sm">29°C • Sunny</div>
      </div>
    </div>
  )
}
