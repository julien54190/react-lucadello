import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, isAdmin, logout } = useAuth()
  return (
    <nav className="navbar">
      <Link to="/">Accueil</Link>
      {/* liens admin enlevés du header pour éviter la redondance avec la sidebar */}
      <span className="flex-auto" />
      {!user && <Link className="btn btn-outline-primary" to="/login">Connexion</Link>}
      {user && (
        <>
          <span className="badge-info mr-10 radius">{user.id}</span>
          <button className="btn btn-danger" onClick={logout}>Déconnexion</button>
        </>
      )}
    </nav>
  )
}