import React from 'react'
import { useForm } from 'react-hook-form'

type FormValues = {
  q: string
  college: string
  room: string
  status: string
}

export default function StudentFilters({onFilter}:{onFilter:(f:FormValues)=>void}){
  const { register, handleSubmit, reset } = useForm<FormValues>({ defaultValues: { q:'', college:'', room:'', status:'' } })

  return (
    <form onSubmit={handleSubmit(onFilter)} className="flex flex-wrap gap-2 items-center">
      <input {...register('q')} placeholder="Search by name or ID" className="px-3 py-2 border rounded-md w-60" />
      <input {...register('college')} placeholder="College" className="px-3 py-2 border rounded-md w-44" />
      <input {...register('room')} placeholder="Room" className="px-3 py-2 border rounded-md w-32" />
      <select {...register('status')} className="px-3 py-2 border rounded-md">
        <option value="">Any status</option>
        <option value="Active">Active</option>
        <option value="Left">Left</option>
      </select>
      <button type="submit" className="px-3 py-2 bg-primary text-white rounded-md">Apply</button>
      <button type="button" onClick={()=>{ reset(); onFilter({q:'',college:'',room:'',status:''}) }} className="px-3 py-2 border rounded-md">Reset</button>
    </form>
  )
}
