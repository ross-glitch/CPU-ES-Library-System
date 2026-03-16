import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const now = new Date()
  const todayStart = new Date(now.setHours(0, 0, 0, 0))
  const todayEnd = new Date(now.setHours(23, 59, 59, 999))

  // Auto-mark overdue
  await prisma.borrowRecord.updateMany({
    where: { status: 'BORROWED', dueDate: { lt: new Date() } },
    data: { status: 'OVERDUE' },
  })

  const [totalBooks, totalStudents, activeLoans, overdueLoans, returnedToday, borrowedToday, recentActivity, categoryStats] =
    await Promise.all([
      prisma.book.count(),
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.borrowRecord.count({ where: { status: 'BORROWED' } }),
      prisma.borrowRecord.count({ where: { status: 'OVERDUE' } }),
      prisma.borrowRecord.count({
        where: { returnDate: { gte: todayStart, lte: todayEnd } },
      }),
      prisma.borrowRecord.count({
        where: { borrowDate: { gte: todayStart, lte: todayEnd } },
      }),
      prisma.borrowRecord.findMany({
        take: 8,
        orderBy: { createdAt: 'desc' },
        include: { user: true, book: true },
      }),
      prisma.book.groupBy({
        by: ['category'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
      }),
    ])

  return NextResponse.json({
    totalBooks,
    totalStudents,
    activeLoans,
    overdueLoans,
    returnedToday,
    borrowedToday,
    recentActivity,
    categoryStats: categoryStats.map((c) => ({ category: c.category, count: c._count.id })),
  })
}
