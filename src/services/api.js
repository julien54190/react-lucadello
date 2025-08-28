const API_URL = 'http://localhost:4555'

function authHeaders(){
  const t = localStorage.getItem('auth_token')
  return t ? { Authorization: `Bearer ${t}` } : {}
}

async function get(path){
  const res = await fetch(`${API_URL}${path}`,{ headers: { ...authHeaders() } })
  if(!res.ok) throw new Error('API error')
  return res.json()
}
async function post(path, body){
  const res = await fetch(`${API_URL}${path}`,{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json', ...authHeaders()},
    body:JSON.stringify(body)
  })
  if(!res.ok) throw new Error('API error')
  return res.json()
}
async function put(path, body){
  const res = await fetch(`${API_URL}${path}`,{
    method:'PUT',
    headers:{'Content-Type':'application/json','Accept':'application/json', ...authHeaders()},
    body:JSON.stringify(body)
  })
  if(!res.ok) throw new Error('API error')
  return res.json()
}
async function del(path){
  const res = await fetch(`${API_URL}${path}`,{method:'DELETE', headers:{ ...authHeaders() }})
  if(!res.ok) throw new Error('API error')
}

export const api = {
  // Conferences
  listConferences: ()=>get('/conferences'),
  getConference: async (id)=>{
    const res = await get(`/conference/${id}`)
    return res?.conference ?? res
  },
  createConference: (conference)=>post('/conference', { conference }),
  updateConference: async (id,conference)=>{
    const url = `${API_URL}/conference?id=${encodeURIComponent(id)}`
    const headers = {'Content-Type':'application/json','Accept':'application/json', ...authHeaders()}
    const r = await fetch(url,{ method:'PATCH', headers, body: JSON.stringify({ conference }) })
    if(!r.ok){ const t = await r.text().catch(()=> 'API error'); throw new Error(t || 'API error') }
    return r.json()
  },
  deleteConference: (id)=>del(`/conference?id=${encodeURIComponent(id)}`),

  // Users
  listUsers: ()=>get('/users'),
  createUser: ({id,password,type='user'})=>post('/signup',{id,password,type}),
  deleteUser: (id)=>del(`/user?id=${encodeURIComponent(id)}`),
  promoteUser: (id)=>fetch(`${API_URL}/usertype?id=${encodeURIComponent(id)}`,{
    method:'PATCH',headers:{'Content-Type':'application/json','Accept':'application/json', ...authHeaders()},body:JSON.stringify({ newType:'admin' })
  }).then(r=>{if(!r.ok) throw new Error('API error'); return r.json()}),
  changePassword: (oldPassword,password)=>fetch(`${API_URL}/userpassword`,{
    method:'PATCH',headers:{'Content-Type':'application/json','Accept':'application/json', ...authHeaders()},body:JSON.stringify({ oldPassword,password })
  }).then(r=>{if(!r.ok) throw new Error('API error'); return r.json()}),

  // Auth
  login: (id,password)=>post('/login',{id,password}),
  isAdmin: ()=>get('/isadmin'),
  me: async ()=>{
    const token = localStorage.getItem('auth_token')
    if(!token) throw new Error('No token')
    const res = await get('/isadmin')
    const stored = localStorage.getItem('auth_user')
    let id = 'user'
    if(stored){ try{ id = JSON.parse(stored).id || 'user' }catch{} }
    return { id, type: res?.isAdmin ? 'admin' : 'user' }
  }
}