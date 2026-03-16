'use client'
import { useState, useEffect, useCallback } from 'react'
import { Search, Plus, X } from 'lucide-react'

const GRADES = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6']

const emptyForm = {
  name: '', email: '', studentId: '', grade: 'Grade 1', section: '', password: 'student123'
}

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [selected, setSelected] = useState<any>(null)

  const fetchStudents = useCallback(async () => {
    setLoading(true)
    const res = await fetch(`/api/students?search=${search}`)
    const data = await res.json()
    setStudents(data)
    setLoading(false)
  }, [search])

  useEffect(() => { fetchStudents() }, [fetchStudents])

  async function handleSave() {
    if (!form.name || !form.email) return
    setSaving(true)
    await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setShowModal(false)
    setForm(emptyForm)
    setToast('✅ Student added!')
    setTimeout(() => setToast(''), 3000)
    fetchStudents()
  }

  const avatarColors = ['#4F46E5', '#059669', '#D97706', '#DC2626', '#0891B2', '#7C3AED', '#EC4899']

  return (
    <div className="space-y-5 animate-fade-in">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-white shadow-xl rounded-2xl px-5 py-3 font-bold text-slate-700 animate-pop border border-slate-100">
          {toast}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex gap-3 items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search students..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
        </div>
        <button onClick={() => setShowModal(true)} className="btn-gold flex items-center gap-2 text-sm">
          <Plus size={16} /> Add Student
        </button>
      </div>

      <p className="text-sm font-bold text-slate-400">
        {loading ? 'Loading...' : `${students.length} student${students.length !== 1 ? 's' : ''}`}
      </p>

      {/* Student grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="skeleton h-36 rounded-2xl" />)}
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-3">👥</div>
          <p className="font-bold text-slate-500">No students found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {students.map((s, i) => {
            const color = avatarColors[i % avatarColors.length]
            const activeLoans = s.borrowRecords?.length || 0
            return (
              <div key={s.id}
                onClick={() => setSelected(selected?.id === s.id ? null : s)}
                className="bg-white rounded-2xl shadow-sm p-5 card-lift cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-lg shrink-0"
                    style={{ background: color }}>
                    {s.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 truncate">{s.name}</p>
                    <p className="text-slate-400 text-xs font-semibold">{s.studentId || 'No ID'}</p>
                    <p className="text-xs font-semibold mt-0.5" style={{ color }}>
                      {s.grade} {s.section && `· ${s.section}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                  <div className={`flex-1 text-center py-1.5 rounded-lg text-xs font-bold ${
                    activeLoans > 0 ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'
                  }`}>
                    📤 {activeLoans} Active
                  </div>
                  <div className="flex-1 text-center py-1.5 rounded-lg bg-slate-50 text-slate-400 text-xs font-bold">
                    📧 {s.email.split('@')[0]}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Add Student Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(11,61,145,0.4)' }}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md animate-pop">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-display font-bold text-slate-800 text-lg">➕ Add New Student</h2>
              <button onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200">
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Full Name *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Maria Santos"
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Email *</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="student@cpu.edu.ph"
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Student ID</label>
                  <input value={form.studentId} onChange={e => setForm(f => ({ ...f, studentId: e.target.value }))}
                    placeholder="e.g. 2024-00001"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Grade</label>
                  <select value={form.grade} onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm bg-white">
                    {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Section</label>
                <input value={form.section} onChange={e => setForm(f => ({ ...f, section: e.target.value }))}
                  placeholder="e.g. Mabini"
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Password</label>
                <input value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder="Default: student123"
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
              </div>
              <button onClick={handleSave} disabled={saving || !form.name || !form.email}
                className="w-full btn-navy py-3 flex items-center justify-center gap-2 disabled:opacity-50">
                {saving ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...</>
                ) : '➕ Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
