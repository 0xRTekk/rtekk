import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Button } from '../components/ui/Button'

export function CareerFocus() {
  const { t } = useLang()

  return (
    <section id="career" className="py-28 bg-[var(--bg-card)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.career.label}</SectionLabel>

        <div className="mt-8 grid md:grid-cols-2 gap-12 items-start">
          {/* Left: copy */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-6">
              {t.career.title}
            </h2>
            <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
              <p>{t.career.p1}</p>
              <p>{t.career.p2}</p>
              <p>{t.career.p3}</p>
            </div>
            <div className="mt-8">
              <Button href="#contact" variant="primary">
                {t.career.cta}
              </Button>
            </div>
          </div>

          {/* Right: role targets */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3">
                {t.career.primary_label}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.career.primary_roles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 bg-[var(--primary-dim)] text-[var(--primary)] text-sm font-medium px-3 py-1.5 rounded-full border border-[var(--primary)]/20"
                  >
                    <span className="text-xs">★</span>
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                {t.career.secondary_label}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.career.secondary_roles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center bg-[var(--bg)] text-[var(--text-muted)] text-sm font-medium px-3 py-1.5 rounded-full border border-[var(--border)]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
