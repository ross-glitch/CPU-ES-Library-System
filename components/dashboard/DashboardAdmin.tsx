'use client'
import Link from 'next/link'
import { formatDate, getDaysLeft, getCategoryColor } from '@/lib/utils'

const CATEGORY_COLORS: Record<string, string> = {
  English: '#4F46E5', Filipino: '#059669', Mathematics: '#D97706',
  Science: '#0891B2', 'Social Studies': '#DC2626', Reference: '#7C3AED',
  Arts: '#EC4899', Music: '#F59E0B',
}

export function DashboardAdmin({ stats, recentActivity, categoryStats, userName }: any) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const statCards = [
    { label: 'Total Books', value: stats.totalBooks, emoji: '📚', color: '#4F46E5', bg: '#EEF2FF' },
    { label: 'Students', value: stats.totalStudents, emoji: '👦', color: '#059669', bg: '#D1FAE5' },
    { label: 'Active Loans', value: stats.activeLoans, emoji: '📤', color: '#D97706', bg: '#FEF3C7' },
    { label: 'Overdue', value: stats.overdueLoans, emoji: '⚠️', color: '#DC2626', bg: '#FEE2E2' },
    { label: 'Borrowed Today', value: stats.borrowedToday, emoji: '🌟', color: '#0891B2', bg: '#E0F2FE' },
    { label: 'Returned Today', value: stats.returnedToday, emoji: '✅', color: '#7C3AED', bg: '#EDE9FE' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Greeting */}
      <div className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B3D91, #1A52B3)' }}>
        <div className="relative z-10">
          <p className="text-blue-200 font-semibold text-sm">{greeting}! 👋</p>
          <h2 className="font-display text-2xl font-bold mt-1">{userName}</h2>
          <p className="text-blue-200 text-sm mt-1 font-semibold">Here's what's happening in the library today.</p>
        </div>
        <div className="absolute right-6 top-4 text-6xl opacity-20 animate-float">📚</div>
        <div className="absolute right-24 bottom-2 text-4xl opacity-15 animate-float" style={{ animationDelay: '1s' }}>⭐</div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((s, i) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm card-lift"
            style={{ animationDelay: `${i * 0.06}s` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wide">{s.label}</p>
                <p className="text-3xl font-black mt-1" style={{ color: s.color }}>{s.value}</p>
              </div>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: s.bg }}>
                {s.emoji}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">📋 Recent Activity</h3>
            <Link href="/records" className="text-xs font-bold text-blue-600 hover:underline">View all →</Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentActivity.length === 0 && (
              <div className="py-10 text-center text-slate-400 font-semibold">No activity yet</div>
            )}
            {recentActivity.map((r: any) => {
              const daysLeft = getDaysLeft(r.dueDate)
              const isOverdue = r.status === 'OVERDUE'
              return (
                <div key={r.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white shrink-0"
                    style={{ background: r.book.coverColor || '#4F46E5' }}>
                    {r.book.title[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-700 text-sm truncate">{r.book.title}</p>
                    <p className="text-slate-400 text-xs font-semibold">{r.user.name}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${
                      r.status === 'RETURNED' ? 'badge-returned' :
                      r.status === 'OVERDUE' ? 'badge-overdue' : 'badge-borrowed'
                    }`}>
                      {r.status === 'RETURNED' ? '✅ Returned' :
                       r.status === 'OVERDUE' ? '⚠️ Overdue' : '📤 Borrowed'}
                    </span>
                    {r.status !== 'RETURNED' && (
                      <p className={`text-xs font-semibold mt-0.5 ${isOverdue ? 'text-red-500' : 'text-slate-400'}`}>
                        {isOverdue ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d left`}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">📊 By Category</h3>
          </div>
          <div className="p-5 space-y-3">
            {categoryStats.map((c: any) => {
              const max = categoryStats[0]?.count || 1
              const color = CATEGORY_COLORS[c.category] || '#6B7280'
              return (
                <div key={c.category}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-600">{c.category}</span>
                    <span className="text-xs font-black" style={{ color }}>{c.count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(c.count / max) * 100}%`, background: color }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Quick actions */}
          <div className="px-5 pb-5 space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">Quick Actions</p>
            <Link href="/borrow" className="btn-navy w-full text-center text-sm py-2.5 block">📤 Borrow Book</Link>
            <Link href="/return" className="btn-gold w-full text-center text-sm py-2.5 block">📥 Return Book</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
