import { useState } from 'react'
import { Calendar as CalendarIcon, CheckCircle, ChevronDown, Star, Sparkles, Zap, Check, X, Menu } from 'lucide-react'
import Button from './ui/Button'
import Badge from './ui/Badge'

interface PricingPageProps {
  onStart: () => void
  onViewChange?: (view: 'landing') => void
}

interface PlanTier {
  id: string
  name: string
  price: string
  priceSuffix?: string
  tagline: string
  features: string[]
  badge?: string
  buttonText: string
  buttonVariant: 'primary' | 'outline' | 'secondary'
  icon: typeof Star
  popular?: boolean
}

const planTiers: PlanTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    tagline: 'Design and explore.',
    features: [
      'Unlimited photo uploads (for design)',
      'Full access to layouts & themes',
      'Low-res preview exports with watermark'
    ],
    buttonText: 'Start for free',
    buttonVariant: 'outline',
    icon: Star
  },
  {
    id: 'creator',
    name: 'Creator',
    price: '$7',
    priceSuffix: ' per calendar',
    tagline: 'High-res, print-ready downloads.',
    features: [
      'High-resolution PDF & JPEG exports',
      'Up to 24-month calendars',
      'Custom events and birthdays',
      'No watermark, ready for Walgreens or any photo lab'
    ],
    badge: 'Most popular',
    buttonText: 'Get Creator',
    buttonVariant: 'primary',
    icon: Sparkles,
    popular: true
  },
  {
    id: 'studio',
    name: 'Studio',
    price: '$19',
    priceSuffix: ' per month',
    tagline: 'For photographers and small studios.',
    features: [
      'Unlimited calendars per month',
      'Brand logo & custom footer text',
      'Priority export rendering',
      'All Creator features included'
    ],
    buttonText: 'Contact us',
    buttonVariant: 'outline',
    icon: Zap
  }
]

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'Do I have to pay to use the designer?',
    answer: 'No! The CollageCal designer is completely free to use. You can upload photos, customize layouts, and preview your calendar without any cost. You only pay when you\'re ready to download a high-resolution, print-ready file.'
  },
  {
    question: 'How do I print at Walgreens?',
    answer: 'After purchasing a Creator or Studio plan, you\'ll receive a high-resolution PDF file. Simply upload this file to Walgreens Photo (or any photo lab) and select the standard calendar size (8.5" x 11" or 12" x 12"). The file is optimized for professional printing.'
  },
  {
    question: 'Is CollageCal affiliated with Walgreens?',
    answer: 'No, CollageCal is not affiliated with Walgreens. We create print-ready files that work with Walgreens and many other photo printing services. You can print your calendar at any lab that accepts PDF uploads.'
  },
  {
    question: 'What file format do I get?',
    answer: 'With the Creator and Studio plans, you receive both high-resolution PDF and JPEG files. The PDF is optimized for printing at standard photo lab sizes, while the JPEG is perfect for digital sharing or custom printing.'
  },
  {
    question: 'Can I make multiple calendars with one purchase?',
    answer: 'With the Creator plan, each purchase covers one calendar download. The Studio plan includes unlimited calendar downloads per month, perfect for photographers or small businesses creating multiple calendars.'
  },
  {
    question: 'What about photo ownership and privacy?',
    answer: 'Your photos are yours. We don\'t store your images permanently—they\'re only processed during design and export. We never share, sell, or use your photos for any purpose other than creating your calendar. Printing costs are charged separately by your chosen photo lab.'
  }
]

