import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/** Sends a signed-out visitor to the login page, remembering where they were headed. */
export default function ProtectedRoute({ children }) {
  const { isAuthed } = useAuth()
  const location = useLocation()

  if (!isAuthed) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}
