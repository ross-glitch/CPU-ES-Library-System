import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const record = await prisma.borrowRecord.findUnique({
    where: { id: params.id },
    include: { book: true },
  })

  if (!record) return NextResponse.json({ error: 'Record not found' }, { status: 404 })
  if (record.status === 'RETURNED')
    return NextResponse.json({ error: 'Already returned' }, { status: 400 })

  const [updated] = await prisma.$transaction([
    prisma.borrowRecord.update({
      where: { id: params.id },
      data: { returnDate: new Date(), status: 'RETURNED' },
      include: { user: true, book: true },
    }),
    prisma.book.update({
      where: { id: record.bookId },
      data: { availableCopies: { increment: 1 } },
    }),
  ])

  return NextResponse.json(updated)
}
