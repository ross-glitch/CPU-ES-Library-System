'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import {
  LayoutDashboard, BookOpen, ArrowRightLeft, RotateCcw,
  Users, ClipboardList, Trophy, Upload, LogOut, Library
} from 'lucide-react'

const adminLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, emoji: '🏠' },
  { href: '/books', label: 'Books', icon: BookOpen, emoji: '📚' },
  { href: '/borrow', label: 'Borrow Book', icon: ArrowRightLeft, emoji: '📤' },
  { href: '/return', label: 'Return Book', icon: RotateCcw, emoji: '📥' },
  { href: '/students', label: 'Students', icon: Users, emoji: '👦' },
  { href: '/records', label: 'Records', icon: ClipboardList, emoji: '📋' },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy, emoji: '🏆' },
  { href: '/import', label: 'Import Books', icon: Upload, emoji: '📂' },
]

const studentLinks = [
  { href: '/dashboard', label: 'My Dashboard', icon: LayoutDashboard, emoji: '🏠' },
  { href: '/books', label: 'Browse Books', icon: BookOpen, emoji: '📚' },
  { href: '/records', label: 'My Borrowed', icon: ClipboardList, emoji: '📋' },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy, emoji: '🏆' },
]

export function Sidebar({ role }: { role: string }) {
  const pathname = usePathname()
  const links = role === 'ADMIN' ? adminLinks : studentLinks

  return (
    <aside className="w-64 flex flex-col h-full shadow-xl"
      style={{ background: 'linear-gradient(180deg, #0B3D91 0%, #0a357e 100%)' }}>
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F0D060)' }}>
            📖
          </div>
          <div>
            <p className="font-display font-bold text-white text-sm leading-tight">CPU Library</p>
            <p className="text-white/50 text-xs font-semibold">
              {role === 'ADMIN' ? 'Student Assistant' : 'Student Portal'}
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {links.map(({ href, label, emoji }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-bold text-sm ${
                active
                  ? 'nav-active text-yellow-300'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}>
              <span className="text-lg">{emoji}</span>
              <span>{label}</span>
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-yellow-400" />}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10">
        <button onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:bg-red-500/20 hover:text-red-300 transition-all font-bold text-sm">
          <span className="text-lg">👋</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
