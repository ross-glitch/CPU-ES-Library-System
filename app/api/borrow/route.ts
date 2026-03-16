import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { addWeekdays } from '@/lib/utils'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { userId, bookId } = await req.json()

  const book = await prisma.book.findUnique({ where: { id: bookId } })
  if (!book) return NextResponse.json({ error: 'Book not found' }, { status: 404 })
  if (book.availableCopies < 1)
    return NextResponse.json({ error: 'No copies available' }, { status: 400 })

  // Check if student already has this book
  const existing = await prisma.borrowRecord.findFirst({
    where: { userId, bookId, status: { in: ['BORROWED', 'OVERDUE'] } },
  })
  if (existing)
    return NextResponse.json({ error: 'Student already has this book' }, { status: 400 })

  const borrowDate = new Date()
  const dueDate = addWeekdays(borrowDate, 7)

  const [record] = await prisma.$transaction([
    prisma.borrowRecord.create({
      data: { userId, bookId, borrowDate, dueDate, status: 'BORROWED' },
      include: { user: true, book: true },
    }),
    prisma.book.update({
      where: { id: bookId },
      data: { availableCopies: { decrement: 1 } },
    }),
  ])

  return NextResponse.json(record)
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const userId = searchParams.get('userId')

  // Auto-mark overdue
  await prisma.borrowRecord.updateMany({
    where: { status: 'BORROWED', dueDate: { lt: new Date() } },
    data: { status: 'OVERDUE' },
  })

  const records = await prisma.borrowRecord.findMany({
    where: {
      ...(status ? { status: status as any } : {}),
      ...(userId ? { userId } : {}),
    },
    include: { user: true, book: true },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(records)
}
