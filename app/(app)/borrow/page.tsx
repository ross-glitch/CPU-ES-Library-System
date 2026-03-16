'use client'
import { useState, useEffect } from 'react'
import { Search, BookOpen, User, CheckCircle } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export default function BorrowPage() {
  const [step, setStep] = useState(1)
  const [studentSearch, setStudentSearch] = useState('')
  const [bookSearch, setBookSearch] = useState('')
  const [students, setStudents] = useState<any[]>([])
  const [books, setBooks] = useState<any[]>([])
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [selectedBook, setSelectedBook] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<any>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (studentSearch.length >= 2) {
      fetch(`/api/students?search=${studentSearch}`)
        .then(r => r.json()).then(setStudents)
    } else setStudents([])
  }, [studentSearch])

  useEffect(() => {
    if (bookSearch.length >= 2) {
      fetch(`/api/books?search=${bookSearch}&available=true`)
        .then(r => r.json()).then(setBooks)
    } else setBooks([])
  }, [bookSearch])

  async function handleBorrow() {
    if (!selectedStudent || !selectedBook) return
    setLoading(true)
    setError('')
    const res = await fetch('/api/borrow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: selectedStudent.id, bookId: selectedBook.id }),
    })
    const data = await res.json()
    if (res.ok) {
      setSuccess(data)
    } else {
      setError(data.error || 'Something went wrong')
    }
    setLoading(false)
  }

  function reset() {
    setStep(1); setStudentSearch(''); setBookSearch('')
    setStudents([]); setBooks([])
    setSelectedStudent(null); setSelectedBook(null)
    setSuccess(null); setError('')
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto animate-pop">
        <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
          <div className="text-6xl mb-4 animate-bounce-in">🎉</div>
          <h2 className="font-display font-bold text-2xl text-slate-800 mb-2">Book Borrowed!</h2>
          <p className="text-slate-500 font-semibold mb-6">The transaction was recorded successfully.</p>

          <div className="bg-slate-50 rounded-2xl p-5 text-left space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
                style={{ background: success.book?.coverColor || '#4F46E5' }}>
                {success.book?.title?.[0]}
              </div>
              <div>
                <p className="font-bold text-slate-800">{success.book?.title}</p>
                <p className="text-slate-400 text-sm font-semibold">{success.book?.author}</p>
              </div>
            </div>
            <div className="border-t border-slate-200 pt-3 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-semibold">Student</span>
                <span className="font-bold text-slate-700">{success.user?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-semibold">Borrowed</span>
                <span className="font-bold text-slate-700">{formatDate(success.borrowDate)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-semibold">Due Date</span>
                <span className="font-bold text-blue-600">{formatDate(success.dueDate)}</span>
              </div>
            </div>
          </div>

          <button onClick={reset} className="w-full btn-gold py-3">📤 Borrow Another Book</button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto space-y-5 animate-fade-in">
      {/* Steps indicator */}
      <div className="flex items-center gap-3">
        {[
          { n: 1, label: 'Select Student', emoji: '👦' },
          { n: 2, label: 'Select Book', emoji: '📚' },
          { n: 3, label: 'Confirm', emoji: '✅' },
        ].map(({ n, label, emoji }, i) => (
          <div key={n} className="flex-1 flex items-center gap-2">
            <div className={`flex-1 flex items-center gap-2 p-3 rounded-xl text-sm font-bold transition-all ${
              step === n ? 'bg-navy text-white shadow-md' :
              step > n ? 'bg-green-50 text-green-600' : 'bg-white text-slate-400'
            }`} style={step === n ? { background: 'linear-gradient(135deg, #0B3D91, #1A52B3)' } : {}}>
              <span className="text-lg">{step > n ? '✅' : emoji}</span>
              <span className="hidden sm:block">{label}</span>
            </div>
            {i < 2 && <div className={`w-6 h-0.5 ${step > n ? 'bg-green-400' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Select Student */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <span className="text-2xl">👦</span> Who is borrowing?
          </h3>
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={studentSearch} onChange={e => setStudentSearch(e.target.value)}
              placeholder="Search student by name or ID..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
          </div>

          {selectedStudent && (
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border-2 border-blue-200">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white">
                {selectedStudent.name[0]}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800">{selectedStudent.name}</p>
                <p className="text-slate-400 text-xs font-semibold">{selectedStudent.studentId} · {selectedStudent.grade}</p>
              </div>
              <CheckCircle size={20} className="text-blue-500" />
            </div>
          )}

          {students.length > 0 && !selectedStudent && (
            <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
              {students.map(s => (
                <button key={s.id} onClick={() => { setSelectedStudent(s); setStudents([]) }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors text-left">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm"
                    style={{ background: '#0B3D91' }}>
                    {s.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-700 text-sm">{s.name}</p>
                    <p className="text-slate-400 text-xs font-semibold">
                      {s.studentId} · {s.grade} {s.section} · {s.borrowRecords?.length || 0} active loan(s)
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          <button onClick={() => setStep(2)} disabled={!selectedStudent}
            className="w-full btn-navy py-3 disabled:opacity-40">
            Next: Select Book →
          </button>
        </div>
      )}

      {/* Step 2: Select Book */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <button onClick={() => setStep(1)} className="text-blue-500 font-bold text-sm hover:underline">← Back</button>
          </div>
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <span className="text-2xl">📚</span> Which book?
          </h3>
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={bookSearch} onChange={e => setBookSearch(e.target.value)}
              placeholder="Search by title, author, or barcode..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
          </div>

          {selectedBook && (
            <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl border-2 border-yellow-200">
              <div className="w-10 h-14 rounded-xl flex items-center justify-center font-bold text-white book-spine"
                style={{ background: selectedBook.coverColor || '#4F46E5' }}>
                {selectedBook.title[0]}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800">{selectedBook.title}</p>
                <p className="text-slate-400 text-xs font-semibold">{selectedBook.author}</p>
                <p className="text-xs font-bold text-green-600">{selectedBook.availableCopies} copies available</p>
              </div>
              <CheckCircle size={20} className="text-yellow-500" />
            </div>
          )}

          {books.length > 0 && !selectedBook && (
            <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-64 overflow-y-auto">
              {books.map(b => (
                <button key={b.id} onClick={() => { setSelectedBook(b); setBooks([]) }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors text-left">
                  <div className="w-9 h-12 rounded-lg flex items-center justify-center font-bold text-white book-spine shrink-0"
                    style={{ background: b.coverColor || '#4F46E5' }}>
                    {b.title[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-700 text-sm truncate">{b.title}</p>
                    <p className="text-slate-400 text-xs font-semibold">{b.author}</p>
                    <p className="text-xs font-bold text-green-600">{b.availableCopies} available</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          <button onClick={() => setStep(3)} disabled={!selectedBook}
            className="w-full btn-navy py-3 disabled:opacity-40">
            Next: Confirm →
          </button>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && selectedStudent && selectedBook && (
        <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <button onClick={() => setStep(2)} className="text-blue-500 font-bold text-sm hover:underline">← Back</button>
          </div>
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <span className="text-2xl">✅</span> Confirm Borrowing
          </h3>

          <div className="bg-slate-50 rounded-2xl p-5 space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Student</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white">
                  {selectedStudent.name[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-800">{selectedStudent.name}</p>
                  <p className="text-slate-400 text-sm font-semibold">{selectedStudent.studentId} · {selectedStudent.grade}</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Book</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-14 rounded-xl flex items-center justify-center font-bold text-white book-spine"
                  style={{ background: selectedBook.coverColor || '#4F46E5' }}>
                  {selectedBook.title[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-800">{selectedBook.title}</p>
                  <p className="text-slate-400 text-sm font-semibold">{selectedBook.author}</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3">
              <p className="text-xs font-bold text-blue-600">📅 Due Date: 7 school days from today</p>
              <p className="text-xs text-blue-400 font-semibold mt-0.5">Weekends are not counted</p>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-bold">
              ❌ {error}
            </div>
          )}

          <button onClick={handleBorrow} disabled={loading}
            className="w-full btn-gold py-3.5 flex items-center justify-center gap-2 text-lg disabled:opacity-50">
            {loading ? (
              <><div className="w-5 h-5 border-2 border-navy border-t-transparent rounded-full animate-spin" /> Processing...</>
            ) : '📤 Confirm Borrow'}
          </button>
        </div>
      )}
    </div>
  )
}
