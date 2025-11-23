# CollageCal

Turn your photos into a beautiful, printable wall calendar in minutes. Perfect for gifting or organizing your year in style.

## Features

- 📸 **Easy Photo Upload** - Drag and drop your favorite photos
- 🎨 **Customizable Themes** - Choose from multiple design themes
- 📅 **Event Management** - Add important dates and holidays
- 🖨️ **Print-Ready Export** - Download high-resolution PDFs ready for printing at Walgreens or any print service

## Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd collagecal
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── builder/          # Builder step components
│   ├── calendar/         # Calendar preview component
│   └── ui/               # Reusable UI components
├── constants/            # App constants (themes, months, etc.)
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
├── App.tsx               # Root app component with error boundary
├── CollageCalApp.tsx     # Main app logic
├── main.tsx              # Entry point
└── index.css             # Global styles
```

## Usage

1. **Upload Photos** - Click the upload area to add photos (currently uses mock data)
2. **Customize Design** - Choose a theme and adjust layout settings
3. **Add Events** - Add important dates and holidays to your calendar
4. **Review & Export** - Preview all 12 months and download your calendar

## Future Enhancements

- Real file upload functionality
- PDF generation using jsPDF/html2canvas
- Backend integration for saving calendars
- User accounts and calendar history
- More theme options and customization

## License

MIT

