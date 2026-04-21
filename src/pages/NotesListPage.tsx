import { Link } from 'react-router-dom'
import { useLang } from '../i18n/context'
import { notes } from '../content/notes'
import { Tag } from '../components/ui/Tag'
import { GlobalNav } from '../components/GlobalNav'

export function NotesListPage() {
  const { t, lang } = useLang()

  return (
    <>
      <GlobalNav />
      <main className="min-h-screen pt-24 pb-20 bg-[var(--bg)]">
        <div className="max-w-[780px] mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors no-underline mb-10"
          >
            ← {lang === 'fr' ? 'Accueil' : 'Home'}
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
            {t.writing.title}
          </h1>
          <p className="text-[var(--text-muted)] mb-12">{t.writing.subtitle}</p>

          <div className="space-y-4">
            {notes.map((note) => (
              <Link
                key={note.slug}
                to={`/notes/${note.slug}`}
                className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 hover:border-[var(--primary)]/40 transition-colors no-underline group"
              >
                <span className="text-xs text-[var(--text-dim)] shrink-0 font-mono">{note.date}</span>
                <div className="flex-1">
                  <h2 className="font-semibold text-[var(--text)] group-hover:text-[var(--primary)] transition-colors mb-1 leading-snug">
                    {lang === 'fr' ? note.titleFR : note.titleEN}
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {lang === 'fr' ? note.summaryFR : note.summaryEN}
                  </p>
                </div>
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
        </div>
      </main>
    </>
  )
}
