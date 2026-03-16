import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const available = searchParams.get('available') === 'true'

  const books = await prisma.book.findMany({
    where: {
      AND: [
        search ? {
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { author: { contains: search, mode: 'insensitive' } },
            { barcode: { contains: search, mode: 'insensitive' } },
            { isbn: { contains: search, mode: 'insensitive' } },
          ],
        } : {},
        category ? { category: { equals: category } } : {},
        available ? { availableCopies: { gt: 0 } } : {},
      ],
    },
    orderBy: { title: 'asc' },
  })

  return NextResponse.json(books)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const book = await prisma.book.create({
    data: {
      title: body.title,
      author: body.author,
      isbn: body.isbn || null,
      barcode: body.barcode || null,
      category: body.category,
      gradeLevel: body.gradeLevel || null,
      totalCopies: parseInt(body.totalCopies) || 1,
      availableCopies: parseInt(body.totalCopies) || 1,
      coverColor: body.coverColor || '#4F46E5',
      description: body.description || null,
      publisher: body.publisher || null,
      publishYear: body.publishYear ? parseInt(body.publishYear) : null,
    },
  })
  return NextResponse.json(book)
}
