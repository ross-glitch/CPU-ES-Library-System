'use client'
import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import { formatDate, getDaysLeft } from '@/lib/utils'

export default function ReturnPage() {
  const [search, setSearch] = useState('')
  const [records, setRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [returning, setReturning] = useState<string | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (search.length >= 2) {
      setLoading(true)
      fetch(`/api/borrow?status=BORROWED`)
        .then(r => r.json())
        .then(data => {
          const filtered = data.filter((r: any) =>
            r.user.name.toLowerCase().includes(search.toLowerCase()) ||
            r.user.studentId?.includes(search) ||
            r.book.title.toLowerCase().includes(search.toLowerCase()) ||
            r.book.barcode?.includes(search)
          )
          setRecords(filtered)
          setLoading(false)
        })
    } else {
      setRecords([])
      setLoading(false)
    }
  }, [search])

  // Also load overdue
  useEffect(() => {
    if (search.length >= 2) {
      fetch(`/api/borrow?status=OVERDUE`)
        .then(r => r.json())
        .then(data => {
          const filtered = data.filter((r: any) =>
            r.user.name.toLowerCase().includes(search.toLowerCase()) ||
            r.user.studentId?.includes(search) ||
            r.book.title.toLowerCase().includes(search.toLowerCase())
          )
          setRecords(prev => {
            const ids = new Set(prev.map((p: any) => p.id))
            return [...prev, ...filtered.filter((f: any) => !ids.has(f.id))]
          })
        })
    }
  }, [search])

  async function handleReturn(recordId: string) {
    setReturning(recordId)
    const res = await fetch(`/api/return/${recordId}`, { method: 'POST' })
    if (res.ok) {
      setRecords(prev => prev.filter(r => r.id !== recordId))
      setToast('✅ Book returned successfully!')
      setTimeout(() => setToast(''), 3000)
    }
    setReturning(null)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-white shadow-xl rounded-2xl px-5 py-3 font-bold text-slate-700 animate-pop border border-slate-100">
          {toast}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-3xl"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F0D060)' }}>
            📥
          </div>
          <div>
            <h2 className="font-display font-bold text-slate-800 text-xl">Return a Book</h2>
            <p className="text-slate-400 text-sm font-semibold">Search for the student or book</p>
          </div>
        </div>

        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by student name, ID, or book title..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold"
          />
        </div>

        {search.length < 2 && (
          <div className="mt-8 text-center text-slate-400">
            <div className="text-5xl mb-3">🔍</div>
            <p className="font-bold">Type at least 2 characters to search</p>
            <p className="text-sm font-semibold mt-1">You can search by student name, ID, or book title</p>
          </div>
        )}

        {search.length >= 2 && loading && (
          <div className="mt-4 space-y-3">
            {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
          </div>
        )}

        {search.length >= 2 && !loading && records.length === 0 && (
          <div className="mt-8 text-center text-slate-400">
            <div className="text-5xl mb-3">📭</div>
            <p className="font-bold">No active loans found</p>
            <p className="text-sm font-semibold">Try a different search</p>
          </div>
        )}

        {records.length > 0 && (
          <div className="mt-4 space-y-3">
            {records.map(r => {
              const daysLeft = getDaysLeft(r.dueDate)
              const isOverdue = r.status === 'OVERDUE' || daysLeft < 0
              return (
                <div key={r.id}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 ${
                    isOverdue ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-slate-50'
                  }`}>
                  <div className="w-12 h-16 rounded-xl flex items-center justify-center font-bold text-white text-xl book-spine shrink-0"
                    style={{ background: r.book.coverColor || '#4F46E5' }}>
                    {r.book.title[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 truncate">{r.book.title}</p>
                    <p className="text-slate-400 text-sm font-semibold">{r.book.author}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs font-bold text-slate-600">👦 {r.user.name}</span>
                      <span className="text-xs font-semibold text-slate-400">{r.user.studentId}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs font-semibold text-slate-400">Due: {formatDate(r.dueDate)}</span>
                      <span className={`text-xs font-bold ${isOverdue ? 'text-red-600' : 'text-green-600'}`}>
                        {isOverdue ? `⚠️ ${Math.abs(daysLeft)}d overdue` : `✅ ${daysLeft}d left`}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleReturn(r.id)}
                    disabled={returning === r.id}
                    className="btn-gold shrink-0 text-sm py-2 px-4 flex items-center gap-1.5 disabled:opacity-50">
                    {returning === r.id ? (
                      <div className="w-4 h-4 border-2 border-navy border-t-transparent rounded-full animate-spin" />
                    ) : '📥 Return'}
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
