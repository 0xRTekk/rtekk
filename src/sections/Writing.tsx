import { Link } from 'react-router-dom'
import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Tag } from '../components/ui/Tag'
import { notes } from '../content/notes'

export function Writing() {
  const { t, lang } = useLang()

  const preview = notes.slice(0, 3)

  return (
    <section id="writing" className="py-28 bg-[var(--bg-card)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.writing.label}</SectionLabel>

        <div className="mt-8 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            {t.writing.title}
          </h2>
          <p className="mt-3 text-[var(--text-muted)] max-w-xl">{t.writing.subtitle}</p>
        </div>

        <div className="space-y-4">
          {preview.map((note) => (
            <Link
              key={note.slug}
              to={`/notes/${note.slug}`}
              className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--bg)] border border-[var(--border)] rounded-2xl p-6 hover:border-[var(--primary)]/40 transition-colors no-underline group"
            >
              {/* Date */}
              <span className="text-xs text-[var(--text-dim)] shrink-0 font-mono">
                {note.date}
              </span>

              {/* Title + summary */}
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--text)] group-hover:text-[var(--primary)] transition-colors mb-1 leading-snug">
                  {lang === 'fr' ? note.titleFR : note.titleEN}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {lang === 'fr' ? note.summaryFR : note.summaryEN}
                </p>
              </div>

              {/* Tags + read time */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {note.tags.slice(0, 2).map((tag) => (
                  <Tag key={tag} variant="default">{tag}</Tag>
                ))}
                <span className="text-xs text-[var(--text-muted)]">
                  {lang === 'fr' ? note.readingTimeFR : note.readingTimeEN} {t.writing.min_read}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/notes"
            className="text-sm font-medium text-[var(--primary)] hover:underline"
          >
            {t.writing.view_all} →
          </Link>
        </div>
      </div>
    </section>
  )
}
