'use client'
import { useState, useEffect, useCallback } from 'react'
import { Search, Plus, X, Edit2, Trash2, BookOpen } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { getCategoryColor } from '@/lib/utils'

const CATEGORIES = ['English', 'Filipino', 'Mathematics', 'Science', 'Social Studies', 'Reference', 'Arts', 'Music', 'Health & PE', 'Values Education', 'Other']
const GRADE_LEVELS = ['Grade 1', 'Grade 1-2', 'Grade 2', 'Grade 2-3', 'Grade 3', 'Grade 3-4', 'Grade 4', 'Grade 4-5', 'Grade 5', 'Grade 5-6', 'Grade 6', 'Grade 1-6', 'All Grades']
const COVER_COLORS = ['#4F46E5', '#059669', '#D97706', '#DC2626', '#0891B2', '#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#1E3A8A', '#374151']

const emptyForm = {
  title: '', author: '', isbn: '', barcode: '', category: 'English',
  gradeLevel: 'Grade 1', totalCopies: '1', coverColor: '#4F46E5',
  description: '', publisher: '', publishYear: '',
}

export default function BooksPage() {
  const { data: session } = useSession()
  const isAdmin = session?.user.role === 'ADMIN'
  const [books, setBooks] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editBook, setEditBook] = useState<any>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')

  const fetchBooks = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (category) params.set('category', category)
    const res = await fetch(`/api/books?${params}`)
    const data = await res.json()
    setBooks(data)
    setLoading(false)
  }, [search, category])

  useEffect(() => { fetchBooks() }, [fetchBooks])

  function openAdd() { setForm(emptyForm); setEditBook(null); setShowModal(true) }
  function openEdit(book: any) {
    setForm({
      title: book.title, author: book.author, isbn: book.isbn || '', barcode: book.barcode || '',
      category: book.category, gradeLevel: book.gradeLevel || 'Grade 1',
      totalCopies: String(book.totalCopies), coverColor: book.coverColor || '#4F46E5',
      description: book.description || '', publisher: book.publisher || '',
      publishYear: book.publishYear ? String(book.publishYear) : '',
    })
    setEditBook(book)
    setShowModal(true)
  }

  async function handleSave() {
    if (!form.title || !form.author) return
    setSaving(true)
    const url = editBook ? `/api/books/${editBook.id}` : '/api/books'
    const method = editBook ? 'PUT' : 'POST'
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setSaving(false)
    setShowModal(false)
    showToast(editBook ? '✅ Book updated!' : '✅ Book added!')
    fetchBooks()
  }

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return
    await fetch(`/api/books/${id}`, { method: 'DELETE' })
    showToast('🗑️ Book deleted')
    fetchBooks()
  }

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-white shadow-xl rounded-2xl px-5 py-3 font-bold text-slate-700 animate-pop border border-slate-100">
          {toast}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author, barcode..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm bg-white"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {isAdmin && (
          <button onClick={openAdd} className="btn-gold flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Book
          </button>
        )}
      </div>

      {/* Count */}
      <p className="text-sm font-bold text-slate-400">
        {loading ? 'Loading...' : `${books.length} book${books.length !== 1 ? 's' : ''} found`}
      </p>

      {/* Books Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="skeleton rounded-2xl h-48" />
          ))}
        </div>
      ) : books.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-3 animate-float">📭</div>
          <p className="font-bold text-slate-500 text-lg">No books found</p>
          <p className="text-slate-400 font-semibold">Try a different search or add some books!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {books.map((book, i) => (
            <div key={book.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden card-lift"
              style={{ animationDelay: `${i * 0.04}s` }}>
              {/* Book cover */}
              <div className="h-32 flex items-center justify-center relative book-spine"
                style={{ background: `linear-gradient(135deg, ${book.coverColor || '#4F46E5'}, ${book.coverColor || '#4F46E5'}cc)` }}>
                <div className="text-5xl opacity-30">📖</div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-bold text-white text-4xl opacity-80">
                    {book.title[0]}
                  </span>
                </div>
                {/* Available badge */}
                <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold ${
                  book.availableCopies > 0 ? 'bg-green-400 text-white' : 'bg-red-400 text-white'
                }`}>
                  {book.availableCopies > 0 ? `${book.availableCopies} left` : 'None'}
                </div>
                {/* Category */}
                <div className="absolute bottom-2 left-2 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs font-bold text-white">
                  {book.category}
                </div>
              </div>

              <div className="p-3">
                <p className="font-bold text-slate-800 text-sm leading-tight line-clamp-2">{book.title}</p>
                <p className="text-slate-400 text-xs font-semibold mt-0.5 truncate">{book.author}</p>
                {book.gradeLevel && (
                  <p className="text-xs font-bold mt-1" style={{ color: book.coverColor || '#4F46E5' }}>
                    {book.gradeLevel}
                  </p>
                )}

                {isAdmin && (
                  <div className="flex gap-1.5 mt-2.5">
                    <button onClick={() => openEdit(book)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors text-xs font-bold">
                      <Edit2 size={12} /> Edit
                    </button>
                    <button onClick={() => handleDelete(book.id, book.title)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors text-xs font-bold">
                      <Trash2 size={12} /> Del
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(11,61,145,0.4)' }}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-pop">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between rounded-t-3xl">
              <h2 className="font-display font-bold text-slate-800 text-lg">
                {editBook ? '✏️ Edit Book' : '➕ Add New Book'}
              </h2>
              <button onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Color picker */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Cover Color</label>
                <div className="flex gap-2 flex-wrap">
                  {COVER_COLORS.map(c => (
                    <button key={c} onClick={() => setForm(f => ({ ...f, coverColor: c }))}
                      className={`w-8 h-8 rounded-lg transition-transform ${form.coverColor === c ? 'scale-125 ring-2 ring-slate-400' : ''}`}
                      style={{ background: c }} />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Title *</label>
                  <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="Book title" required
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Author *</label>
                  <input value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
                    placeholder="Author name" required
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Category *</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm bg-white">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Grade Level</label>
                  <select value={form.gradeLevel} onChange={e => setForm(f => ({ ...f, gradeLevel: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm bg-white">
                    {GRADE_LEVELS.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Copies</label>
                  <input type="number" min="1" value={form.totalCopies} onChange={e => setForm(f => ({ ...f, totalCopies: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">ISBN</label>
                  <input value={form.isbn} onChange={e => setForm(f => ({ ...f, isbn: e.target.value }))}
                    placeholder="Optional"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Barcode</label>
                  <input value={form.barcode} onChange={e => setForm(f => ({ ...f, barcode: e.target.value }))}
                    placeholder="e.g. CPU-0001"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Publisher</label>
                  <input value={form.publisher} onChange={e => setForm(f => ({ ...f, publisher: e.target.value }))}
                    placeholder="Optional"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Year</label>
                  <input type="number" value={form.publishYear} onChange={e => setForm(f => ({ ...f, publishYear: e.target.value }))}
                    placeholder="e.g. 2023"
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Description</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    placeholder="Short description (optional)" rows={2}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-blue-400 focus:outline-none font-semibold text-sm resize-none" />
                </div>
              </div>

              <button onClick={handleSave} disabled={saving || !form.title || !form.author}
                className="w-full btn-navy py-3 flex items-center justify-center gap-2 disabled:opacity-50">
                {saving ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...</>
                ) : (editBook ? '✅ Save Changes' : '➕ Add Book')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
