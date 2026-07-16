import React from 'react'

export default function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-14 rounded-2xl bg-slate-200" />
      ))}
    </div>
  )
}
