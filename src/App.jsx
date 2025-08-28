import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import ConferenceDetailPage from './pages/ConferenceDetailPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import { AuthProvider } from './context/AuthContext'
import { AdminConferencesPage, AdminUsersPage } from './pages/admin'
import AdminShell from './pages/admin/AdminShell.jsx'
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/conference/:id" element={<ConferenceDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminShell />}>
                  <Route path="conferences" element={<AdminConferencesPage />} />
                  <Route path="utilisateurs" element={<AdminUsersPage />} />
                </Route>
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}
