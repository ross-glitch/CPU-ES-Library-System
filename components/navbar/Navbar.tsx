'use client'
import { usePathname } from 'next/navigation'
import { Bell } from 'lucide-react'

const pageTitles: Record<string, { title: string; emoji: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', emoji: '🏠', subtitle: 'Welcome back!' },
  '/books': { title: 'Books Catalog', emoji: '📚', subtitle: 'Browse and manage all books' },
  '/borrow': { title: 'Borrow Book', emoji: '📤', subtitle: 'Process a book loan' },
  '/return': { title: 'Return Book', emoji: '📥', subtitle: 'Process a book return' },
  '/students': { title: 'Students', emoji: '👦', subtitle: 'Manage student accounts' },
  '/records': { title: 'Borrow Records', emoji: '📋', subtitle: 'View all borrowing history' },
  '/leaderboard': { title: 'Leaderboard', emoji: '🏆', subtitle: 'Top readers this month!' },
  '/import': { title: 'Import Books', emoji: '📂', subtitle: 'Upload books from Excel' },
}

export function Navbar({ user }: { user: any }) {
  const pathname = usePathname()
  const page = pageTitles[pathname] || { title: 'CPU Library', emoji: '📖', subtitle: '' }

  const initials = user.name?.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{page.emoji}</span>
          <h1 className="font-display font-bold text-slate-800 text-xl">{page.title}</h1>
        </div>
        {page.subtitle && (
          <p className="text-slate-400 text-xs font-semibold ml-9">{page.subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
          <Bell size={16} className="text-slate-500" />
        </button>

        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F0D060)', color: '#0B3D91' }}>
            {initials}
          </div>
          <div className="hidden sm:block">
            <p className="font-bold text-slate-700 text-sm leading-tight">{user.name}</p>
            <p className="text-slate-400 text-xs font-semibold">
              {user.role === 'ADMIN' ? 'Student Assistant' : `${user.grade || 'Student'}`}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
