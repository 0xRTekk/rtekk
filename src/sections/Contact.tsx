import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'

const EMAIL = 'remi.sulpice@gmail.com'
const LINKEDIN = 'https://linkedin.com/in/remi-sulpice'
const GITHUB = 'https://github.com/remi-sulpice'

export function Contact() {
  const { t } = useLang()

  return (
    <section id="contact" className="py-28 bg-[var(--bg)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.contact.label}</SectionLabel>

        <div className="mt-8 max-w-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-4">
            {t.contact.title}
          </h2>
          <p className="text-[var(--text-muted)] leading-relaxed mb-8">
            {t.contact.description}
          </p>

          <div className="space-y-4">
            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors no-underline group"
            >
              <span className="w-9 h-9 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--primary)]/40 transition-colors">
                <Mail className="w-4 h-4 text-[var(--primary)]" />
              </span>
              <span className="text-sm font-medium">{EMAIL}</span>
            </a>

            {/* LinkedIn */}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors no-underline group"
            >
              <span className="w-9 h-9 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--primary)]/40 transition-colors">
                <Linkedin className="w-4 h-4 text-[var(--primary)]" />
              </span>
              <span className="text-sm font-medium">linkedin.com/in/remi-sulpice</span>
            </a>

            {/* GitHub */}
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors no-underline group"
            >
              <span className="w-9 h-9 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--primary)]/40 transition-colors">
                <Github className="w-4 h-4 text-[var(--primary)]" />
              </span>
              <span className="text-sm font-medium">github.com/remi-sulpice</span>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3 text-[var(--text-muted)]">
              <span className="w-9 h-9 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[var(--primary)]" />
              </span>
              <span className="text-sm font-medium">{t.contact.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
