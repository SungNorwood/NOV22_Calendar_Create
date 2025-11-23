import { Upload, Image as ImageIcon, Info, Heart, Trash2 } from 'lucide-react'
import Button from '../ui/Button'
import type { Photo } from '../../types'

interface Step1UploadProps {
  photos: Photo[]
  onUpload: () => void
  onClearAll: () => void
}

export default function Step1Upload({ photos, onUpload, onClearAll }: Step1UploadProps) {
  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-6">
      <div className="md:w-1/3 flex flex-col gap-4">
        <div 
          onClick={onUpload}
          className="flex-1 min-h-[200px] border-2 border-dashed border-gray-300 hover:border-indigo-500 hover:bg-indigo-50 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors group bg-white"
        >
          <div className="w-16 h-16 bg-gray-50 group-hover:bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-gray-400 group-hover:text-indigo-600 transition-colors">
            <Upload size={28} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Upload Photos</h3>
          <p className="text-sm text-gray-500 mt-1">JPG or PNG • Max 10MB</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl flex gap-3 text-blue-800 text-sm">
          <Info className="flex-shrink-0" size={18} />
          <p>Tip: We recommend 25-30 photos for a full 12-month calendar.</p>
        </div>
      </div>

      <div className="md:w-2/3 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-gray-900">Gallery ({photos.length} photos)</h3>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClearAll}>Clear all</Button>
            <Button variant="secondary">Auto-select Best</Button>
          </div>
        </div>

        {photos.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-gray-400">
            <ImageIcon size={48} className="mb-4 opacity-20" />
            <p>No photos yet. Start uploading!</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
            {photos.map((photo, i) => (
              <div key={photo.id} className="group relative aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-move">
                <img src={photo.url} alt={`Uploaded photo ${i + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-1.5 bg-white/20 hover:bg-white rounded-full text-white hover:text-red-500 backdrop-blur-sm" aria-label="Favorite">
                    <Heart size={14} />
                  </button>
                  <button className="p-1.5 bg-white/20 hover:bg-white rounded-full text-white hover:text-gray-900 backdrop-blur-sm" aria-label="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="absolute top-1 right-1">
                  <div className="w-5 h-5 bg-indigo-500 text-white text-[10px] flex items-center justify-center rounded-full shadow-sm">{i + 1}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

