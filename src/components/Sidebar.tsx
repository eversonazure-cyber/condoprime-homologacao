import { Building2, LayoutDashboard, WalletCards, Users, CalendarDays, TriangleAlert, Wrench, Megaphone, ShieldCheck, FileText, BarChart3, Settings } from 'lucide-react'

const items = [
  ['Dashboard', LayoutDashboard], ['Financeiro', WalletCards], ['Moradores', Users],
  ['Reservas', CalendarDays], ['Ocorrências', TriangleAlert], ['Manutenção', Wrench],
  ['Comunicados', Megaphone], ['Portaria', ShieldCheck], ['Documentos', FileText],
  ['Relatórios', BarChart3], ['Configurações', Settings],
] as const

export function Sidebar({ active, onChange }: { active: string; onChange: (v:string)=>void }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-icon"><Building2 size={22}/></div><div><strong>CondoPrime</strong><span>Gestão condominial</span></div></div>
    <nav>{items.map(([label, Icon]) => <button key={label} className={active===label?'nav active':'nav'} onClick={()=>onChange(label)}><Icon size={18}/><span>{label}</span></button>)}</nav>
    <div className="sidebar-footer"><small>Ambiente</small><strong>Homologação</strong></div>
  </aside>
}
