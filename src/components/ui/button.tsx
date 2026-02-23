'use client'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
}

export default function Button({ children, onClick, variant = 'primary' }: ButtonProps) {
  const styles = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white'
  }
  
  return (
    <button 
      onClick={onClick}
      className={`${styles[variant]} px-4 py-2 rounded-lg transition`}
    >
      {children}
    </button>
  )
}