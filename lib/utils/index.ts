export function addWeekdays(date: Date, days: number): Date {
  let d = new Date(date)
  let added = 0
  while (added < days) {
    d.setDate(d.getDate() + 1)
    const dow = d.getDay()
    if (dow !== 0 && dow !== 6) added++
  }
  return d
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function isOverdue(dueDate: Date | string, returnDate?: Date | string | null): boolean {
  if (returnDate) return false
  return new Date() > new Date(dueDate)
}

export function getDaysLeft(dueDate: Date | string): number {
  const diff = new Date(dueDate).getTime() - new Date().getTime()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    English: '#4F46E5',
    Filipino: '#059669',
    Mathematics: '#D97706',
    Science: '#0891B2',
    'Social Studies': '#DC2626',
    Reference: '#7C3AED',
    Arts: '#EC4899',
    Music: '#F59E0B',
    'Health & PE': '#10B981',
    'Values Education': '#6366F1',
  }
  return colors[category] || '#6B7280'
}
