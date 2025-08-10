import { Routes, Route, Navigate, Link } from 'react-router-dom'

function Placeholder({ title }: { title: string }) {
  return <div className="p-6"><h1 className="text-2xl font-bold">{title}</h1></div>
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="p-4 border-b bg-white">
        <div className="flex gap-3 text-sm">
          <Link to="/principal">Principal</Link>
          <Link to="/registrar">Registrar</Link>
          <Link to="/teacher">Teacher</Link>
          <Link to="/student">Student</Link>
          <Link to="/parent">Parent</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/principal" replace />} />
        <Route path="/principal" element={<Placeholder title="Principal Portal (read-only MVP)" />} />
        <Route path="/registrar" element={<Placeholder title="Registrar Portal (MVP)" />} />
        <Route path="/teacher" element={<Placeholder title="Teacher Portal (MVP)" />} />
        <Route path="/student" element={<Placeholder title="Student Portal (MVP)" />} />
        <Route path="/parent" element={<Placeholder title="Parent Portal (MVP)" />} />
      </Routes>
    </div>
  )
}