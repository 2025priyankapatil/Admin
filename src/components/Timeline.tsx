import React from 'react'

export default function Timeline({items}:{items:{time:string;text:string}[]}){
  return (
    <div className="space-y-4">
      {items.map((it,idx)=> (
        <div key={idx} className="flex items-start gap-3">
          <div className="w-10 text-xs text-slate-500">{it.time}</div>
          <div className="flex-1 bg-white p-3 rounded-lg shadow-sm">{it.text}</div>
        </div>
      ))}
    </div>
  )
}
