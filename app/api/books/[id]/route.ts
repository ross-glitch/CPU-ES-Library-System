import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const book = await prisma.book.update({
    where: { id: params.id },
    data: {
      title: body.title,
      author: body.author,
      isbn: body.isbn || null,
      barcode: body.barcode || null,
      category: body.category,
      gradeLevel: body.gradeLevel || null,
      totalCopies: parseInt(body.totalCopies) || 1,
      coverColor: body.coverColor || '#4F46E5',
      description: body.description || null,
      publisher: body.publisher || null,
      publishYear: body.publishYear ? parseInt(body.publishYear) : null,
    },
  })
  return NextResponse.json(book)
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== 'ADMIN')
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await prisma.book.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
