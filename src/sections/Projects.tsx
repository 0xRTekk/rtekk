import { Link } from 'react-router-dom'
import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Tag } from '../components/ui/Tag'
import { projects } from '../content/projects'

export function Projects() {
  const { t, lang } = useLang()

  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-28 bg-[var(--bg)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.projects.label}</SectionLabel>

        <div className="mt-8 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            {t.projects.title}
          </h2>
          <p className="mt-3 text-[var(--text-muted)] max-w-xl">{t.projects.subtitle}</p>
        </div>

        {/* Featured project */}
        {featured && (
          <div
            className="rounded-2xl border border-[var(--border)] p-8 mb-6 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, var(--featured-tint) 0%, var(--bg-card) 100%)`,
            }}
          >
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider bg-[var(--primary-dim)] px-2.5 py-1 rounded-full">
                ★ Featured
              </span>
              {featured.tags.map((tag) => (
                <Tag key={tag} variant="default">{tag}</Tag>
              ))}
            </div>
            <h3 className="text-2xl font-bold text-[var(--text)] mb-3">
              {lang === 'fr' ? featured.titleFR : featured.titleEN}
            </h3>
            <p className="text-[var(--text-muted)] leading-relaxed mb-6 max-w-2xl">
              {lang === 'fr' ? featured.summaryFR : featured.summaryEN}
            </p>
            {featured.impact && (
              <div className="flex flex-wrap gap-4 mb-6">
                {featured.impact.map((item, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-xl font-bold text-[var(--primary)]">{item.value}</span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {lang === 'fr' ? item.labelFR : item.labelEN}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <Link
              to={`/projects/${featured.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              {t.projects.see_details} →
            </Link>
          </div>
        )}

        {/* Other projects */}
        <div className="grid md:grid-cols-3 gap-4">
          {rest.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 hover:border-[var(--primary)]/40 transition-colors no-underline group"
            >
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.tags.slice(0, 3).map((tag) => (
                  <Tag key={tag} variant="default">{tag}</Tag>
                ))}
              </div>
              <h3 className="font-semibold text-[var(--text)] mb-2 group-hover:text-[var(--primary)] transition-colors text-sm leading-snug">
                {lang === 'fr' ? project.titleFR : project.titleEN}
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {lang === 'fr' ? project.summaryFR : project.summaryEN}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
