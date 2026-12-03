import { Link } from 'react-router-dom'
import { Globe, Mail, MapPin, Phone } from 'lucide-react'

const footerLinks = {
  'Platform': [
    { label: 'AI Design Studio', href: '/dashboard/ai-studio' },
    { label: 'Interior Design', href: '/dashboard/interior' },
    { label: 'Exterior Design', href: '/dashboard/exterior' },
    { label: 'Vastu Assistant', href: '/dashboard/vastu' },
    { label: 'Garden Designer', href: '/dashboard/garden' },
  ],
  'Company': [
    { label: 'About', href: '#how-it-works' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  'Support': [
    { label: 'Help Center', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

const socials = [Globe, Mail, MapPin, Phone]

export default function LandingFooter() {
  return (
    <footer className="bg-charcoal/30 border-t border-champagne/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-champagne tracking-widest mb-4">AASHRAY</div>
            <p className="text-ivory/50 text-sm leading-relaxed mb-6 max-w-xs">
              Your Space. Your Style. Your Dream Home. AI-powered architecture and interior design platform for the modern homeowner.
            </p>
            <div className="flex gap-4">
              {socials.map((Icon, i) => (
                <button
                  key={i}
                  aria-label={`Social ${i}`}
                  className="w-10 h-10 rounded-full border border-champagne/20 flex items-center justify-center text-ivory/40 hover:text-champagne hover:border-champagne/40 transition-colors"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-ivory mb-4 tracking-wide">{category}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-ivory/50 hover:text-ivory transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-champagne/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-ivory/40">© 2026 AASHRAY. All rights reserved.</p>
          <p className="text-sm text-ivory/30">Crafted with ✦ for dreamers and designers</p>
        </div>
      </div>
    </footer>
  )
}
