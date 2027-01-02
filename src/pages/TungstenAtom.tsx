import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Activity, Search, Newspaper, Timer, Target, TrendingUp, Wallet, ShieldCheck, ClipboardList, Bell, FileText, Landmark, ExternalLink, Play, AlertTriangle } from "lucide-react";

const skills = [
  { id:"trader-scanner", title:"Market Scanner", desc:"Scan stocks for technical setups.", icon:Search, script:"scan.py" },
  { id:"trader-news", title:"News Monitor", desc:"Review company news and SEC filings.", icon:Newspaper, script:"news.py" },
  { id:"trader-entry", title:"Entry Timer", desc:"Check breakout conditions on completed bars.", icon:Timer, script:"entry.py" },
  { id:"trader-exit", title:"Exit Planner", desc:"Plan exits, stops and targets.", icon:Target, script:"exit.py" },
  { id:"trader-timemachine", title:"Time Machine", desc:"Review historical setup behaviour.", icon:TrendingUp, script:"timemachine.py" },
  { id:"trader-budget", title:"Budget Manager", desc:"Calculate a position size from a risk budget.", icon:Wallet, script:"size.py" },
  { id:"trader-risk", title:"Risk Manager", desc:"Check proposed trades against risk rules.", icon:ShieldCheck, script:"check.py" },
  { id:"trader-broker", title:"Broker Ticket", desc:"Prepare and review an order ticket.", icon:ClipboardList, script:"ticket.py" },
  { id:"trader-alerts", title:"Market Alerts", desc:"Market clock and alert utilities.", icon:Bell, script:"alerts.py" },
  { id:"trader-analyst", title:"Fundamental Analyst", desc:"Explore company facts and SEC financial data.", icon:FileText, script:"facts.py" },
  { id:"trader-pelosi", title:"Congress Tracker", desc:"Review public congressional trade disclosures.", icon:Landmark, script:"ptr.py" },
];

export default function TungstenAtom() {
 const navigate=useNavigate();
 const [ticker,setTicker]=useState("AAPL");
 const [selected,setSelected]=useState(skills[0]);
 const [showInfo,setShowInfo]=useState(false);
 const source="https://github.com/Jakeschincariol/day-trader-skill";
 const openSkill=(id:string)=>window.open(source+"/tree/main/"+id,"_blank","noopener,noreferrer");
 return <main className="min-h-screen bg-background px-4 py-6 text-foreground md:px-6">
  <div className="mx-auto max-w-6xl">
   <button onClick={()=>navigate(-1)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground hover:border-primary/50 hover:text-primary"><ArrowLeft className="h-4 w-4"/> Back to topics</button>
   <header className="mb-7 rounded-3xl border border-cyan-400/25 bg-card/80 p-6 text-center shadow-xl backdrop-blur-xl md:p-9">
    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400"><Activity className="h-8 w-8"/></div>
    <p className="text-xs font-semibold uppercase tracking-[.28em] text-cyan-400">THEUMTECH · Trading research workspace</p>
    <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Trader Skills</h1>
    <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">A dashboard for the 11 open-source Trader Skills tools. Select a tool to view its original implementation and usage guide.</p>
    <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs">{["11 tools","Open source · MIT","Research & risk workflow","No live orders"].map(x=><span key={x} className="rounded-full border border-border bg-secondary/60 px-3 py-1.5">{x}</span>)}</div>
   </header>
   <section className="mb-5 rounded-2xl border border-border bg-card/70 p-4 md:p-5">
    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ticker symbol (for your workflow)<input value={ticker} onChange={e=>setTicker(e.target.value.toUpperCase().replace(/[^A-Z0-9.-]/g,"").slice(0,10))} placeholder="AAPL" className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base font-semibold text-foreground outline-none focus:border-primary md:max-w-xs"/></label>
    <p className="mt-2 text-xs text-muted-foreground">Ticker is a workspace note only; it is not sent to the source tools from this static page.</p>
   </section>
   <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {skills.map((skill,i)=>{const Icon=skill.icon;return <button key={skill.id} onClick={()=>{setSelected(skill);setShowInfo(true);}} className={`group rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-400/5 ${selected.id===skill.id?"border-cyan-400/60 bg-cyan-400/5":"border-border bg-card/70"}`}>
      <div className="mb-3 flex items-center justify-between"><Icon className="h-5 w-5 text-cyan-400"/><span className="font-mono text-[10px] text-muted-foreground">{String(i+1).padStart(2,"0")}/11</span></div>
      <h2 className="font-semibold">{skill.title}</h2><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{skill.desc}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400">Select tool <ExternalLink className="h-3 w-3"/></span>
     </button>})}
   </div>
   <section className="mt-5 rounded-2xl border border-cyan-400/25 bg-card/80 p-5 md:p-6">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-400">Selected tool</p><h2 className="mt-1 text-xl font-bold">{selected.title}</h2><p className="mt-1 text-sm text-muted-foreground">{selected.desc}</p></div><button onClick={()=>openSkill(selected.id)} className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"><Play className="h-4 w-4"/> Open original skill <ExternalLink className="h-4 w-4"/></button></div>
    {showInfo&&<p className="mt-4 rounded-xl border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">The original {selected.title} source and instructions open in GitHub. The Python skill must be installed and run in a supported Python/Claude Code environment; this website page does not execute the Python script yet.</p>}
   </section>
   <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/5 p-4 text-xs leading-relaxed text-muted-foreground"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"/><p><strong className="text-foreground">Safety:</strong> This page is a launcher and learning dashboard, not a brokerage connection. It does not submit orders or provide investment recommendations. Verify data and risk calculations independently. Paper trading is recommended.</p></div>
   <p className="mt-4 text-center text-xs text-muted-foreground">Original project: <a className="text-cyan-400 underline underline-offset-4" href={source} target="_blank" rel="noreferrer">Jakeschincariol/day-trader-skill</a> · MIT licence</p>
  </div>
 </main>;
}
