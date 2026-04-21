import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'

export function Experience() {
  const { t } = useLang()

  return (
    <section id="experience" className="py-28 bg-[var(--bg-card)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.experience.label}</SectionLabel>

        <div className="mt-8 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            {t.experience.title}
          </h2>
          <p className="mt-3 text-[var(--text-muted)] max-w-xl leading-relaxed">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-0">
          {t.experience.jobs.map((job, i) => (
            <div key={i} className="relative flex gap-6">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${
                    job.current ? 'bg-[var(--primary)]' : 'bg-[var(--text-dim)]'
                  }`}
                />
                {i < t.experience.jobs.length - 1 && (
                  <div className="w-px flex-1 bg-[var(--border)] mt-1" />
                )}
              </div>

              {/* Content */}
              <div className={`pb-10 ${i === t.experience.jobs.length - 1 ? 'pb-0' : ''}`}>
                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <h3 className="font-semibold text-[var(--text)]">{job.role}</h3>
                  {job.current && (
                    <span className="text-xs font-medium text-[var(--primary)] bg-[var(--primary-dim)] px-2 py-0.5 rounded-full">
                      {t.experience.current}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--primary)] font-medium mb-1">{job.company}</p>
                <p className="text-xs text-[var(--text-muted)] mb-3">{job.period}</p>
                <ul className="space-y-1.5">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-2 text-sm text-[var(--text-muted)] leading-relaxed">
                      <span className="text-[var(--primary)] mt-1 shrink-0">›</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