export default function PricingPage({ onStart, onViewChange }: PricingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden font-sans">
      {/* Navigation Header */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-white/5">
        <button
          onClick={() => onViewChange?.('landing')}
          className="text-2xl font-bold tracking-tight text-white flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
          aria-label="Go to home page"
        >
          <CalendarIcon className="text-indigo-500" /> CollageCal
        </button>
        <div className="hidden md:flex gap-8 text-sm text-gray-300 font-medium">
          <button
            type="button"
            onClick={() => onViewChange?.('landing')}
            className="hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
          >
            How it works
          </button>
          <span className="text-white">Pricing</span>
          <button
            type="button"
            className="hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
          >
            FAQ
          </button>
        </div>
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#0B1120] rounded"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Button variant="ghost" className="text-gray-300 hidden sm:inline-flex">Log in</Button>
          <Button onClick={onStart}>Create Calendar</Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0f1629] border-b border-white/5 px-6 py-4">
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => {
                onViewChange?.('landing')
                setMobileMenuOpen(false)
              }}
              className="text-left text-gray-300 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset rounded"
            >
              How it works
            </button>
            <span className="text-white">Pricing</span>
            <button
              type="button"
              className="text-left text-gray-300 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset rounded"
            >
              FAQ
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 lg:py-24">
        {/* Pricing Hero */}
        <section className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm text-gray-400 uppercase tracking-wider">Pricing</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Simple, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-pink-400">transparent</span> pricing
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Create premium wall calendars without subscriptions or surprises. Pay only when you're ready to download a print-ready file.
          </p>
        </section>

        {/* Pricing Tiers */}
        <section className="mb-16 md:mb-20 lg:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {planTiers.map((tier) => {
              const Icon = tier.icon
              return (
                <div
                  key={tier.id}
                  className={`relative bg-slate-900/60 rounded-2xl border ${
                    tier.popular
                      ? 'border-indigo-500/50 ring-2 ring-indigo-500/30 shadow-indigo-500/20'
                      : 'border-white/5'
                  } shadow-xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10 focus-within:ring-2 focus-within:ring-indigo-500`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <Badge color="indigo">{tier.badge}</Badge>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-2xl font-bold">{tier.name}</h3>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{tier.price}</span>
                      {tier.priceSuffix && (
                        <span className="text-gray-400 text-base">{tier.priceSuffix}</span>
                      )}
                    </div>
                    <p className="text-gray-300 mt-2 text-base">{tier.tagline}</p>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-gray-300 text-base leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={tier.buttonVariant}
                    onClick={tier.id === 'studio' ? undefined : onStart}
                    className="w-full justify-center hover:scale-[1.05] transition-transform focus-visible:ring-2 focus-visible:ring-indigo-500"
                    aria-label={`${tier.buttonText} - ${tier.name} plan`}
                  >
                    {tier.buttonText}
                  </Button>
                </div>
              )
            })}
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="mb-16 md:mb-20 lg:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
            Compare <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">plans</span>
          </h2>
          
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/40">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-slate-800/50">
                  <th className="text-left py-4 px-6 text-gray-300 font-semibold">Feature</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-300">Free</th>
                  <th className="text-center py-4 px-6 font-semibold text-indigo-400 bg-indigo-500/5">Creator</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-300">Studio</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'High-res export', free: false, creator: true, studio: true },
                  { feature: 'Watermark removed', free: false, creator: true, studio: true },
                  { feature: 'Max calendar length', free: '12 months', creator: '24 months', studio: 'Unlimited' },
                  { feature: 'Custom branding', free: false, creator: false, studio: true },
                  { feature: 'Priority support', free: false, creator: false, studio: true },
                  { feature: 'Unlimited calendars', free: false, creator: false, studio: true }
                ].map((row, idx) => (
                  <tr 
                    key={idx} 
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-6 text-gray-300 font-medium">{row.feature}</td>
                    <td className="py-4 px-6 text-center">
                      {typeof row.free === 'boolean' ? (
                        row.free ? (
                          <Check className="w-5 h-5 text-green-400 mx-auto" aria-label="Included" />
                        ) : (
                          <X className="w-5 h-5 text-gray-600 mx-auto" aria-label="Not included" />
                        )
                      ) : (
                        <span className="text-gray-300">{row.free}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center bg-indigo-500/5">
                      {typeof row.creator === 'boolean' ? (
                        row.creator ? (
                          <Check className="w-5 h-5 text-green-400 mx-auto" aria-label="Included" />
                        ) : (
                          <X className="w-5 h-5 text-gray-600 mx-auto" aria-label="Not included" />
                        )
                      ) : (
                        <span className="text-gray-300">{row.creator}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {typeof row.studio === 'boolean' ? (
                        row.studio ? (
                          <Check className="w-5 h-5 text-green-400 mx-auto" aria-label="Included" />
                        ) : (
                          <X className="w-5 h-5 text-gray-600 mx-auto" aria-label="Not included" />
                        )
                      ) : (
                        <span className="text-gray-300">{row.studio}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="md:hidden space-y-4">
            {planTiers.map((tier) => (
              <div key={tier.id} className="bg-slate-900/60 rounded-2xl border border-white/5 p-6">
                <h3 className="text-xl font-bold mb-4">{tier.name}</h3>
                <ul className="space-y-3">
                  {[
                    { feature: 'High-res export', has: tier.id !== 'free' },
                    { feature: 'Watermark removed', has: tier.id !== 'free' },
                    { feature: 'Max calendar length', value: tier.id === 'free' ? '12 months' : tier.id === 'creator' ? '24 months' : 'Unlimited' },
                    { feature: 'Custom branding', has: tier.id === 'studio' },
                    { feature: 'Priority support', has: tier.id === 'studio' },
                    { feature: 'Unlimited calendars', has: tier.id === 'studio' }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-gray-300 text-base">{item.feature}</span>
                      {item.value ? (
                        <span className="text-gray-300 text-base font-medium">{item.value}</span>
                      ) : (
                        item.has ? (
                          <Check className="w-5 h-5 text-green-400" aria-label="Included" />
                        ) : (
                          <X className="w-5 h-5 text-gray-600" aria-label="Not included" />
                        )
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16 md:mb-20 lg:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
            Frequently asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">questions</span>
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-900/60 rounded-2xl border border-white/5 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset"
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-answer-${index}`}
                  aria-label={`${faq.question} - Click to ${openFaq === index ? 'collapse' : 'expand'}`}
                >
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 text-gray-300 leading-relaxed text-base">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA Strip */}
        <section className="bg-[#0f1629] rounded-2xl border border-white/5 p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Ready to design your calendar?</h3>
              <p className="text-gray-300 text-base">Start for free, only pay when you need a print-ready file.</p>
            </div>
            <Button
              onClick={onStart}
              className="px-8 py-4 text-lg hover:scale-[1.05] transition-transform whitespace-nowrap focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label="Start designing your calendar"
            >
              Start designing
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
