interface TagProps {
  children: string
  variant?: 'default' | 'cyan'
}

export function Tag({ children, variant = 'default' }: TagProps) {
  const base = 'inline-block text-xs font-medium px-2.5 py-0.5 rounded'

  const styles = {
    default: 'bg-[var(--bg-card-2)] border border-[var(--border)] text-[var(--text-muted)]',
    cyan: 'bg-[var(--primary-dim)] border border-[var(--primary)]/20 text-[var(--primary)]',
  }

  return <span className={`${base} ${styles[variant]}`}>{children}</span>
}
