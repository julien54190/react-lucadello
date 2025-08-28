import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage(){
  const [id,setId]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState(null)
  const [loading,setLoading]=useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setError(null)
    setLoading(true)
    try{
      const me = await login(id,password)
      navigate(me?.type === 'admin' ? '/admin/conferences' : '/')
    }catch{
      setError('Identifiants invalides')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-content-center py-24">
      <div className="card card-white card-shadow card-size">
        <h1 className="text-xlg text-primary mb-20">Connexion</h1>
        <form onSubmit={onSubmit} className="flex flex-col gap-12">
          <input className="search-bar" placeholder="Identifiant" value={id} onChange={e=>setId(e.target.value)} required/>
          <input className="search-bar" placeholder="Mot de passe" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
          <button className="btn btn-primary" type="submit" disabled={loading}>{loading?'Connexion…':'Se connecter'}</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  )
}