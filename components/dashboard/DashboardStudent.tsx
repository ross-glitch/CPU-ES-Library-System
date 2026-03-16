'use client'
import Link from 'next/link'
import { formatDate, getDaysLeft } from '@/lib/utils'

export function DashboardStudent({ user, activeBooks, totalBorrowed }: any) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero greeting - fun for kids */}
      <div className="rounded-3xl p-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B3D91, #1A52B3)' }}>
        <div className="relative z-10">
          <p className="text-blue-200 font-bold text-sm">{greeting}! ✨</p>
          <h2 className="font-display text-3xl font-bold text-white mt-1">{user.name}!</h2>
          <p className="text-blue-200 text-sm mt-2 font-semibold">
            {user.grade && `${user.grade} · ${user.section || ''}`}
          </p>
          <div className="flex gap-3 mt-4">
            <div className="bg-white/15 rounded-xl px-4 py-2">
              <p className="text-white/70 text-xs font-bold">Currently Borrowing</p>
              <p className="text-white font-black text-2xl">{activeBooks.length}</p>
            </div>
            <div className="bg-white/15 rounded-xl px-4 py-2">
              <p className="text-white/70 text-xs font-bold">Books Finished</p>
              <p className="text-white font-black text-2xl">{totalBorrowed}</p>
            </div>
          </div>
        </div>
        <div className="absolute right-4 top-4 text-7xl opacity-20 animate-float">📚</div>
        <div className="absolute right-20 bottom-2 text-4xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>⭐</div>
      </div>

      {/* Achievement badges */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { emoji: '🌟', label: 'Super Reader', unlocked: totalBorrowed >= 5 },
          { emoji: '📖', label: 'Book Worm', unlocked: totalBorrowed >= 10 },
          { emoji: '🏆', label: 'Library Hero', unlocked: totalBorrowed >= 20 },
        ].map((badge) => (
          <div key={badge.label}
            className={`rounded-2xl p-4 text-center transition-all ${
              badge.unlocked ? 'card-lift shadow-md' : 'opacity-40 grayscale'
            }`}
            style={{ background: badge.unlocked ? 'linear-gradient(135deg, #FEF3C7, #FDE68A)' : '#f1f5f9' }}>
            <div className={`text-3xl mb-1 ${badge.unlocked ? 'animate-float' : ''}`}>{badge.emoji}</div>
            <p className="text-xs font-black text-slate-700">{badge.label}</p>
            {!badge.unlocked && <p className="text-xs text-slate-400 font-semibold">Locked</p>}
          </div>
        ))}
      </div>

      {/* Currently borrowed */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">📤 Books I'm Reading</h3>
          <Link href="/records" className="text-xs font-bold text-blue-600 hover:underline">See history →</Link>
        </div>

        {activeBooks.length === 0 ? (
          <div className="py-12 text-center">
            <div className="text-6xl mb-3 animate-float">📭</div>
            <p className="font-bold text-slate-500">No books borrowed right now</p>
            <p className="text-slate-400 text-sm font-semibold mt-1">Go explore the library! 🚀</p>
            <Link href="/books"
              className="inline-block mt-4 btn-navy text-sm">
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {activeBooks.map((r: any) => {
              const daysLeft = getDaysLeft(r.dueDate)
              const isOverdue = r.status === 'OVERDUE'
              return (
                <div key={r.id} className="px-5 py-4 flex items-center gap-4">
                  <div className="w-12 h-16 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-md book-spine shrink-0"
                    style={{ background: r.book.coverColor || '#4F46E5' }}>
                    {r.book.title[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 leading-tight">{r.book.title}</p>
                    <p className="text-slate-400 text-sm font-semibold">{r.book.author}</p>
                    <p className="text-xs font-semibold mt-1 text-slate-400">Due: {formatDate(r.dueDate)}</p>
                  </div>
                  <div className={`text-right shrink-0 px-3 py-2 rounded-xl ${
                    isOverdue ? 'bg-red-50' : daysLeft <= 2 ? 'bg-yellow-50' : 'bg-green-50'
                  }`}>
                    <p className={`text-xs font-bold ${isOverdue ? 'text-red-600' : daysLeft <= 2 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {isOverdue ? '⚠️ OVERDUE' : daysLeft <= 2 ? '⏰ Almost due!' : '✅ On time'}
                    </p>
                    <p className={`text-lg font-black ${isOverdue ? 'text-red-600' : 'text-slate-700'}`}>
                      {isOverdue ? `${Math.abs(daysLeft)}d late` : `${daysLeft}d left`}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Motivation card */}
      <div className="rounded-2xl p-5 text-center"
        style={{ background: 'linear-gradient(135deg, #D4AF37, #F0D060)' }}>
        <div className="text-3xl mb-2 animate-wiggle inline-block">🌈</div>
        <p className="font-display font-bold text-navy text-lg" style={{ color: '#0B3D91' }}>
          "Reading is the key to every dream!"
        </p>
        <p className="text-sm font-semibold mt-1" style={{ color: '#5a3e0a' }}>
          Keep reading to unlock more badges! ⭐
        </p>
      </div>
    </div>
  )
}
