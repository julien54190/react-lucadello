import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function AdminUsersPage(){
  const [items,setItems]=useState([])
  const [newId,setNewId]=useState('')
  const [newPwd,setNewPwd]=useState('')
  function load(){ api.listUsers().then(setItems) }
  useEffect(()=>{ load() },[])

  async function promote(id){ await api.promoteUser(id); load() }
  async function add(e){ e.preventDefault(); if(!newId||!newPwd) return; await api.createUser({id:newId,password:newPwd,type:'user'}); setNewId(''); setNewPwd(''); load() }
  async function remove(id){ await api.deleteUser(id); load() }

  return (
    <div>
      <h1>Admin - Utilisateurs</h1>
      <form onSubmit={add} className="flex gap-12 mb-20">
        <input className="search-bar" placeholder="Identifiant" value={newId} onChange={e=>setNewId(e.target.value)} required/>
        <input className="search-bar" placeholder="Mot de passe" value={newPwd} onChange={e=>setNewPwd(e.target.value)} required/>
        <button className="btn btn-primary" type="submit">Ajouter</button>
      </form>
      <ul>
        {items.map(u=> (
          <li key={u.id} className="card" style={{marginTop:10}}>
            {u.id} – {u.type}
            {u.type !== 'admin' && <button className="btn" style={{marginLeft:8}} onClick={()=>promote(u.id)}>Promouvoir admin</button>}
            <button className="btn btn-danger" style={{marginLeft:8}} onClick={()=>remove(u.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  )
}