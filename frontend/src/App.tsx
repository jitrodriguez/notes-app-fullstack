import { Link, Route, Routes, Navigate } from "react-router-dom";
import NotesPage from "./pages/NotesPage";
import ArchivedPage from "./pages/ArchivedPage";

export default function App() {
  return (
    <>
      <header>
        <nav>
          <Link to="/notes">Notas</Link>
          <Link to="/archived">Archivadas</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/notes" replace />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/archived" element={<ArchivedPage />} />
        </Routes>
      </main>
    </>
  );
}
