import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

function Card({c}){
  return (
    <div className="card card-white card-shadow card-hover mb-20">
      <h3 className="text-bold mb-10">{c.title}</h3>
      <small className="text-sm">{new Date(c.date).toLocaleDateString()}</small>
      <div className="flex gap-16 align-items-center mt-10 mb-10">
        {c.img && <img src={c.img} alt="visuel" style={{maxWidth:160}} />}
        <p>{c.description}</p>
      </div>
      <Link className="btn btn-primary" to={`/conference/${c.id}`}>Voir le détail</Link>
    </div>
  )
}

export default function HomePage(){
  const [items,setItems]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(null)

  useEffect(()=>{
    api.listConferences()
      .then(setItems)
      .catch(()=>setError('Impossible de charger les conférences'))
      .finally(()=>setLoading(false))
  },[])

  if(loading) return <p>Chargement…</p>
  if(error) return <p>{error}</p>

  return (
    <div className="px-24 py-24">
      <h1 className="text-xlg text-primary mb-20">Conférences</h1>
      <div className="flex flex-col gap-16">
        {items.map(c=> <Card key={c.id} c={c}/>) }
      </div>
    </div>
  )
}