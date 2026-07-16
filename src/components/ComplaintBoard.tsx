import React from 'react'

const sample = {
  pending: [{id:1,title:'Leaky faucet in R12'},{id:2,title:'Light bulb not working in R5'}],
  inprogress: [{id:3,title:'Broken chair in R21'}],
  resolved: [{id:4,title:'Clogged drain resolved'}]
}

export default function ComplaintBoard(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-3 rounded-lg shadow-sm">
        <div className="font-semibold mb-2">Pending</div>
        <div className="space-y-2">
          {sample.pending.map(c=> <div key={c.id} className="p-2 border rounded">{c.title}</div>)}
        </div>
      </div>
      <div className="bg-white p-3 rounded-lg shadow-sm">
        <div className="font-semibold mb-2">In Progress</div>
        <div className="space-y-2">
          {sample.inprogress.map(c=> <div key={c.id} className="p-2 border rounded">{c.title}</div>)}
        </div>
      </div>
      <div className="bg-white p-3 rounded-lg shadow-sm">
        <div className="font-semibold mb-2">Resolved</div>
        <div className="space-y-2">
          {sample.resolved.map(c=> <div key={c.id} className="p-2 border rounded">{c.title}</div>)}
        </div>
      </div>
    </div>
  )
}
