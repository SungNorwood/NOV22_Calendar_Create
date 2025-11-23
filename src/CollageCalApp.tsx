import { useState } from 'react'
import type { Photo, CalendarEvent, Theme, LayoutSettings } from './types'
import { THEMES, MOCK_PHOTOS } from './constants'
import LandingPage from './components/builder/LandingPage'
import PricingPage from './components/PricingPage'
import BuilderShell from './components/builder/BuilderShell'
import Step1Upload from './components/builder/Step1Upload'
import Step2Design from './components/builder/Step2Design'
import Step3Dates from './components/builder/Step3Dates'
import Step4Review from './components/builder/Step4Review'

type View = 'landing' | 'builder' | 'pricing'

export default function CollageCalApp() {
  const [view, setView] = useState<View>('landing')
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [uploadedPhotos, setUploadedPhotos] = useState<Photo[]>([])
  const [events, setEvents] = useState<CalendarEvent[]>([])
  
  // Design State
  const [activeTheme, setActiveTheme] = useState<Theme>(THEMES[0])
  const [layoutSettings, setLayoutSettings] = useState<LayoutSettings>({
    size: '8.5x11',
    collageStyle: 'grid',
    radius: 8,
    spacing: 4,
    filter: 'none',
    showGuides: false,
    holidays: true,
  })

  // Current Preview State
  const [activeMonth, setActiveMonth] = useState(0)

  // Handlers
  const handleStart = () => setView('builder')
  const handleViewChange = (newView: View) => setView(newView)
  
  const handleUpload = () => {
    // Simulating batch upload
    const newPhotos = [...uploadedPhotos, ...MOCK_PHOTOS.map(p => ({...p, id: Date.now() + Math.random()}))]
    setUploadedPhotos(newPhotos)
  }

  const handleAddEvent = (day: number, title: string, color = 'bg-pink-500') => {
    setEvents([...events, { month: activeMonth, day, title, color }])
  }

  const handleRemoveEvent = (index: number) => {
    const monthEvents = events.filter(e => e.month === activeMonth)
    const eventToRemove = monthEvents[index]
    if (eventToRemove) {
      // Find the index in the full events array
      const fullIndex = events.findIndex(e => 
        e.month === eventToRemove.month && 
        e.day === eventToRemove.day && 
        e.title === eventToRemove.title &&
        e.color === eventToRemove.color
      )
      if (fullIndex !== -1) {
        setEvents(events.filter((_, i) => i !== fullIndex))
      }
    }
  }

  if (view === 'landing') {
    return <LandingPage onStart={handleStart} onViewChange={handleViewChange} />
  }

  if (view === 'pricing') {
    return <PricingPage onStart={handleStart} onViewChange={handleViewChange} />
  }

  return (
    <BuilderShell 
      step={step} 
      onStepChange={setStep}
      onViewChange={() => setView('landing')}
    >
      {step === 1 && (
        <Step1Upload 
          photos={uploadedPhotos}
          onUpload={handleUpload}
          onClearAll={() => setUploadedPhotos([])}
        />
      )}
      {step === 2 && (
        <Step2Design
          theme={activeTheme}
          layoutSettings={layoutSettings}
          activeMonth={activeMonth}
          photos={uploadedPhotos}
          events={events}
          onThemeChange={setActiveTheme}
          onLayoutChange={setLayoutSettings}
          onMonthChange={setActiveMonth}
        />
      )}
      {step === 3 && (
        <Step3Dates
          activeMonth={activeMonth}
          events={events}
          photos={uploadedPhotos}
          theme={activeTheme}
          layoutSettings={layoutSettings}
          onAddEvent={handleAddEvent}
          onRemoveEvent={handleRemoveEvent}
        />
      )}
      {step === 4 && (
        <Step4Review
          photos={uploadedPhotos}
          events={events}
          theme={activeTheme}
          layoutSettings={layoutSettings}
        />
      )}
    </BuilderShell>
  )
}

