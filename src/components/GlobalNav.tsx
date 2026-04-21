import { Sun, Moon } from 'lucide-react'
import { useLang } from '../i18n/context'
import { useTheme } from '../hooks/useTheme'

function FlagFR() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <clipPath id="fc-fr">
        <circle cx="8" cy="8" r="8" />
      </clipPath>
      <g clipPath="url(#fc-fr)">
        <rect width="16" height="16" fill="#ED2939" />
        <rect width="10.67" height="16" fill="#fff" />
        <rect width="5.33" height="16" fill="#002395" />
      </g>
    </svg>
  )
}

function FlagEN() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <clipPath id="fc-en">
        <circle cx="8" cy="8" r="8" />
      </clipPath>
      <g clipPath="url(#fc-en)">
        <rect width="16" height="16" fill="#012169" />
        <path d="M0 0L16 16M16 0L0 16" stroke="#fff" strokeWidth="2.5" />
        <path d="M0 0L16 16M16 0L0 16" stroke="#c8102e" strokeWidth="1.5" />
        <path d="M8 0V16M0 8H16" stroke="#fff" strokeWidth="4" />
        <path d="M8 0V16M0 8H16" stroke="#c8102e" strokeWidth="2.5" />
      </g>
    </svg>
  )
}

export function GlobalNav() {
  const { lang, t, toggleLang } = useLang()
  const { isDark, toggleTheme } = useTheme()

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#experience', label: t.nav.experience },
    { href: '#projects', label: t.nav.projects },
    { href: '#writing', label: t.nav.notes },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-[60px] border-b border-[var(--border)]"
      style={{
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: 'var(--shadow-nav)',
      }}
    >
      <div className="max-w-[1100px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="font-bold text-[0.95rem] tracking-tight text-[var(--text)] no-underline hover:no-underline"
        >
          Rémi<span className="text-[var(--primary)]">.</span>
        </a>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-7 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[var(--text-muted)] text-sm font-medium hover:text-[var(--text)] transition-colors no-underline hover:no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls: lang pill + theme toggle */}
        <div className="flex items-center gap-2">
          {/* Language pill */}
          <button
            onClick={toggleLang}
            aria-label="Switch language"
            className="inline-flex items-center justify-center gap-1.5 w-[72px] h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-sm font-medium text-[var(--text-muted)] cursor-pointer transition-colors hover:text-[var(--text)] hover:border-[var(--primary)]/40"
          >
            {lang === 'fr' ? <FlagFR /> : <FlagEN />}
            <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center cursor-pointer transition-colors shadow-md hover:border-[var(--primary)]/40 hover:shadow-[0_4px_16px_var(--primary-glow)] group"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] text-[var(--primary)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            ) : (
              <Moon className="w-[18px] h-[18px] text-[var(--primary)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}
