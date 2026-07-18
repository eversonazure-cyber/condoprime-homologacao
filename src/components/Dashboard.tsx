import { Bell, Search, Plus, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { finance, incidents, metrics, reservations } from '../data/mock'

export function Dashboard() {
  return <main className="content">
    <header className="topbar">
      <div className="search"><Search size={18}/><input placeholder="Buscar morador, unidade, ocorrência..." /></div>
      <div className="top-actions"><button className="icon-btn"><Bell size={18}/></button><div className="avatar">AS</div></div>
    </header>
    <section className="page-head"><div><p className="eyebrow">Residencial Jardim Azul</p><h1>Visão geral</h1><p>Indicadores atualizados do condomínio.</p></div><button className="primary"><Plus size={17}/> Nova ação</button></section>
    <section className="metric-grid">{metrics.map((m,i)=><article className="metric" key={m.label}><span>{m.label}</span><strong>{m.value}</strong><small className={i===3?'warn':''}><ArrowUpRight size={14}/>{m.detail}</small></article>)}</section>
    <section className="two-col">
      <article className="panel chart-panel"><div className="panel-head"><div><h2>Receitas x despesas</h2><p>Valores em milhares de reais</p></div><select><option>Últimos 6 meses</option></select></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={finance}><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.35}/><stop offset="95%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Area type="monotone" dataKey="receita" stroke="#2563eb" fill="url(#g1)" strokeWidth={3}/><Area type="monotone" dataKey="despesa" stroke="#94a3b8" fill="transparent" strokeWidth={2}/></AreaChart></ResponsiveContainer></div></article>
      <article className="panel"><div className="panel-head"><div><h2>Próximas reservas</h2><p>Áreas comuns</p></div><button className="link-btn">Ver calendário</button></div><div className="list">{reservations.map(r=><div className="list-row" key={r.date+r.unit}><div className="date-box">{r.date}</div><div><strong>{r.area}</strong><span>{r.unit} • {r.time}</span></div></div>)}</div></article>
    </section>
    <section className="panel"><div className="panel-head"><div><h2>Ocorrências recentes</h2><p>Acompanhamento operacional</p></div><button className="link-btn">Ver todas</button></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>Ocorrência</th><th>Prioridade</th><th>Status</th><th>Responsável</th></tr></thead><tbody>{incidents.map(o=><tr key={o.id}><td>{o.id}</td><td><strong>{o.title}</strong></td><td><span className={`badge ${o.priority.toLowerCase()}`}>{o.priority}</span></td><td><span className="status"><CheckCircle2 size={14}/>{o.status}</span></td><td>{o.owner}</td></tr>)}</tbody></table></div></section>
  </main>
}
