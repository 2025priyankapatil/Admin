import React from 'react'
import { payments } from '../data/dummy'

export default function Payments(){
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Payments</h2>
        <div className="flex items-center gap-2">
          <input placeholder="Search" className="px-3 py-2 border rounded-md" />
          <button className="bg-primary text-white px-3 py-2 rounded-md">Export</button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-auto">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Month</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.slice(0,50).map(p=> (
              <tr key={p.id} className="border-b">
                <td className="p-3">{p.studentName}</td>
                <td className="p-3">{p.room}</td>
                <td className="p-3">{p.month}</td>
                <td className="p-3">₹{p.amount}</td>
                <td className="p-3">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
