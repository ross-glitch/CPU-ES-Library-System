'use client'
import { useState, useRef } from 'react'
import { Upload, Download, CheckCircle, AlertCircle, X } from 'lucide-react'

const TEMPLATE_HEADERS = ['title', 'author', 'category', 'gradeLevel', 'totalCopies', 'isbn', 'barcode', 'publisher', 'publishYear', 'description']
const SAMPLE_DATA = [
  ['The Magic of Reading', 'Emma Wise', 'English', 'Grade 1-2', 5, '978-1234', 'CPU-001', 'Bright Minds', 2022, 'A fun reading book'],
  ['Kwento ni Manny', 'Lourdes Reyes', 'Filipino', 'Grade 3-4', 3, '978-5678', 'CPU-002', 'Adarna House', 2021, 'Filipino story book'],
  ['Fun with Numbers', 'Roberto Cruz', 'Mathematics', 'Grade 1-3', 4, '', 'CPU-003', 'Math World PH', 2023, ''],
]

export default function ImportPage() {
  const [preview, setPreview] = useState<any[]>([])
  const [fileName, setFileName] = useState('')
  const [importing, setImporting] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    setResult(null)
    setError('')

    // Dynamically import SheetJS (xlsx)
    const XLSX = await import('xlsx')
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = new Uint8Array(ev.target!.result as ArrayBuffer)
        const wb = XLSX.read(data, { type: 'array' })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const rows: any[] = XLSX.utils.sheet_to_json(ws, { defval: '' })
        setPreview(rows.slice(0, 5))
      } catch {
        setError('Could not read the file. Make sure it is a valid Excel or CSV file.')
      }
    }
    reader.readAsArrayBuffer(file)
  }

  async function handleImport() {
    if (!fileRef.current?.files?.[0]) return
    const file = fileRef.current.files[0]
    setImporting(true)
    setError('')

    const XLSX = await import('xlsx')
    const reader = new FileReader()
    reader.onload = async (ev) => {
      const data = new Uint8Array(ev.target!.result as ArrayBuffer)
      const wb = XLSX.read(data, { type: 'array' })
      const ws = wb.Sheets[wb.SheetNames[0]]
      const books: any[] = XLSX.utils.sheet_to_json(ws, { defval: '' })

      const res = await fetch('/api/import-books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ books }),
      })
      const result = await res.json()
      setResult(result)
      setImporting(false)
      if (!res.ok) setError(result.error || 'Import failed')
    }
    reader.readAsArrayBuffer(file)
  }

  function downloadTemplate() {
    // Create CSV template
    const rows = [TEMPLATE_HEADERS, ...SAMPLE_DATA]
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'cpu_library_books_template.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  function reset() {
    setPreview([]); setFileName(''); setResult(null); setError('')
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header card */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #F0D060)' }}>
            📂
          </div>
          <div>
            <h2 className="font-display font-bold text-slate-800 text-xl">Import Books from Excel</h2>
            <p className="text-slate-500 font-semibold text-sm mt-1">
              Upload your book catalog as an Excel (.xlsx) or CSV file and we'll add them all at once.
            </p>
          </div>
        </div>
      </div>

      {/* Step 1: Download template */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-sm">1</div>
          <h3 className="font-bold text-slate-700">Download the Template</h3>
        </div>
        <p className="text-slate-500 text-sm font-semibold mb-4">
          Use our template to fill in your book catalog. Required columns: <strong>title</strong>, <strong>author</strong>, <strong>category</strong>.
        </p>

        {/* Column guide */}
        <div className="bg-slate-50 rounded-xl p-4 mb-4">
          <p className="text-xs font-black text-slate-500 uppercase tracking-wide mb-3">Column Reference</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { col: 'title', desc: 'Book title', req: true },
              { col: 'author', desc: 'Author name', req: true },
              { col: 'category', desc: 'English, Filipino, Math...', req: true },
              { col: 'gradeLevel', desc: 'Grade 1, Grade 1-2...', req: false },
              { col: 'totalCopies', desc: 'Number of copies (default: 1)', req: false },
              { col: 'isbn', desc: 'ISBN number', req: false },
              { col: 'barcode', desc: 'Barcode/accession number', req: false },
              { col: 'publisher', desc: 'Publisher name', req: false },
              { col: 'publishYear', desc: 'Year published (e.g. 2023)', req: false },
              { col: 'description', desc: 'Short description', req: false },
            ].map(c => (
              <div key={c.col} className="flex items-start gap-2">
                <code className="bg-white px-2 py-0.5 rounded-lg font-bold text-blue-600 border border-blue-100 shrink-0">{c.col}</code>
                <span className="text-slate-500 font-semibold">
                  {c.desc} {c.req && <span className="text-red-400">*required</span>}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button onClick={downloadTemplate}
          className="btn-navy flex items-center gap-2 text-sm">
          <Download size={16} /> Download Template (CSV)
        </button>
      </div>

      {/* Step 2: Upload */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-xl bg-yellow-100 flex items-center justify-center font-bold text-yellow-600 text-sm">2</div>
          <h3 className="font-bold text-slate-700">Upload Your File</h3>
        </div>

        {!fileName ? (
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-2xl p-10 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all">
            <div className="text-5xl mb-3">📁</div>
            <p className="font-bold text-slate-600">Click to browse or drag & drop</p>
            <p className="text-slate-400 text-sm font-semibold mt-1">Supports .xlsx, .xls, and .csv files</p>
            <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} className="hidden" />
          </label>
        ) : (
          <div>
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200 mb-4">
              <CheckCircle size={20} className="text-green-500" />
              <div className="flex-1">
                <p className="font-bold text-slate-700">{fileName}</p>
                {preview.length > 0 && (
                  <p className="text-sm text-slate-400 font-semibold">{preview.length} rows previewed (showing first 5)</p>
                )}
              </div>
              <button onClick={reset} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200">
                <X size={14} />
              </button>
            </div>

            {/* Preview table */}
            {preview.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50">
                    <tr>
                      {Object.keys(preview[0]).slice(0, 6).map(k => (
                        <th key={k} className="px-3 py-2 text-left font-black text-slate-500 uppercase tracking-wide">{k}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {preview.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        {Object.values(row).slice(0, 6).map((v: any, j) => (
                          <td key={j} className="px-3 py-2 font-semibold text-slate-600 truncate max-w-[120px]">
                            {String(v) || <span className="text-slate-300">—</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Step 3: Import */}
      {fileName && !result && (
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-green-100 flex items-center justify-center font-bold text-green-600 text-sm">3</div>
            <h3 className="font-bold text-slate-700">Start Import</h3>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-600 font-semibold text-sm">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <button onClick={handleImport} disabled={importing}
            className="w-full btn-gold py-4 flex items-center justify-center gap-3 text-lg disabled:opacity-60">
            {importing ? (
              <>
                <div className="w-5 h-5 border-2 border-navy border-t-transparent rounded-full animate-spin" />
                Importing books...
              </>
            ) : (
              <><Upload size={20} /> Import All Books</>
            )}
          </button>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="bg-white rounded-2xl shadow-sm p-6 animate-pop">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">{result.created > 0 ? '🎉' : '⚠️'}</div>
            <h3 className="font-display font-bold text-slate-800 text-xl">Import Complete!</h3>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <p className="text-3xl font-black text-green-600">{result.created}</p>
              <p className="text-xs font-bold text-green-500 mt-1">Books Added</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl">
              <p className="text-3xl font-black text-yellow-600">{result.skipped}</p>
              <p className="text-xs font-bold text-yellow-500 mt-1">Skipped</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <p className="text-3xl font-black text-red-600">{result.errors?.length || 0}</p>
              <p className="text-xs font-bold text-red-500 mt-1">Errors</p>
            </div>
          </div>

          {result.errors?.length > 0 && (
            <div className="mb-4 p-4 bg-red-50 rounded-xl">
              <p className="font-bold text-red-600 text-sm mb-2">Errors:</p>
              {result.errors.map((e: string, i: number) => (
                <p key={i} className="text-xs text-red-500 font-semibold">{e}</p>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={reset} className="flex-1 btn-navy py-3 text-sm">📂 Import Another File</button>
            <a href="/books" className="flex-1 btn-gold py-3 text-sm text-center block">📚 View Books</a>
          </div>
        </div>
      )}
    </div>
  )
}
