import { useLang } from '../i18n/context'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Tag } from '../components/ui/Tag'

export function Skills() {
  const { t } = useLang()

  return (
    <section id="skills" className="py-28 bg-[var(--bg)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionLabel>{t.skills.label}</SectionLabel>

        <div className="mt-8 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)]">
            {t.skills.title}
          </h2>
          <p className="mt-3 text-[var(--text-muted)] max-w-xl">{t.skills.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.skills.groups.map((group, i) => (
            <div
              key={i}
              className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6"
            >
              <h3 className="text-sm font-semibold text-[var(--text)] mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item} variant="default">{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
