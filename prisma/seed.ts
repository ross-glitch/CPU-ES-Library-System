import { PrismaClient, Role, BorrowStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

function addWeekdays(date: Date, days: number): Date {
  let d = new Date(date)
  let added = 0
  while (added < days) {
    d.setDate(d.getDate() + 1)
    const dow = d.getDay()
    if (dow !== 0 && dow !== 6) added++
  }
  return d
}

async function main() {
  await prisma.borrowRecord.deleteMany()
  await prisma.book.deleteMany()
  await prisma.user.deleteMany()

  const adminPass = await bcrypt.hash('admin123', 10)
  const studentPass = await bcrypt.hash('student123', 10)

  const admin = await prisma.user.create({
    data: {
      name: 'Student Assistant',
      email: 'admin@cpu.edu.ph',
      password: adminPass,
      role: Role.ADMIN,
    },
  })

  const students = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Maria Santos',
        email: 'maria@cpu.edu.ph',
        studentId: '2024-00001',
        password: studentPass,
        role: Role.STUDENT,
        grade: 'Grade 4',
        section: 'Mabini',
      },
    }),
    prisma.user.create({
      data: {
        name: 'Juan dela Cruz',
        email: 'juan@cpu.edu.ph',
        studentId: '2024-00002',
        password: studentPass,
        role: Role.STUDENT,
        grade: 'Grade 5',
        section: 'Rizal',
      },
    }),
    prisma.user.create({
      data: {
        name: 'Ana Reyes',
        email: 'ana@cpu.edu.ph',
        studentId: '2024-00003',
        password: studentPass,
        role: Role.STUDENT,
        grade: 'Grade 3',
        section: 'Bonifacio',
      },
    }),
    prisma.user.create({
      data: {
        name: 'Carlos Mendoza',
        email: 'carlos@cpu.edu.ph',
        studentId: '2024-00004',
        password: studentPass,
        role: Role.STUDENT,
        grade: 'Grade 6',
        section: 'Aguinaldo',
      },
    }),
    prisma.user.create({
      data: {
        name: 'Sofia Garcia',
        email: 'sofia@cpu.edu.ph',
        studentId: '2024-00005',
        password: studentPass,
        role: Role.STUDENT,
        grade: 'Grade 2',
        section: 'Luna',
      },
    }),
  ])

  const books = await Promise.all([
    prisma.book.create({
      data: {
        title: 'The Magic of Reading',
        author: 'Emma Wise',
        isbn: '978-0001',
        barcode: 'CPU-0001',
        category: 'English',
        gradeLevel: 'Grade 1-2',
        totalCopies: 5,
        availableCopies: 4,
        coverColor: '#4F46E5',
        publisher: 'Bright Minds Press',
        publishYear: 2022,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Kwento ni Manny',
        author: 'Lourdes Reyes',
        isbn: '978-0002',
        barcode: 'CPU-0002',
        category: 'Filipino',
        gradeLevel: 'Grade 3-4',
        totalCopies: 3,
        availableCopies: 3,
        coverColor: '#059669',
        publisher: 'Adarna House',
        publishYear: 2021,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Fun with Numbers',
        author: 'Roberto Cruz',
        isbn: '978-0003',
        barcode: 'CPU-0003',
        category: 'Mathematics',
        gradeLevel: 'Grade 1-3',
        totalCopies: 4,
        availableCopies: 4,
        coverColor: '#D97706',
        publisher: 'Math World PH',
        publishYear: 2023,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Animals of the Philippines',
        author: 'Clara Bautista',
        isbn: '978-0004',
        barcode: 'CPU-0004',
        category: 'Science',
        gradeLevel: 'Grade 2-4',
        totalCopies: 6,
        availableCopies: 5,
        coverColor: '#0891B2',
        publisher: 'Nature Kids PH',
        publishYear: 2022,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Bayani ng Pilipinas',
        author: 'Pedro Macaraeg',
        isbn: '978-0005',
        barcode: 'CPU-0005',
        category: 'Social Studies',
        gradeLevel: 'Grade 4-6',
        totalCopies: 4,
        availableCopies: 3,
        coverColor: '#DC2626',
        publisher: 'Hiyas Press',
        publishYear: 2020,
      },
    }),
    prisma.book.create({
      data: {
        title: 'My First Dictionary',
        author: 'Jean Villanueva',
        isbn: '978-0006',
        barcode: 'CPU-0006',
        category: 'Reference',
        gradeLevel: 'Grade 1-6',
        totalCopies: 8,
        availableCopies: 7,
        coverColor: '#7C3AED',
        publisher: 'Scholastic PH',
        publishYear: 2023,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Colors and Shapes',
        author: 'Mary Joy Tan',
        isbn: '978-0007',
        barcode: 'CPU-0007',
        category: 'Arts',
        gradeLevel: 'Grade 1-2',
        totalCopies: 3,
        availableCopies: 3,
        coverColor: '#EC4899',
        publisher: 'Creative Kids',
        publishYear: 2022,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Ang Munting Prinsesa',
        author: 'Virgilio Almario',
        isbn: '978-0008',
        barcode: 'CPU-0008',
        category: 'Filipino',
        gradeLevel: 'Grade 2-3',
        totalCopies: 5,
        availableCopies: 4,
        coverColor: '#F59E0B',
        publisher: 'Adarna House',
        publishYear: 2019,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Space and the Universe',
        author: 'Dr. Ramon Flores',
        isbn: '978-0009',
        barcode: 'CPU-0009',
        category: 'Science',
        gradeLevel: 'Grade 5-6',
        totalCopies: 4,
        availableCopies: 4,
        coverColor: '#1E3A8A',
        publisher: 'Star Science Press',
        publishYear: 2023,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Reading is Fun!',
        author: 'Susan Palma',
        isbn: '978-0010',
        barcode: 'CPU-0010',
        category: 'English',
        gradeLevel: 'Grade 1',
        totalCopies: 10,
        availableCopies: 9,
        coverColor: '#10B981',
        publisher: 'Rainbow Books',
        publishYear: 2023,
      },
    }),
  ])

  const now = new Date()
  await prisma.borrowRecord.create({
    data: {
      userId: students[0].id,
      bookId: books[0].id,
      borrowDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      dueDate: addWeekdays(new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000), 7),
      status: BorrowStatus.BORROWED,
    },
  })

  await prisma.borrowRecord.create({
    data: {
      userId: students[1].id,
      bookId: books[3].id,
      borrowDate: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      dueDate: addWeekdays(new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000), 7),
      status: BorrowStatus.OVERDUE,
    },
  })

  await prisma.borrowRecord.create({
    data: {
      userId: students[2].id,
      bookId: books[1].id,
      borrowDate: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000),
      dueDate: addWeekdays(new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000), 7),
      returnDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      status: BorrowStatus.RETURNED,
    },
  })

  await prisma.borrowRecord.create({
    data: {
      userId: students[3].id,
      bookId: books[4].id,
      borrowDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      dueDate: addWeekdays(new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), 7),
      status: BorrowStatus.BORROWED,
    },
  })

  await prisma.borrowRecord.create({
    data: {
      userId: students[0].id,
      bookId: books[2].id,
      borrowDate: new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000),
      dueDate: addWeekdays(new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000), 7),
      returnDate: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
      status: BorrowStatus.RETURNED,
    },
  })

  console.log('✅ Seed complete!')
  console.log('Admin: admin@cpu.edu.ph / admin123')
  console.log('Student: maria@cpu.edu.ph / student123')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
