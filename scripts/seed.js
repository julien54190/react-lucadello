#!/usr/bin/env node
const { execSync } = require('child_process')
const { writeFileSync, unlinkSync } = require('fs')
const { join } = require('path')

function sh(cmd){ console.log(`$ ${cmd}`); return execSync(cmd,{stdio:'inherit'}) }

// Insert initial data directly in MongoDB running in docker compose (service name: db)
// Database name used by API per docker-compose: cyberconf

// Mots de passe déjà hashés (bcrypt) pour compatibilité API
const ADMIN_HASH = '$2b$10$gCo/O.Tt2ZC3VopAUBLin.1GQpRNozSmbhv7GTeod/mwhQJHmk1Ou'
const USER_HASH  = '$2b$10$xctXp0eeGEmftzRFT3t5lucuxrZ4QQgFTUxlAWXGWSdrB5P.nqpEm'

const mongoScript = `
use cyberconf;

// Upsert users avec mots de passe hashés
db.users.updateOne({ id: 'admin' }, { $set: { id:'admin', password:'${ADMIN_HASH}', type:'admin' } }, { upsert:true });
db.users.updateOne({ id: 'user' },  { $set: { id:'user',  password:'${USER_HASH}',  type:'user'  } }, { upsert:true });

// Données conférences (ajoute/met à jour)
const confs = [
  { id: 'conf-react', title: 'React Conf 2025', date: new Date().toISOString(), description: 'Tout sur React et l\'ecosysteme.', img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200', content: 'Programme: Hooks, performance, testing, design systems.', design: { mainColor: '#6c5ce7', secondColor: '#00d1ff' } },
  { id: 'conf-cyber', title: 'Cyber Security Day', date: new Date(Date.now()+86400000).toISOString(), description: 'Une journee securite et bonnes pratiques.', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200', content: 'OWASP Top 10, Auth, monitoring.', design: { mainColor: '#10b981', secondColor: '#34d399' } },
  { id: 'conf-ai', title: 'AI & LLM Summit', date: new Date(Date.now()+2*86400000).toISOString(), description: 'Ateliers IA generative, RAG, optimisation de prompts.', img: 'https://images.unsplash.com/photo-1555252586-d77e6f2350d6?q=80&w=1200', content: 'MLOps, LLMOps, securite des modeles, cas d\'usage entreprise.', design: { mainColor: '#8b5cf6', secondColor: '#22d3ee' } },
  { id: 'conf-cloud', title: 'Cloud Native Europe', date: new Date(Date.now()+3*86400000).toISOString(), description: 'Kubernetes, observabilite, GitOps et FinOps.', img: 'https://images.unsplash.com/photo-1544198365-3c89a44abc4d?q=80&w=1200', content: 'K8s, Istio, OpenTelemetry, couts et bonnes pratiques.', design: { mainColor: '#0ea5e9', secondColor: '#38bdf8' } },
  { id: 'conf-web', title: 'Modern Web Days', date: new Date(Date.now()+4*86400000).toISOString(), description: 'React 19, Server Components, performance et accessibilite.', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200', content: 'DX, tests E2E, bundling, CSS modernes et design systems.', design: { mainColor: '#ef4444', secondColor: '#f59e0b' } },
  { id: 'conf-data', title: 'Data & Analytics Forum', date: new Date(Date.now()+5*86400000).toISOString(), description: 'Data mesh, ingestion temps reel, gouvernance et BI.', img: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200', content: 'Streaming, warehousing, privacy, dashboards et storytelling.', design: { mainColor: '#22c55e', secondColor: '#84cc16' } }
];
for (const c of confs){ db.conferences.updateOne({ id: c.id }, { $set: c }, { upsert: true }); }

print('Seed done.');
`;

// Ecrire un fichier temporaire et l'exécuter dans le conteneur pour éviter les soucis d'échappement
const tmpPath = join(__dirname, '.seed.mongo.js')
writeFileSync(tmpPath, mongoScript, 'utf8')

try{
  sh(`docker compose cp ${tmpPath} db:/tmp/seed.js`)
  sh(`docker compose exec -T db mongosh /tmp/seed.js`)
}catch(e){
  console.error('Seed failed. Assure-toi que docker compose est up (npm run api:up).')
  process.exit(1)
}finally{
  try{ unlinkSync(tmpPath) }catch{}
}