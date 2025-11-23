import { useState } from 'react'
import { CheckCircle, Printer } from 'lucide-react'
import type { Theme, LayoutSettings, Photo, CalendarEvent } from '../../types'
import { MONTHS } from '../../constants'
import CalendarPagePreview from '../calendar/CalendarPagePreview'
import Button from '../ui/Button'
import { exportCalendar } from '../../lib/exportCalendar'

interface Step4ReviewProps {
  photos: Photo[]
  events: CalendarEvent[]
  theme: Theme
  layoutSettings: LayoutSettings
}

export default function Step4Review({ photos, events, theme, layoutSettings }: Step4ReviewProps) {
  const [downloading, setDownloading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleDownload = async () => {
    setDownloading(true)
    try {
      await exportCalendar({ photos, events, theme, layoutSettings })
      setSuccess(true)
    } catch (error) {
      console.error('Export failed:', error)
      setDownloading(false)
    }
  }

  if (success) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Your calendar is ready!</h2>
        <p className="text-gray-500 max-w-md mb-8">The high-resolution PDF has been downloaded. You can now upload this file to Walgreens Photo or any other print service.</p>
        
        <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-md w-full mb-8 text-left shadow-sm">
          <h4 className="font-semibold mb-3 flex items-center gap-2"><Printer size={16} /> How to print:</h4>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
            <li>Go to Walgreens Photo &gt; Calendars.</li>
            <li>Select "Upload your own design" or "Full Page".</li>
            <li>Upload the PDF you just downloaded.</li>
            <li>Pick up same-day at your local store!</li>
          </ol>
        </div>
        
        <Button onClick={() => window.location.reload()}>Start New Calendar</Button>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-6">
      {/* Preview Grid */}
      <div className="flex-1 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 ml-2">Review all 12 Months</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
          {MONTHS.map((m, i) => (
            <div key={m} className="space-y-2">
              <p className="text-sm font-medium text-gray-500 pl-1">{m}</p>
              <div className="aspect-[8.5/11] w-full bg-white shadow rounded-lg overflow-hidden border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                <CalendarPagePreview 
                  theme={theme} 
                  layout={{...layoutSettings, showGuides: false}} 
                  monthIndex={i}
                  events={events}
                  photos={photos} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export Sidebar */}
      <div className="md:w-80 bg-white rounded-2xl border border-gray-200 shadow-xl p-6 flex flex-col h-fit sticky top-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Export Settings</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-3 p-3 border border-indigo-200 bg-indigo-50 rounded-lg cursor-pointer">
                <input type="radio" name="fmt" defaultChecked className="text-indigo-600 focus:ring-indigo-500" />
                <div>
                  <span className="block text-sm font-medium text-indigo-900">PDF Bundle</span>
                  <span className="block text-xs text-indigo-700">Best for printing</span>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="fmt" className="text-indigo-600 focus:ring-indigo-500" />
                <div>
                  <span className="block text-sm font-medium text-gray-900">JPEG Images</span>
                  <span className="block text-xs text-gray-500">Zip file of 12 images</span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Size</span>
              <span className="font-medium text-gray-900">8.5" x 11"</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Photos</span>
              <span className="font-medium text-gray-900">{photos.length}</span>
            </div>
            <div className="flex justify-between text-sm mb-4">
              <span className="text-gray-500">Resolution</span>
              <span className="font-medium text-gray-900">300 DPI</span>
            </div>
          </div>

          <Button 
            className={`w-full py-3 text-lg shadow-xl shadow-indigo-200 ${downloading ? 'opacity-75 cursor-wait' : ''}`}
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading ? 'Preparing PDF...' : 'Download Calendar'}
          </Button>
          
          <p className="text-xs text-gray-400 text-center">
            By downloading, you agree to our Terms of Service.
          </p>
        </div>
      </div>
    </div>
  )
}

