import { useState } from 'react'
import { Calendar as CalendarIcon, Check, Play, Upload, Layout, Download, Printer, Menu, X } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { MOCK_PHOTOS } from '../../constants'

interface LandingPageProps {
  onStart: () => void
  onViewChange?: (view: 'pricing') => void
}

export default function LandingPage({ onStart, onViewChange }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden font-sans">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <CalendarIcon className="text-indigo-500" /> CollageCal
        </div>
        <div className="hidden md:flex gap-8 text-sm text-gray-300 font-medium">
          <a href="#" className="hover:text-white transition">How it works</a>
          <button
            type="button"
            onClick={() => onViewChange?.('pricing')}
            className="hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
          >
            Pricing
          </button>
          <a href="#" className="hover:text-white transition">FAQ</a>
        </div>
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Button variant="ghost" className="text-gray-300 hidden sm:inline-flex">Log in</Button>
          <Button onClick={onStart}>Create Calendar</Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0f1629] border-t border-gray-800 px-6 py-4">
          <div className="flex flex-col gap-4">
            <a href="#" className="text-gray-300 hover:text-white transition">How it works</a>
            <button
              type="button"
              onClick={() => {
                onViewChange?.('pricing')
                setMobileMenuOpen(false)
              }}
              className="text-left text-gray-300 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset rounded"
            >
              Pricing
            </button>
            <a href="#" className="text-gray-300 hover:text-white transition">FAQ</a>
          </div>
        </div>
      )}

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <Badge color="indigo">New for 2026</Badge>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Turn your photos into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">wall calendar</span>.
          </h1>
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            Create a premium, printable calendar in minutes. Perfect for gifting or organizing your year in style.
          </p>
          
          <ul className="space-y-3 text-gray-300">
            {['Drag & drop your favorite photos', 'Customize layout & holidays', 'Download print-ready PDF'].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <Check size={14} />
                </div>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button onClick={onStart} className="px-8 py-4 text-lg">Start Designing</Button>
            <Button variant="secondary" className="px-8 py-4 text-lg bg-gray-800 border-gray-700 text-white hover:bg-gray-700 hover:text-white">
              <Play size={18} className="mr-2" /> Watch Demo
            </Button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative isolate">
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full blur-3xl opacity-20 -z-10"></div>
          <div className="relative bg-[#F9FAFB] rounded-2xl p-2 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="bg-white rounded-xl overflow-hidden shadow-inner aspect-[8.5/11]">
              <div className="h-1/2 bg-gray-100 p-2 grid grid-cols-3 gap-1">
                <img src={MOCK_PHOTOS[0].url} alt="Calendar preview 1" className="w-full h-full object-cover rounded-tl-lg" />
                <img src={MOCK_PHOTOS[1].url} alt="Calendar preview 2" className="w-full h-full object-cover" />
                <img src={MOCK_PHOTOS[5].url} alt="Calendar preview 3" className="w-full h-full object-cover rounded-tr-lg" />
              </div>
              <div className="h-1/2 p-6">
                <div className="h-4 w-32 bg-gray-900 rounded mb-4"></div>
                <div className="grid grid-cols-7 gap-2">
                  {[...Array(35)].map((_,i) => <div key={i} className="aspect-square bg-gray-100 rounded-sm"></div>)}
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Cards */}
          <div className="absolute -bottom-8 -left-8 bg-white p-3 rounded-xl shadow-xl animate-bounce-slow hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Printer size={20} />
              </div>
              <div>
                <p className="text-gray-900 font-bold text-sm">Walgreens Ready</p>
                <p className="text-gray-500 text-xs">Standard sizes</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="bg-[#0f1629] py-24 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Upload, title: 'Easy Upload', desc: 'Drag and drop from your computer or phone.' },
              { icon: Layout, title: 'Smart Layouts', desc: 'Auto-fill collages that look professionally designed.' },
              { icon: Download, title: 'Instant Download', desc: 'Get a high-res PDF instantly. No shipping times.' }
            ].map((f, i) => (
              <div key={i} className="bg-[#1a2236] p-8 rounded-2xl border border-gray-800">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400 mb-6">
                  <f.icon />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12 text-center text-gray-500 text-sm">
        <p>© 2025 CollageCal. Not affiliated with Walgreens.</p>
      </footer>
    </div>
  )
}

