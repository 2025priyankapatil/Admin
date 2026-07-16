import React from 'react'
import { rooms } from '../data/dummy'

export default function Rooms(){
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Room Management</h2>
        <button className="bg-primary text-white px-3 py-2 rounded-md">Add Room</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rooms.map(r=> (
          <div key={r.number} className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-500">Room {r.number}</div>
                <div className="text-lg font-semibold">Floor {r.floor} • {r.type}</div>
              </div>
              <div className="text-right">
                <div className="text-sm">{r.occupiedBeds}/{r.capacity} occupied</div>
                <div className={`text-xs ${r.occupiedBeds===r.capacity ? 'text-danger' : 'text-success'}`}>{r.occupiedBeds===r.capacity ? 'Full' : 'Available'}</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-slate-600">AC: {r.ac ? 'Yes' : 'No'}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
