interface SectionLabelProps {
  children: string
  className?: string
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[var(--primary)] mb-4 ${className}`}
    >
      <span className="block w-5 h-px bg-[var(--primary)]" />
      {children}
    </div>
  )
}
