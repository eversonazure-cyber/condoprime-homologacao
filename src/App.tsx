import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Dashboard } from './components/Dashboard'
import { Placeholder } from './components/Placeholder'

export default function App(){
  const [active,setActive]=useState('Dashboard')
  return <div className="app-shell"><Sidebar active={active} onChange={setActive}/>{active==='Dashboard'?<Dashboard/>:<Placeholder title={active}/>}</div>
}
