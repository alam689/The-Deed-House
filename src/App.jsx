import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from './components/app/AppLayout'
import Footer from './components/Footer'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import { useLanguage } from './context/LanguageContext'
import Clients from './pages/app/Clients'
import FilePrep from './pages/app/FilePrep'
import Overview from './pages/app/Overview'
import Registration from './pages/app/Registration'
import Setup from './pages/app/Setup'
import Landing from './pages/Landing'
import Login from './pages/Login'

export default function App() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const inApp = pathname.startsWith('/app')
  const bare = pathname === '/login' || inApp

  return (
    <>
      <a className="skip" href="#top">
        {t.a11y.skip}
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Overview />} />
          <Route path="clients" element={<Clients />} />
          <Route path="files" element={<FilePrep />} />
          <Route path="registration" element={<Registration />} />
          <Route path="setup" element={<Setup />} />
        </Route>
        <Route path="/dashboard" element={<Navigate to="/app" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!bare && <Footer />}
    </>
  )
}
