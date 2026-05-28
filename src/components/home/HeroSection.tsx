'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const STATS = [
  { num: '52+', label: 'Miles of coastline' },
  { num: '200+', label: 'Eco businesses' },
  { num: '340', label: 'Sunny days / year' },
  { num: '8', label: 'Marine reserves' },
]

export default function HeroSection() {
  return (
    <section className="relative flex flex-col" style={{ minHeight: '100svh' }}>
      {/* Photo background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85&auto=format&fit=crop')",
        }}
      />

      {/* Cinematic gradient overlay — heavier on left so text pops */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#040E1A]/96 via-[#040E1A]/80 to-[#071B2C]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040E1A] via-[#040E1A]/15 to-transparent" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-8">
          <div className="max-w-3xl">
            <div className="hero-eyebrow flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-sand/40" />
              <span className="text-[10px] text-sand/70 tracking-ultra uppercase">
                San Diego · California
              </span>
            </div>

            <h1
              className="hero-h1 font-serif font-medium text-white leading-[0.93] tracking-tight mb-8"
              style={{ fontSize: 'clamp(3rem, 9vw, 8.5rem)' }}
            >
              Where the
              <br />
              <em
                className="not-italic italic"
                style={{ color: '#BD9462' }}
              >
                Pacific
              </em>
              <br />
              Meets Purpose
            </h1>

            <p className="hero-sub text-white/60 text-lg leading-relaxed max-w-sm mb-12">
              San Diego&rsquo;s premium guide to coastal eco-living &mdash;
              pristine beaches, sustainable stays, and a community
              that believes the ocean deserves better.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row gap-4">
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-ocean-dark text-[13px] font-bold tracking-[0.1em] uppercase hover:bg-sand-light transition-colors duration-300"
              >
                Explore San Diego
              </Link>
              <Link
                href="/eco-businesses"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/35 text-white text-[13px] font-medium tracking-[0.1em] uppercase hover:bg-white/10 hover:border-white/60 transition-all duration-300"
              >
                Eco Directory
                <ArrowRight size={13} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="hero-stats relative z-10 border-t border-white/10 bg-black/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map(({ num, label }, i) => (
              <div
                key={label}
                className={`py-5 px-2 md:px-4 ${i < STATS.length - 1 ? 'border-r border-white/10' : ''}`}
              >
                <p className="font-serif text-xl md:text-2xl text-white font-medium leading-none mb-1.5">
                  {num}
                </p>
                <p className="text-white/45 text-[11px] tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
