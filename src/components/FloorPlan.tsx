import React from 'react'
import { rooms } from '../data/dummy'

export default function FloorPlan(){
  const floors = [1,2,3,4,5,6]
  return (
    <div className="space-y-4">
      {floors.map(f=> (
        <div key={f}>
          <div className="font-semibold mb-2">Floor {f}</div>
          <div className="grid grid-cols-6 gap-3">
            {rooms.filter(r=> r.floor===f).slice(0,6).map(r=> (
              <div key={r.number} className="bg-white p-3 rounded-lg shadow-sm flex flex-col">
                <div className="font-medium">{r.number}</div>
                <div className="text-xs text-slate-500">{r.type} • {r.capacity} beds</div>
                <div className={`mt-2 text-sm ${r.occupiedBeds===r.capacity? 'text-danger' : 'text-success'}`}>{r.occupiedBeds===r.capacity? 'Full':'Available'}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
