export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const formatDateUrdu = (date: Date): string => {
  const d = new Date(date)
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`
}

export const isOverdue = (dueDate: Date): boolean => {
  return new Date(dueDate) < new Date()
}

export const daysRemaining = (dueDate: Date): number => {
  const diff = new Date(dueDate).getTime() - new Date().getTime()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}