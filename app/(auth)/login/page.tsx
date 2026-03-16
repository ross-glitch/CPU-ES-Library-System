'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.ok) {
      router.push('/dashboard')
      router.refresh()
    } else {
      setError('Wrong email or password. Try again! 😅')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0B3D91 0%, #1A52B3 50%, #0B3D91 100%)' }}>

      {/* Decorative floating books */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="absolute animate-float opacity-10"
            style={{
              left: `${10 + i * 12}%`,
              top: `${5 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
              fontSize: '2.5rem',
            }}>
            📚
          </div>
        ))}
        {/* Stars */}
        {[...Array(20)].map((_, i) => (
          <div key={`star-${i}`} className="absolute rounded-full bg-yellow-300 opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-pop">
          {/* Header */}
          <div className="relative px-8 pt-10 pb-8 text-center"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F0D060)' }}>
            <div className="text-6xl mb-3 animate-float" style={{ display: 'inline-block' }}>📖</div>
            <h1 className="font-display text-2xl font-bold text-navy" style={{ color: '#0B3D91' }}>
              CPU Library
            </h1>
            <p className="text-sm font-semibold mt-1" style={{ color: '#5a3e0a' }}>
              Central Philippine University
            </p>
            {/* Wave bottom */}
            <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-6">
              <svg viewBox="0 0 400 24" className="w-full" preserveAspectRatio="none">
                <path d="M0,24 L0,8 Q100,24 200,8 Q300,-8 400,8 L400,24 Z" fill="white" />
              </svg>
            </div>
          </div>

          {/* Form */}
          <div className="px-8 pb-8 pt-4">
            <p className="text-center text-slate-500 text-sm mb-6 font-semibold">
              Welcome back! Please sign in 👋
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-semibold text-center animate-pop">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  📧 Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none text-slate-700 font-semibold transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  🔒 Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none text-slate-700 font-semibold transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-gold text-lg py-3.5 flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-navy border-t-transparent rounded-full animate-spin" />
                    Logging in...
                  </>
                ) : (
                  <>🚀 Let's Go!</>
                )}
              </button>
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-xs font-bold text-blue-700 mb-2">🔑 Demo Accounts</p>
              <div className="space-y-1 text-xs text-blue-600 font-semibold">
                <p>👨‍💼 Admin: admin@cpu.edu.ph / admin123</p>
                <p>👦 Student: maria@cpu.edu.ph / student123</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-white/60 text-xs mt-4 font-semibold">
          © 2024 Central Philippine University · Library System
        </p>
      </div>
    </div>
  )
}
