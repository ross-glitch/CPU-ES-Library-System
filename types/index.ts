export type Role = 'ADMIN' | 'STUDENT'
export type BorrowStatus = 'BORROWED' | 'RETURNED' | 'OVERDUE'

export interface User {
  id: string
  name: string
  studentId?: string | null
  email: string
  role: Role
  grade?: string | null
  section?: string | null
  avatar?: string | null
  createdAt: Date
}

export interface Book {
  id: string
  title: string
  author: string
  isbn?: string | null
  barcode?: string | null
  category: string
  gradeLevel?: string | null
  totalCopies: number
  availableCopies: number
  coverColor?: string | null
  description?: string | null
  publisher?: string | null
  publishYear?: number | null
  createdAt: Date
}

export interface BorrowRecord {
  id: string
  userId: string
  bookId: string
  borrowDate: Date
  dueDate: Date
  returnDate?: Date | null
  status: BorrowStatus
  user: User
  book: Book
  createdAt: Date
}

export interface DashboardStats {
  totalBooks: number
  totalStudents: number
  activeLoans: number
  overdueLoans: number
  returnedToday: number
  borrowedToday: number
  recentActivity: BorrowRecord[]
  categoryStats: { category: string; count: number }[]
}
