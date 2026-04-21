import { GlobalNav } from '../components/GlobalNav'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Experience } from '../sections/Experience'
import { Projects } from '../sections/Projects'
import { Writing } from '../sections/Writing'
import { Skills } from '../sections/Skills'
import { CareerFocus } from '../sections/CareerFocus'
import { Contact } from '../sections/Contact'
import { useLang } from '../i18n/context'

export function HomePage() {
  const { t } = useLang()

  return (
    <>
      <GlobalNav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Writing />
        <Skills />
        <CareerFocus />
        <Contact />
      </main>
      <footer className="py-8 border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-[1100px] mx-auto px-6 text-center text-xs text-[var(--text-dim)]">
          {t.footer.copy}
        </div>
      </footer>
    </>
  )
}
