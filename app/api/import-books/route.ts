import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { books } = await req.json()

  if (!Array.isArray(books) || books.length === 0)
    return NextResponse.json({ error: 'No books provided' }, { status: 400 })

  const results = { created: 0, skipped: 0, errors: [] as string[] }

  for (const b of books) {
    try {
      if (!b.title || !b.author || !b.category) {
        results.skipped++
        continue
      }

      const copies = parseInt(b.totalCopies) || parseInt(b.copies) || 1

      await prisma.book.create({
        data: {
          title: String(b.title).trim(),
          author: String(b.author).trim(),
          isbn: b.isbn ? String(b.isbn).trim() : null,
          barcode: b.barcode ? String(b.barcode).trim() : null,
          category: String(b.category).trim(),
          gradeLevel: b.gradeLevel ? String(b.gradeLevel).trim() : null,
          totalCopies: copies,
          availableCopies: copies,
          publisher: b.publisher ? String(b.publisher).trim() : null,
          publishYear: b.publishYear ? parseInt(b.publishYear) : null,
          description: b.description ? String(b.description).trim() : null,
        },
      })
      results.created++
    } catch (err: any) {
      if (err.code === 'P2002') {
        results.skipped++ // Duplicate ISBN/barcode
      } else {
        results.errors.push(`${b.title}: ${err.message}`)
      }
    }
  }

  return NextResponse.json(results)
}
