import { ReactNode } from 'react'
import { Upload, Layout, Calendar as CalendarIcon, Check, ChevronRight, ArrowLeft, Settings } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

interface BuilderShellProps {
  step: 1 | 2 | 3 | 4
  onStepChange: (step: 1 | 2 | 3 | 4) => void
  onViewChange: () => void
  children: ReactNode
}

export default function BuilderShell({ step, onStepChange, onViewChange, children }: BuilderShellProps) {
  const steps = [
    { id: 1 as const, label: 'Photos', icon: Upload },
    { id: 2 as const, label: 'Design', icon: Layout },
    { id: 3 as const, label: 'Dates', icon: CalendarIcon },
    { id: 4 as const, label: 'Review', icon: Check }
  ]

  return (
    <div className="h-screen flex flex-col bg-[#F3F4F6] text-gray-900 font-sans overflow-hidden">
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-20 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onViewChange} className="text-gray-400 hover:text-gray-700 transition-colors" aria-label="Back to landing">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-bold text-lg tracking-tight">Untitled Calendar 2026</h1>
          <Badge color="gray">Draft</Badge>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 hidden sm:inline">Last saved just now</span>
          <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block"></div>
          <Button variant="ghost" className="p-2">
            <Settings size={20} />
          </Button>
          <Button variant="primary" className="px-4 py-1.5 text-sm" onClick={() => onStepChange(4)}>Preview</Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Stepper (Desktop) */}
        <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex z-10">
          <nav className="flex-1 p-4 space-y-2">
            {steps.map((s) => (
              <button
                key={s.id}
                onClick={() => onStepChange(s.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${step === s.id ? 'bg-[#0B1120] text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <s.icon size={20} className={step === s.id ? 'text-indigo-400' : ''} />
                <span className="font-medium hidden lg:inline">{s.label}</span>
                {step > s.id && <Check size={16} className="ml-auto text-green-500 hidden lg:block" />}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-gray-100 hidden lg:block">
            <div className="bg-indigo-50 rounded-xl p-4">
              <p className="text-xs font-bold text-indigo-900 uppercase mb-1">Status</p>
              <div className="w-full bg-indigo-200 rounded-full h-1.5 mb-2">
                <div className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${step * 25}%` }}></div>
              </div>
              <p className="text-xs text-indigo-700">{step} of 4 steps completed</p>
            </div>
          </div>
        </aside>

        {/* Mobile Stepper (Top) */}
        <div className="md:hidden w-full bg-white border-b border-gray-200 flex justify-between px-4 py-3 overflow-x-auto absolute top-0 left-0 right-0 z-30 mt-16">
          {[1, 2, 3, 4].map(s => (
            <button 
              key={s} 
              onClick={() => onStepChange(s as 1 | 2 | 3 | 4)}
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === s ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Main Workspace */}
        <main className="flex-1 overflow-hidden relative pt-14 md:pt-0">
          {children}
        </main>
      </div>
      
      {/* Bottom Bar */}
      <footer className="h-16 bg-white border-t border-gray-200 flex items-center justify-between px-6 z-20 flex-shrink-0">
        <Button variant="ghost" onClick={() => onStepChange(Math.max(1, step - 1) as 1 | 2 | 3 | 4)} disabled={step === 1}>
          Back
        </Button>
        <div className="hidden sm:flex flex-col items-center">
          <span className="text-sm font-medium text-gray-900">8.5x11 Portrait · Jan 2026 Start</span>
        </div>
        <Button 
          className="px-6" 
          onClick={() => onStepChange(Math.min(4, step + 1) as 1 | 2 | 3 | 4)} 
          disabled={step === 4}
        >
          {step === 4 ? 'Finish' : 'Next Step'} <ChevronRight size={16} className="ml-1" />
        </Button>
      </footer>
    </div>
  )
}

