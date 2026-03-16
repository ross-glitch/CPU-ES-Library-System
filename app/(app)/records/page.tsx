'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { formatDate, getDaysLeft } from '@/lib/utils'

export default function RecordsPage() {
  const { data: session } = useSession()
  const [records, setRecords] = useState<any[]>([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchRecords = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (status) params.set('status', status)
    if (session?.user.role !== 'ADMIN') params.set('userId', session?.user.id || '')
    const res = await fetch(`/api/borrow?${params}`)
    const data = await res.json()
    setRecords(data)
    setLoading(false)
  }, [status, session])

  useEffect(() => { if (session) fetchRecords() }, [fetchRecords, session])

  const statusOptions = [
    { value: '', label: 'All', emoji: '📋' },
    { value: 'BORROWED', label: 'Borrowed', emoji: '📤' },
    { value: 'RETURNED', label: 'Returned', emoji: '✅' },
    { value: 'OVERDUE', label: 'Overdue', emoji: '⚠️' },
  ]

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {statusOptions.map(o => (
          <button key={o.value} onClick={() => setStatus(o.value)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
              status === o.value
                ? 'text-white shadow-md'
                : 'bg-white text-slate-500 hover:bg-slate-100 shadow-sm'
            }`}
            style={status === o.value ? { background: 'linear-gradient(135deg, #0B3D91, #1A52B3)' } : {}}>
            {o.emoji} {o.label}
          </button>
        ))}
        <span className="ml-auto text-sm font-bold text-slate-400 flex items-center">
          {loading ? 'Loading...' : `${records.length} records`}
        </span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
          </div>
        ) : records.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-6xl mb-3">📭</div>
            <p className="font-bold text-slate-500">No records found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-5 py-3.5 text-xs font-black text-slate-400 uppercase tracking-wide">Book</th>
                  {session?.user.role === 'ADMIN' && (
                    <th className="text-left px-5 py-3.5 text-xs font-black text-slate-400 uppercase tracking-wide">Student</th>
                  )}
                  <th className="text-left px-5 py-3.5 text-xs font-black text-slate-400 uppercase tracking-wide">Borrowed</th>
                  <th className="text-left px-5 py-3.5 text-xs font-black text-slate-400 uppercase tracking-wide">Due Date</th>
                  <th className="text-left px-5 py-3.5 text-xs font-black text-slate-400 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {records.map(r => {
                  const daysLeft = getDaysLeft(r.dueDate)
                  const isOverdue = r.status === 'OVERDUE'
                  return (
                    <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-12 rounded-lg flex items-center justify-center font-bold text-white book-spine shrink-0"
                            style={{ background: r.book.coverColor || '#4F46E5' }}>
                            {r.book.title[0]}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-slate-700 text-sm truncate max-w-[180px]">{r.book.title}</p>
                            <p className="text-slate-400 text-xs font-semibold">{r.book.author}</p>
                          </div>
                        </div>
                      </td>
                      {session?.user.role === 'ADMIN' && (
                        <td className="px-5 py-3.5">
                          <p className="font-bold text-slate-700 text-sm">{r.user.name}</p>
                          <p className="text-slate-400 text-xs font-semibold">{r.user.studentId}</p>
                        </td>
                      )}
                      <td className="px-5 py-3.5 text-sm font-semibold text-slate-500">{formatDate(r.borrowDate)}</td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-semibold text-slate-500">{formatDate(r.dueDate)}</p>
                        {r.status !== 'RETURNED' && (
                          <p className={`text-xs font-bold ${isOverdue ? 'text-red-500' : daysLeft <= 2 ? 'text-yellow-500' : 'text-slate-400'}`}>
                            {isOverdue ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d left`}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                          r.status === 'RETURNED' ? 'badge-returned' :
                          r.status === 'OVERDUE' ? 'badge-overdue' : 'badge-borrowed'
                        }`}>
                          {r.status === 'RETURNED' ? '✅ Returned' :
                           r.status === 'OVERDUE' ? '⚠️ Overdue' : '📤 Borrowed'}
                        </span>
                        {r.returnDate && (
                          <p className="text-xs text-slate-400 font-semibold mt-0.5">
                            Returned: {formatDate(r.returnDate)}
                          </p>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
