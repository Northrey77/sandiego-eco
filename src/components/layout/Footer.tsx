import Link from 'next/link'
import { Leaf, Instagram, Twitter, Facebook, Mail } from 'lucide-react'

const footerLinks = {
  Discover: [
    { label: 'Beaches', href: '/beaches' },
    { label: 'Explore', href: '/explore' },
    { label: 'Eco Businesses', href: '/eco-businesses' },
  ],
  'Live Well': [
    { label: 'Sustainable Living', href: '/sustainable-living' },
    { label: 'Local Food', href: '/sustainable-living#food' },
    { label: 'Green Transport', href: '/sustainable-living#transport' },
  ],
  'Our Story': [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Press', href: '/about#press' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ocean-deep text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-serif text-xl font-medium mb-5">
              <Leaf size={20} className="text-sage-light" strokeWidth={1.5} />
              <span>
                sandiego<span className="text-sage-light">.eco</span>
              </span>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs mb-8">
              A platform dedicated to showcasing the beauty of sustainable San Diego — for residents,
              visitors, and dreamers who believe our oceans are worth protecting.
            </p>

            {/* Newsletter */}
            <p className="text-sand text-xs tracking-widest uppercase mb-3">Stay Connected</p>
            <form className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/8 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-sand/60 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-sage text-white text-sm font-medium hover:bg-sage-light transition-colors shrink-0"
              >
                Join
              </button>
            </form>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-sand text-xs tracking-widest uppercase mb-5">{title}</p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/50 text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wide">
            © {new Date().getFullYear()} sandiego.eco · All rights reserved
          </p>

          <div className="flex items-center gap-6">
            {[
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Facebook, label: 'Facebook' },
              { Icon: Mail, label: 'Email' },
            ].map(({ Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="text-white/30 hover:text-white transition-colors"
              >
                <Icon size={16} strokeWidth={1.5} />
              </button>
            ))}
          </div>

          <div className="flex gap-5">
            <Link href="/privacy" className="text-white/30 text-xs hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-white/30 text-xs hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
