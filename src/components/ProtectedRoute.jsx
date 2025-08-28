import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute(){
  const { user } = useAuth()
  return user ? <Outlet/> : <Navigate to="/login" replace/>
}
export function AdminRoute(){
  const { user, isAdmin } = useAuth()
  if(!user) return <Navigate to="/login" replace/>
  return isAdmin ? <Outlet/> : <Navigate to="/" replace/>
}