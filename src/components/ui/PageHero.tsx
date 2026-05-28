interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  variant?: 'ocean' | 'sage' | 'charcoal' | 'sand'
  bgPhoto?: string
}

const gradientBg: Record<string, string> = {
  ocean: 'bg-ocean-gradient',
  sage: 'bg-sage-gradient',
  charcoal: 'bg-gradient-to-br from-charcoal to-charcoal-light',
  sand: 'bg-gradient-to-br from-sand-pale to-sand-light',
}

const photoOverlay: Record<string, string> = {
  ocean: 'bg-gradient-to-r from-[#040E1A]/92 via-[#071B2C]/72 to-[#0D2E4A]/40',
  sage: 'bg-gradient-to-r from-[#0A1A0A]/90 via-[#1A3322]/70 to-[#2E5039]/35',
  charcoal: 'bg-gradient-to-r from-black/92 via-[#111]/72 to-[#2C2C2C]/35',
  sand: 'bg-gradient-to-b from-[#1A0800]/88 via-[#2A1200]/65 to-[#3D2B0A]/35',
}

const textColor: Record<string, string> = {
  ocean: 'text-white',
  sage: 'text-white',
  charcoal: 'text-white',
  sand: 'text-ocean-dark',
}

const subColor: Record<string, string> = {
  ocean: 'text-white/60',
  sage: 'text-white/60',
  charcoal: 'text-white/55',
  sand: 'text-charcoal-muted',
}

const eyebrowColor: Record<string, string> = {
  ocean: 'text-sand/80',
  sage: 'text-white/60',
  charcoal: 'text-white/50',
  sand: 'text-sage',
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = 'ocean',
  bgPhoto,
}: PageHeroProps) {
  const titleLines = title.split('\n')

  return (
    <section
      className={`relative pt-44 pb-28 px-6 overflow-hidden ${bgPhoto ? '' : gradientBg[variant]}`}
    >
      {/* Photo layer */}
      {bgPhoto && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${bgPhoto}')` }}
        />
      )}

      {/* Overlay: base dark layer + directional gradient, or orbs on plain gradient */}
      {bgPhoto ? (
        <>
          <div className="absolute inset-0 bg-[#040E1A]/60" />
          <div className={`absolute inset-0 ${photoOverlay[variant]}`} />
        </>
      ) : (
        <>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px] bg-white pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-5 blur-[100px] bg-white pointer-events-none" />
        </>
      )}

      <div className="relative z-10 max-w-4xl mx-auto">
        {eyebrow && (
          <p className={`text-xs tracking-ultra uppercase mb-6 ${eyebrowColor[variant]}`}>
            {eyebrow}
          </p>
        )}
        <h1
          className={`font-serif text-5xl md:text-7xl font-medium leading-[1.05] mb-6 ${textColor[variant]}`}
        >
          {titleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        {subtitle && (
          <p className={`text-lg md:text-xl max-w-xl leading-relaxed ${subColor[variant]}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
