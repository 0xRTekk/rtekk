import type { ReactNode } from 'react'

interface ButtonProps {
  variant?: 'primary' | 'secondary'
  href?: string
  onClick?: () => void
  children: ReactNode
  className?: string
}

export function Button({ variant = 'primary', href, onClick, children, className = '' }: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 cursor-pointer no-underline'

  const styles = {
    primary: 'bg-[var(--primary)] text-black hover:opacity-85 hover:-translate-y-px',
    secondary:
      'bg-transparent text-[var(--text)] border border-[var(--border)] hover:border-[var(--text-muted)] hover:-translate-y-px',
  }

  const cls = `${base} ${styles[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
