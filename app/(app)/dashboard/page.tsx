import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { DashboardAdmin } from '@/components/dashboard/DashboardAdmin'
import { DashboardStudent } from '@/components/dashboard/DashboardStudent'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)!

  if (session?.user.role === 'ADMIN') {
    // Auto-mark overdue
    await prisma.borrowRecord.updateMany({
      where: { status: 'BORROWED', dueDate: { lt: new Date() } },
      data: { status: 'OVERDUE' },
    })

    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    const [totalBooks, totalStudents, activeLoans, overdueLoans, returnedToday, borrowedToday, recentActivity, categoryStats] =
      await Promise.all([
        prisma.book.count(),
        prisma.user.count({ where: { role: 'STUDENT' } }),
        prisma.borrowRecord.count({ where: { status: 'BORROWED' } }),
        prisma.borrowRecord.count({ where: { status: 'OVERDUE' } }),
        prisma.borrowRecord.count({ where: { returnDate: { gte: todayStart } } }),
        prisma.borrowRecord.count({ where: { borrowDate: { gte: todayStart } } }),
        prisma.borrowRecord.findMany({
          take: 8,
          orderBy: { createdAt: 'desc' },
          include: { user: true, book: true },
        }),
        prisma.book.groupBy({
          by: ['category'],
          _count: { id: true },
          orderBy: { _count: { id: 'desc' } },
          take: 6,
        }),
      ])

    return (
      <DashboardAdmin
        stats={{ totalBooks, totalStudents, activeLoans, overdueLoans, returnedToday, borrowedToday }}
        recentActivity={JSON.parse(JSON.stringify(recentActivity))}
        categoryStats={categoryStats.map(c => ({ category: c.category, count: c._count.id }))}
        userName={session.user.name}
      />
    )
  }

  // Student dashboard
  const [myRecords, totalBorrowed] = await Promise.all([
    prisma.borrowRecord.findMany({
      where: { userId: session!.user.id, status: { in: ['BORROWED', 'OVERDUE'] } },
      include: { book: true },
      orderBy: { dueDate: 'asc' },
    }),
    prisma.borrowRecord.count({ where: { userId: session!.user.id, status: 'RETURNED' } }),
  ])

  return (
    <DashboardStudent
      user={JSON.parse(JSON.stringify(session!.user))}
      activeBooks={JSON.parse(JSON.stringify(myRecords))}
      totalBorrowed={totalBorrowed}
    />
  )
}
