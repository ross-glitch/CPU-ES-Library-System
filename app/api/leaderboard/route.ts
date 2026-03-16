import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)

  const records = await prisma.borrowRecord.groupBy({
    by: ['userId'],
    where: {
      borrowDate: { gte: monthStart, lte: monthEnd },
    },
    _count: { id: true },
    orderBy: { _count: { id: 'desc' } },
    take: 10,
  })

  const users = await prisma.user.findMany({
    where: { id: { in: records.map((r) => r.userId) } },
  })

  const leaderboard = records.map((r, i) => {
    const user = users.find((u) => u.id === r.userId)
    return {
      rank: i + 1,
      user,
      booksRead: r._count.id,
    }
  })

  return NextResponse.json(leaderboard)
}
