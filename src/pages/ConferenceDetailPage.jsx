import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../services/api'

export default function ConferenceDetailPage(){
  const { id } = useParams()
  const [conf,setConf]=useState(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(null)

  useEffect(()=>{
    if(!id) return
    api.getConference(id)
      .then(setConf)
      .catch(()=>setError('Conférence introuvable'))
      .finally(()=>setLoading(false))
  },[id])

  if(loading) return <p>Chargement…</p>
  if(error) return <p>{error}</p>
  if(!conf) return null

  const main = conf.design?.mainColor || '#6c5ce7'
  const second = conf.design?.secondColor || '#00d1ff'

  return (
    <div className="px-24 py-24">
      <div className="card card-white card-shadow" style={{ borderTop: `8px solid ${main}` }}>
        <h1 className="text-xlg mb-10" style={{ color: main }}>{conf.title}</h1>
        <p className="text-semibold mb-10" style={{ color: second }}>{new Date(conf.date).toLocaleString()}</p>
        {conf.img && <img src={conf.img} alt="visuel" style={{ maxWidth: 500 }} />}
        <div className="mt-20">
          <p className="mb-10">{conf.description}</p>
          <article>{conf.content}</article>
        </div>
      </div>
    </div>
  )
}