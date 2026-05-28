import Link from 'next/link'

interface ButtonProps {
  href?: string
  onClick?: () => void
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost' | 'light'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 focus:outline-none'

const variants = {
  primary: 'bg-ocean text-white hover:bg-ocean-dark',
  outline: 'border border-ocean text-ocean hover:bg-ocean hover:text-white',
  ghost: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
  light: 'bg-white text-ocean-dark hover:bg-sand-light',
}

const sizes = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-7 py-3.5 text-sm',
  lg: 'px-10 py-4 text-sm',
}

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
