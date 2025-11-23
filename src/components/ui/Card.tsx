import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  active?: boolean
}

export default function Card({ children, className = '', active = false }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl transition-all duration-300 ${active ? 'ring-2 ring-indigo-500 shadow-xl' : 'shadow-sm border border-gray-100 hover:shadow-md'} ${className}`}>
      {children}
    </div>
  )
}

