import { Routes, Route, Navigate } from 'react-router-dom'
import { LangProvider } from './i18n/context'
import { HomePage } from './pages/HomePage'
import { ProjectDetail } from './pages/ProjectDetail'
import { NoteDetail } from './pages/NoteDetail'
import { NotesListPage } from './pages/NotesListPage'

export default function App() {
  return (
    <LangProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/en" element={<Navigate to="/" replace />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/notes" element={<NotesListPage />} />
        <Route path="/notes/:slug" element={<NoteDetail />} />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LangProvider>
  )
}
