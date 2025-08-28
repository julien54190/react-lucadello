import { Link, useLocation } from 'react-router-dom'

export default function AdminLayout({ children }){
  const { pathname } = useLocation()

  return (
    <div className="flex">
      <aside className="card card-white" style={{minWidth:260, height:'100%', position:'sticky', top:16}}>
        <h3 className="mb-10">Administration</h3>
        <nav className="flex flex-col gap-12">
          <Link className={pathname.includes('/admin/conferences')?'active-link':'text-semibold'} to="/admin/conferences">Conférences</Link>
          <Link className={pathname.includes('/admin/utilisateurs')?'active-link':'text-semibold'} to="/admin/utilisateurs">Utilisateurs</Link>
        </nav>
      </aside>
      <main className="flex-1 px-24">
        {children}
      </main>
    </div>
  )
}

