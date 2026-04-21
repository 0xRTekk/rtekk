import { useLang } from '../i18n/context'
import { DotGrid } from '../components/DotGrid'
import { Button } from '../components/ui/Button'

export function Hero() {
  const { t } = useLang()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Dot grid background */}
      <DotGrid />

      {/* Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-6 py-32 pt-40">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse-dot" />
          <span className="text-xs font-medium text-[var(--text-muted)] tracking-wide uppercase">
            {t.hero.badge}
          </span>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[var(--text)] mb-4 animate-fade-up">
          {t.hero.name}
          <span className="text-[var(--primary)]">.</span>
        </h1>

        {/* Role */}
        <p className="text-2xl md:text-3xl font-medium text-[var(--text-muted)] mb-6 max-w-2xl leading-snug whitespace-pre-line animate-fade-up" style={{ animationDelay: '0.05s' }}>
          {t.hero.role}
        </p>

        {/* Description */}
        <p className="text-base md:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {t.hero.description}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <Button href="#projects" variant="primary">
            {t.hero.cta_projects}
          </Button>
          <Button href="#writing" variant="secondary">
            {t.hero.cta_notes}
          </Button>
          <Button href="#contact" variant="secondary">
            {t.hero.cta_contact}
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <div className="w-px h-10 bg-[var(--primary)] animate-scroll-line" />
        </div>
      </div>
    </section>
  )
}
