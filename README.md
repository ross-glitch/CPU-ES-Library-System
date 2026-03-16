# 📚 CPU Library Borrowing System

A fully functional, production-ready library management system for **Central Philippine University Elementary School**. Built for Student Assistants and young readers alike.

---

## ✨ Features

### For Student Assistants (Admin)
- **📊 Dashboard** — Live stats: total books, students, active loans, overdue count, today's activity
- **📚 Book Catalog** — Add, edit, delete books with colorful covers; search & filter by category/grade
- **📤 Borrow Book** — 3-step guided workflow: pick student → pick book → confirm
- **📥 Return Book** — Search and return with one click; auto-detects overdue
- **👦 Students** — Add and manage student accounts with grade/section
- **📋 Records** — Full borrowing history filterable by status
- **🏆 Leaderboard** — Monthly top readers with animated podium
- **📂 Import Books** — Upload Excel/CSV catalog in bulk

### For Students
- **🏠 Dashboard** — Personal reading progress, achievement badges, due date alerts
- **📚 Browse Books** — Visual book catalog with availability
- **📋 My History** — Personal borrowing records
- **🏆 Leaderboard** — See their rank vs classmates

### Smart Features
- Auto-calculates due dates (7 **weekdays**, skips weekends)
- Auto-marks overdue records on every request
- Fun achievement badges for kids (Super Reader, Book Worm, Library Hero)
- Color-coded book covers
- Real-time search across all pages

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | TailwindCSS + Custom CPU Gold/Navy Theme |
| Font | Nunito (kid-friendly) + Playfair Display |
| Backend | Next.js API Routes |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Auth | NextAuth.js (JWT) |
| Excel Import | SheetJS (xlsx) |
| Icons | Lucide React |

---

## 🚀 Setup Instructions

### 1. Extract & install dependencies

```bash
cd cpu-library-system
npm install
```

### 2. Environment variables

Your `.env` file is already included with Supabase credentials:

```
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXTAUTH_SECRET="cpu-library-secret-2024-supabase"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Set up the database

```bash
# Push schema to Supabase
npm run db:push

# Seed with sample data (10 books + 5 students)
npm run db:seed
```

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Login Credentials (after seeding)

| Role | Email | Password |
|---|---|---|
| Student Assistant (Admin) | admin@cpu.edu.ph | admin123 |
| Student | maria@cpu.edu.ph | student123 |

---

## 📂 Importing Books from Excel

1. Go to **Import Books** in the sidebar
2. Download the CSV template
3. Fill in your book catalog (only title, author, category are required)
4. Upload the file and click **Import All Books**

### Excel Column Format

| Column | Required | Example |
|---|---|---|
| title | ✅ Yes | The Magic of Reading |
| author | ✅ Yes | Emma Wise |
| category | ✅ Yes | English |
| gradeLevel | No | Grade 1-2 |
| totalCopies | No | 5 |
| isbn | No | 978-0001 |
| barcode | No | CPU-0001 |
| publisher | No | Bright Minds |
| publishYear | No | 2023 |
| description | No | Short description |

**Category options:** English, Filipino, Mathematics, Science, Social Studies, Reference, Arts, Music, Health & PE, Values Education

---

## 📁 Project Structure

```
cpu-library-system/
├── app/
│   ├── (app)/              # Protected pages (sidebar layout)
│   │   ├── dashboard/      # Admin + Student dashboard
│   │   ├── books/          # Book catalog with add/edit/delete
│   │   ├── borrow/         # 3-step borrow workflow
│   │   ├── return/         # Return book search
│   │   ├── students/       # Student management
│   │   ├── records/        # Borrow records with filters
│   │   ├── leaderboard/    # Monthly reading leaderboard
│   │   └── import/         # Excel/CSV book importer
│   ├── (auth)/login/       # Login page
│   └── api/                # API routes (books, borrow, return, etc.)
├── components/
│   ├── dashboard/          # DashboardAdmin + DashboardStudent
│   ├── sidebar/            # Sidebar navigation
│   ├── navbar/             # Top navbar
│   └── providers/          # NextAuth session provider
├── lib/
│   ├── auth/               # NextAuth config
│   ├── prisma/             # Prisma client
│   └── utils/              # Date helpers, colors
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Sample data
└── types/                  # TypeScript types
```

---

## 🌐 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Set these environment variables in Vercel dashboard:
- `DATABASE_URL`
- `DIRECT_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL` (your production URL)

---

## 📊 Database Schema

```
Users          → id, name, studentId, email, password, role, grade, section
Books          → id, title, author, isbn, barcode, category, gradeLevel, totalCopies, availableCopies, coverColor
BorrowRecords  → id, userId, bookId, borrowDate, dueDate, returnDate, status
```

---

Built with ❤️ for Central Philippine University
