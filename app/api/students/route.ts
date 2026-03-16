import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import bcrypt from 'bcryptjs'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const search = searchParams.get('search') || ''

  const students = await prisma.user.findMany({
    where: {
      role: 'STUDENT',
      ...(search ? {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { studentId: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      } : {}),
    },
    include: {
      borrowRecords: {
        where: { status: { in: ['BORROWED', 'OVERDUE'] } },
      },
    },
    orderBy: { name: 'asc' },
  })

  return NextResponse.json(students)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const hashedPassword = await bcrypt.hash(body.password || 'student123', 10)

  const student = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      studentId: body.studentId || null,
      password: hashedPassword,
      role: 'STUDENT',
      grade: body.grade || null,
      section: body.section || null,
    },
  })

  return NextResponse.json(student)
}
