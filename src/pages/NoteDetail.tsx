import { useParams, Link } from 'react-router-dom'
import { useLang } from '../i18n/context'
import { notes } from '../content/notes'
import { Tag } from '../components/ui/Tag'
import { GlobalNav } from '../components/GlobalNav'

export function NoteDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { lang } = useLang()

  const note = notes.find((n) => n.slug === slug)

  if (!note) {
    return (
      <>
        <GlobalNav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[var(--text-muted)] mb-4">Note not found.</p>
            <Link to="/" className="text-[var(--primary)] hover:underline text-sm">
              ← {lang === 'fr' ? 'Retour à l\'accueil' : 'Back to home'}
            </Link>
          </div>
        </main>
      </>
    )
  }

  const title = lang === 'fr' ? note.titleFR : note.titleEN
  const summary = lang === 'fr' ? note.summaryFR : note.summaryEN
  const body = lang === 'fr' ? note.bodyFR : note.bodyEN
  const readingTime = lang === 'fr' ? note.readingTimeFR : note.readingTimeEN

  return (
    <>
      <GlobalNav />
      <main className="min-h-screen pt-24 pb-20 bg-[var(--bg)]">
        <div className="max-w-[680px] mx-auto px-6">
          {/* Back */}
          <Link
            to="/#writing"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors no-underline mb-10"
          >
            ← {lang === 'fr' ? 'Notes' : 'Notes'}
          </Link>

          {/* Header */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-4 text-xs text-[var(--text-dim)]">
              <span className="font-mono">{note.date}</span>
              <span>·</span>
              <span>{readingTime} min {lang === 'fr' ? 'de lecture' : 'read'}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-4 leading-tight">
              {title}
            </h1>
            <p className="text-lg text-[var(--text-muted)] leading-relaxed mb-4">{summary}</p>
            <div className="flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <Tag key={tag} variant="default">{tag}</Tag>
              ))}
            </div>
          </header>

          {/* Body or stub */}
          {body ? (
            <article className="prose-note">
              {body.split('\n\n').map((para, i) => {
                if (para.startsWith('## ')) {
                  return (
                    <h2
                      key={i}
                      className="text-xl font-bold text-[var(--text)] mt-10 mb-4"
                    >
                      {para.slice(3)}
                    </h2>
                  )
                }
                if (para.startsWith('1. ') || para.startsWith('- ')) {
                  const lines = para.split('\n')
                  return (
                    <ul key={i} className="space-y-1.5 mb-4 pl-4">
                      {lines.map((line, j) => (
                        <li key={j} className="text-[var(--text-muted)] leading-relaxed list-disc marker:text-[var(--primary)]">
                          {line.replace(/^[\d]+\.\s|-\s/, '')}
                        </li>
                      ))}
                    </ul>
                  )
                }
                // Handle **bold** inline
                const parts = para.split(/\*\*(.+?)\*\*/g)
                return (
                  <p key={i} className="text-[var(--text-muted)] leading-relaxed mb-4">
                    {parts.map((part, j) =>
                      j % 2 === 1 ? (
                        <strong key={j} className="text-[var(--text)] font-semibold">
                          {part}
                        </strong>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                )
              })}
            </article>
          ) : (
            <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-8 text-center">
              <p className="text-[var(--text-muted)] text-sm">
                {lang === 'fr'
                  ? 'Article en cours de rédaction — revenez bientôt.'
                  : 'Article in progress — check back soon.'}
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
