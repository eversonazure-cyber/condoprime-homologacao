import { Construction } from 'lucide-react'
export function Placeholder({ title }: { title: string }) {
  return <main className="content"><section className="placeholder"><div className="placeholder-icon"><Construction size={28}/></div><h1>{title}</h1><p>Módulo estruturado para homologação. A próxima etapa é conectar formulários, permissões e banco Supabase.</p><button className="primary">Criar primeiro registro</button></section></main>
}
