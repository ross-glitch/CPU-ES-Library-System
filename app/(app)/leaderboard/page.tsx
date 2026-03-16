'use client'
import { useState, useEffect } from 'react'

const MEDALS = ['🥇', '🥈', '🥉']
const MEDAL_COLORS = ['#D4AF37', '#94A3B8', '#CD7F32']
const RANK_BG = ['from-yellow-50 to-yellow-100 border-yellow-200', 'from-slate-50 to-slate-100 border-slate-200', 'from-orange-50 to-orange-100 border-orange-200']

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/leaderboard')
      .then(r => r.json())
      .then(data => { setLeaders(data); setLoading(false) })
  }, [])

  const month = new Date().toLocaleString('en-PH', { month: 'long', year: 'numeric' })
  const avatarColors = ['#4F46E5', '#059669', '#D97706', '#DC2626', '#0891B2', '#7C3AED', '#EC4899', '#10B981', '#F59E0B', '#6366F1']

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center rounded-3xl p-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0B3D91, #1A52B3)' }}>
        <div className="text-6xl mb-3 animate-float">🏆</div>
        <h2 className="font-display font-bold text-white text-2xl">Reading Champions!</h2>
        <p className="text-blue-200 font-semibold text-sm mt-1">{month}</p>
        <p className="text-blue-300 text-xs mt-1 font-semibold">Top readers who borrowed the most books this month</p>
        {/* Decorative stars */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="absolute text-yellow-300 opacity-30 animate-float"
            style={{ left: `${10 + i * 16}%`, top: `${20 + (i % 2) * 40}%`, animationDelay: `${i * 0.4}s`, fontSize: '1.2rem' }}>
            ⭐
          </div>
        ))}
      </div>

      {/* Top 3 podium */}
      {!loading && leaders.length >= 3 && (
        <div className="flex items-end justify-center gap-4 py-4">
          {/* 2nd place */}
          <div className="flex-1 text-center">
            <div className="star-animate text-4xl mb-2" style={{ animationDelay: '0.2s' }}>🥈</div>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-2 shadow-md"
              style={{ background: avatarColors[1] }}>
              {leaders[1].user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <p className="font-bold text-slate-700 text-sm truncate px-1">{leaders[1].user.name}</p>
            <p className="text-2xl font-black" style={{ color: '#94A3B8' }}>{leaders[1].booksRead}</p>
            <p className="text-xs font-bold text-slate-400">books</p>
            <div className="mt-2 h-16 rounded-t-xl mx-2" style={{ background: 'linear-gradient(180deg, #94A3B8, #CBD5E1)' }} />
          </div>
          {/* 1st place */}
          <div className="flex-1 text-center">
            <div className="star-animate text-5xl mb-2">🥇</div>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-white text-2xl mx-auto mb-2 shadow-lg ring-4 ring-yellow-300"
              style={{ background: avatarColors[0] }}>
              {leaders[0].user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <p className="font-bold text-slate-800 truncate px-1">{leaders[0].user.name}</p>
            <p className="text-3xl font-black" style={{ color: '#D4AF37' }}>{leaders[0].booksRead}</p>
            <p className="text-xs font-bold text-slate-400">books</p>
            <div className="mt-2 h-24 rounded-t-xl mx-2" style={{ background: 'linear-gradient(180deg, #D4AF37, #F0D060)' }} />
          </div>
          {/* 3rd place */}
          <div className="flex-1 text-center">
            <div className="star-animate text-4xl mb-2" style={{ animationDelay: '0.4s' }}>🥉</div>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-xl mx-auto mb-2 shadow-md"
              style={{ background: avatarColors[2] }}>
              {leaders[2].user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <p className="font-bold text-slate-700 text-sm truncate px-1">{leaders[2].user.name}</p>
            <p className="text-2xl font-black" style={{ color: '#CD7F32' }}>{leaders[2].booksRead}</p>
            <p className="text-xs font-bold text-slate-400">books</p>
            <div className="mt-2 h-10 rounded-t-xl mx-2" style={{ background: 'linear-gradient(180deg, #CD7F32, #E8A456)' }} />
          </div>
        </div>
      )}

      {/* Full list */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-700">📋 Full Rankings</h3>
        </div>

        {loading ? (
          <div className="p-5 space-y-3">
            {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
          </div>
        ) : leaders.length === 0 ? (
          <div className="py-12 text-center">
            <div className="text-5xl mb-3">📚</div>
            <p className="font-bold text-slate-500">No borrowing activity this month yet!</p>
            <p className="text-slate-400 text-sm font-semibold">Be the first to borrow a book! 🚀</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {leaders.map((entry, i) => {
              const color = avatarColors[i % avatarColors.length]
              return (
                <div key={entry.user.id}
                  className={`flex items-center gap-4 px-5 py-4 ${i < 3 ? 'bg-gradient-to-r' : ''} ${i < 3 ? RANK_BG[i] : ''} ${i < 3 ? 'border-b border-l-4' : ''}`}
                  style={i < 3 ? { borderLeftColor: MEDAL_COLORS[i] } : {}}>
                  <div className={`text-2xl w-8 text-center ${i < 3 ? 'animate-float' : ''}`}
                    style={{ animationDelay: `${i * 0.3}s` }}>
                    {i < 3 ? MEDALS[i] : `#${entry.rank}`}
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shrink-0"
                    style={{ background: color, ...(i === 0 ? { boxShadow: '0 0 0 3px #FEF3C7, 0 0 0 5px #D4AF37' } : {}) }}>
                    {entry.user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-slate-800 truncate ${i === 0 ? 'text-base' : 'text-sm'}`}>
                      {entry.user.name}
                    </p>
                    <p className="text-slate-400 text-xs font-semibold">
                      {entry.user.grade} {entry.user.section && `· ${entry.user.section}`}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`font-black ${i < 3 ? 'text-2xl' : 'text-xl'}`}
                      style={{ color: i < 3 ? MEDAL_COLORS[i] : '#0B3D91' }}>
                      {entry.booksRead}
                    </p>
                    <p className="text-xs font-bold text-slate-400">
                      {entry.booksRead === 1 ? 'book' : 'books'}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Motivational footer */}
      <div className="rounded-2xl p-5 text-center bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
        <p className="text-2xl mb-1">📚✨</p>
        <p className="font-bold text-navy text-sm" style={{ color: '#0B3D91' }}>
          The more you read, the more you know!
        </p>
        <p className="text-slate-400 text-xs font-semibold mt-1">Rankings reset every month. Keep reading! 🌟</p>
      </div>
    </div>
  )
}
