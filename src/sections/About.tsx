import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'

const stats = [
  { key: 'stat1', value: '7+' },
  { key: 'stat2', value: '500+' },
  { key: 'stat3', value: '97%' },
  { key: 'stat4', value: '~40%' },
] as const

export function About() {
  const { t } = useLang()

  return (
    <section id="about" className="py-28 bg-[var(--bg)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.about.label}</SectionLabel>

        <div className="grid md:grid-cols-2 gap-12 items-start mt-8">
          {/* Left: Title + paragraphs */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-8 leading-tight whitespace-pre-line">
              {t.about.title}
            </h2>
            <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <p>{t.about.p4}</p>
            </div>
          </div>

          {/* Right: Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ key, value }) => (
              <div
                key={key}
                className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 flex flex-col gap-1"
              >
                <span className="text-3xl font-bold text-[var(--primary)]">{value}</span>
                <span className="text-sm text-[var(--text-muted)] leading-snug">
                  {t.about[`${key}_label` as keyof typeof t.about]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
