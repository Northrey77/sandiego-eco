'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/explore', label: 'Explore' },
  { href: '/beaches', label: 'Beaches' },
  { href: '/eco-businesses', label: 'Eco Businesses' },
  { href: '/sustainable-living', label: 'Living' },
  { href: '/articles', label: 'Journal' },
  { href: '/about', label: 'About' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const isHero = pathname === '/'
  const light = isHero && !scrolled

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[72px] flex items-center transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.07)]'
            : isHero
            ? 'bg-gradient-to-b from-black/40 to-transparent'
            : 'bg-white border-b border-sand-light/60'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          <Link
            href="/"
            className={`font-serif text-[18px] font-medium tracking-tight shrink-0 transition-colors duration-300 ${
              light ? 'text-white' : 'text-ocean-dark'
            }`}
          >
            sandiego
            <span className={light ? 'text-sand' : 'text-sage'}>.eco</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
                  light
                    ? 'text-white/80 hover:text-white'
                    : 'text-charcoal-light hover:text-ocean'
                } ${pathname === href ? (light ? '!text-sand' : '!text-sage') : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className={`hidden lg:inline-flex items-center shrink-0 px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
              light
                ? 'border border-white/40 text-white hover:bg-white hover:text-ocean-dark'
                : 'bg-ocean text-white hover:bg-ocean-dark'
            }`}
          >
            Get Involved
          </Link>

          <button
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
            className={`lg:hidden p-1.5 transition-colors ${light ? 'text-white' : 'text-charcoal'}`}
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[70] w-[300px] max-w-[90vw] bg-white flex flex-col lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-[72px] px-6 border-b border-sand-light/60 shrink-0">
          <Link href="/" className="font-serif text-[18px] font-medium text-ocean-dark">
            sandiego<span className="text-sage">.eco</span>
          </Link>
          <button
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="p-1.5 text-charcoal-muted hover:text-charcoal transition-colors"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center py-4 text-[15px] border-b border-sand-light/50 transition-colors hover:text-sage ${
                pathname === href ? 'text-sage font-medium' : 'text-charcoal'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-6 pb-8 pt-4 shrink-0">
          <Link
            href="/contact"
            className="block w-full py-3.5 bg-ocean text-white text-center text-[13px] font-semibold tracking-[0.1em] uppercase hover:bg-ocean-dark transition-colors"
          >
            Get Involved
          </Link>
        </div>
      </div>
    </>
  )
}
