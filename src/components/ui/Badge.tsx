import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: 'indigo' | 'pink' | 'green' | 'gray'
}

export default function Badge({ children, color = 'indigo' }: BadgeProps) {
  const colors = {
    indigo: "bg-indigo-100 text-indigo-700",
    pink: "bg-pink-100 text-pink-700",
    green: "bg-green-100 text-green-700",
    gray: "bg-gray-100 text-gray-600"
  }
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  )
}

