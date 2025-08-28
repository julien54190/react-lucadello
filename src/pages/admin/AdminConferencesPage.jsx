import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function AdminConferencesPage(){
  const [items,setItems]=useState([])
  const [editing,setEditing]=useState(null)
  const [title,setTitle]=useState('')
  const [date,setDate]=useState('')
  const [description,setDescription]=useState('')
  const [img,setImg]=useState('')
  const [content,setContent]=useState('')
  const [mainColor,setMainColor]=useState('#6c5ce7')
  const [secondColor,setSecondColor]=useState('#00d1ff')

  function load(){ api.listConferences().then(setItems) }
  useEffect(()=>{ load() },[])

  async function startEdit(c){
    try{
      const full = await api.getConference(c.id)
      const conf = full || c
      setEditing(conf)
      setTitle(conf.title||'')
      // Convertir la date ISO en format lisible
      const readableDate = conf.date ? new Date(conf.date).toISOString().split('T')[0] : ''
      setDate(readableDate)
      setDescription(conf.description||'')
      setImg(conf.img||'')
      setContent(conf.content||'')
      setMainColor(conf.design?.mainColor || '#6c5ce7')
      setSecondColor(conf.design?.secondColor || '#00d1ff')
    }catch{
      // fallback au résumé si le GET détail échoue
      setEditing(c)
      setTitle(c.title||'')
      const readableDate = c.date ? new Date(c.date).toISOString().split('T')[0] : ''
      setDate(readableDate)
      setDescription(c.description||'')
      setImg(c.img||'')
    }
  }
  function reset(){ setEditing(null); setTitle(''); setDate(''); setDescription(''); setImg(''); setContent(''); setMainColor('#6c5ce7'); setSecondColor('#00d1ff') }

  async function onSubmit(e){
    e.preventDefault()
    
    // Convertir la date en format ISO si elle n'est pas déjà
    const isoDate = date.includes('T') ? date : new Date(date).toISOString()
    
    // Seuls les champs requis pour l'API
    const conferenceData = {
      title: title.trim(),
      date: isoDate,
      description: description.trim(),
      img: img.trim(),
      content: content.trim(),
      design: {
        mainColor: mainColor || '#6c5ce7',
        secondColor: secondColor || '#00d1ff'
      }
    }
    
    if(editing){
      await api.updateConference(editing.id, conferenceData)
    } else {
      await api.createConference(conferenceData)
    }
    reset(); load()
  }

  async function remove(id){ await api.deleteConference(id); load() }

  return (
    <div>
      <h1>Admin - Conférences</h1>
      <form onSubmit={onSubmit} className="flex gap-12 flex-wrap mb-20">
        <input className="search-bar" placeholder="Titre" value={title} onChange={e=>setTitle(e.target.value)} required/>
        <input className="search-bar" type="date" placeholder="Date" value={date} onChange={e=>setDate(e.target.value)} required/>
        <input className="search-bar" placeholder="Image URL" value={img} onChange={e=>setImg(e.target.value)} />
        <input className="search-bar" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        <input className="search-bar" placeholder="Contenu (content)" value={content} onChange={e=>setContent(e.target.value)} />
        <input className="search-bar" placeholder="Couleur principale (#hex)" value={mainColor} onChange={e=>setMainColor(e.target.value)} />
        <input className="search-bar" placeholder="Deuxième couleur (#hex)" value={secondColor} onChange={e=>setSecondColor(e.target.value)} />
        <button className="btn btn-primary" type="submit">{editing?'Modifier':'Créer'}</button>
        {editing && <button className="btn ghost" type="button" onClick={reset}>Annuler</button>}
      </form>
      <ul>
        {items.map(c=> (
          <li key={c.id} className="card" style={{marginTop:10}}>
            <b>{c.title}</b> – {new Date(c.date).toLocaleDateString()}
            <div style={{display:'flex',gap:8,marginTop:8}}>
              <button className="btn" onClick={()=>startEdit(c)}>Éditer</button>
              <button onClick={()=>remove(c.id)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}