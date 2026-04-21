import { useParams, Link } from 'react-router-dom'
import { useLang } from '../i18n/context'
import { projects } from '../content/projects'
import { Tag } from '../components/ui/Tag'
import { GlobalNav } from '../components/GlobalNav'

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { lang } = useLang()

  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <>
        <GlobalNav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[var(--text-muted)] mb-4">Project not found.</p>
            <Link to="/" className="text-[var(--primary)] hover:underline text-sm">
              ← {lang === 'fr' ? 'Retour à l\'accueil' : 'Back to home'}
            </Link>
          </div>
        </main>
      </>
    )
  }

  const title = lang === 'fr' ? project.titleFR : project.titleEN
  const description = lang === 'fr' ? project.descriptionFR : project.descriptionEN
  const bullets = lang === 'fr' ? project.bulletsFR : project.bulletsEN

  return (
    <>
      <GlobalNav />
      <main className="min-h-screen pt-24 pb-20 bg-[var(--bg)]">
        <div className="max-w-[780px] mx-auto px-6">
          {/* Back */}
          <Link
            to="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors no-underline mb-10"
          >
            ← {lang === 'fr' ? 'Projets' : 'Projects'}
          </Link>

          {/* Header */}
          <div className="mb-8">
            {project.featured && (
              <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider bg-[var(--primary-dim)] px-2.5 py-1 rounded-full mb-4 inline-block">
                ★ Featured
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mt-3 mb-4">
              {title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag} variant="cyan">{tag}</Tag>
              ))}
            </div>
          </div>

          {/* Impact metrics */}
          {project.impact && (
            <div className="grid grid-cols-3 gap-4 mb-10 p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)]"
              style={{ background: `linear-gradient(135deg, var(--featured-tint) 0%, var(--bg-card) 100%)` }}
            >
              {project.impact.map((item, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-bold text-[var(--primary)]">{item.value}</span>
                  <span className="text-xs text-[var(--text-muted)] mt-0.5">
                    {lang === 'fr' ? item.labelFR : item.labelEN}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Description */}
          {description && (
            <p className="text-[var(--text-muted)] leading-relaxed mb-8">{description}</p>
          )}

          {/* Bullets */}
          {bullets && bullets.length > 0 && (
            <ul className="space-y-3 mb-10">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-[var(--text-muted)] leading-relaxed">
                  <span className="text-[var(--primary)] mt-1 shrink-0">›</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack */}
          {project.techStack && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                {lang === 'fr' ? 'Stack technique' : 'Tech stack'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Tag key={tech} variant="default">{tech}</Tag>
                ))}
              </div>
            </div>
          )}

          {/* External link */}
          {project.link && (
            <div className="mt-8">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                {lang === 'fr' ? 'Voir le projet' : 'View project'} →
              </a>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
