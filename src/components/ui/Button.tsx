import { ButtonHTMLAttributes, ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon' | 'outline'
  icon?: LucideIcon
  children?: ReactNode
}

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon: Icon, 
  disabled,
  ...props 
}: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
  
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30 rounded-full px-6 py-2.5",
    secondary: "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-sm rounded-lg px-4 py-2",
    ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 rounded-lg px-4 py-2",
    icon: "p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700",
    outline: "border-2 border-indigo-500 text-indigo-400 hover:bg-indigo-500/10 rounded-full px-6 py-2.5"
  }

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`} 
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon size={18} className={children ? 'mr-2' : ''} />}
      {children}
    </button>
  )
}

