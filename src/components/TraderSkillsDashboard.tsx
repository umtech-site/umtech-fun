import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Search, Newspaper, Timer, Target, TrendingUp, Wallet, ShieldCheck, ClipboardList, Bell, FileText, Landmark, Loader2, Play } from "lucide-react";

const tools = [
 { id:"scanner",name:"Chart Scanner",cmd:"trader-scanner",desc:"Scan symbols for daily chart setups",icon:Search,needsTicker:true },
 { id:"news",name:"News Monitor",cmd:"trader-news",desc:"Recent headlines and SEC filings",icon:Newspaper,needsTicker:true },
 { id:"entry",name:"Entry Timer",cmd:"trader-entry",desc:"Check a completed-bar breakout trigger",icon:Timer,needsTicker:true },
 { id:"exit",name:"Exit Planner",cmd:"trader-exit",desc:"Build stop-loss and target plan",icon:Target,needsTicker:true },
 { id:"timemachine",name:"Time Machine",cmd:"trader-timemachine",desc:"Replay historical setup outcomes",icon:TrendingUp },
 { id:"budget",name:"Budget Manager",cmd:"trader-budget",desc:"Calculate position size from risk budget",icon:Wallet },
 { id:"risk",name:"Risk Manager",cmd:"trader-risk",desc:"Validate a proposed order against risk rules",icon:ShieldCheck },
 { id:"broker",name:"Order Ticket",cmd:"trader-broker",desc:"Review prepared tickets only — no order submission",icon:ClipboardList },
 { id:"clock",name:"Market Clock & Alerts",cmd:"trader-alerts",desc:"NYSE session clock and alert status",icon:Bell },
 { id:"analyst",name:"Earnings Analyst",cmd:"trader-analyst",desc:"Read company financial facts from SEC",icon:FileText,needsTicker:true },
 { id:"pelosi",name:"Congress Tracker",cmd:"trader-pelosi",desc:"Search public congressional trade disclosures",icon:Landmark },
];

export default function TraderSkillsDashboard() {
 const [ticker,setTicker]=useState("AAPL");
 const [active,setActive]=useState("scanner");
 const [loading,setLoading]=useState(false);
 const [result,setResult]=useState("");
 const [error,setError]=useState("");
 const run=async(id:string)=>{
  setActive(id);setLoading(true);setError("");setResult("");
  try{
   const res=await fetch("/api/trader",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tool:id,ticker:ticker.trim().toUpperCase()})});
   const data=await res.json();
   if(!res.ok) throw new Error(data.error||"Tool request failed");
   setResult([data.output,data.details].filter(Boolean).join("\n\n")||"Tool completed with no text output.");
  }catch(e){setError(e instanceof Error?e.message:"Could not run this tool.");}
  finally{setLoading(false);}
 };
 return <motion.section initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="relative mt-8 overflow-hidden rounded-3xl border border-cyan-400/30 bg-slate-950/80 p-5 shadow-[0_0_40px_rgba(34,211,238,0.12)] md:p-8">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
   <div><span className="mb-2 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.2em] text-cyan-300">Live tool dashboard · 11 skills</span><h2 className="text-2xl font-bold text-white md:text-3xl">Trader Skills</h2><p className="mt-2 max-w-2xl text-sm text-slate-300">Run the original Python research tools from THEUMTECH. Market data is public and may be delayed.</p></div>
   <a href="https://github.com/Jakeschincariol/day-trader-skill" target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-300 underline underline-offset-4">Source · MIT licence ↗</a>
  </div>
  <div className="mb-5 flex flex-wrap items-end gap-3">
   <label className="min-w-[180px] flex-1 text-xs text-slate-300">Ticker symbol<input value={ticker} onChange={e=>setTicker(e.target.value.toUpperCase())} maxLength={10} placeholder="AAPL" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"/></label>
   <div className="text-xs text-slate-400">Example: AAPL, MSFT, NVDA, TSLA</div>
  </div>
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
   {tools.map(t=><button key={t.id} onClick={()=>run(t.id)} disabled={loading} className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/60 ${active===t.id?"border-cyan-400/60 bg-cyan-400/10":"border-slate-700 bg-slate-900/70"} disabled:opacity-60`}>
    <div className="mb-3 flex items-center justify-between"><t.icon className="h-5 w-5 text-cyan-300"/><span className="font-mono text-[10px] text-slate-500">{t.cmd}</span></div><div className="text-sm font-semibold text-white">{t.name}</div><p className="mt-1 text-xs leading-relaxed text-slate-400">{t.desc}</p>
   </button>)}
  </div>
  <div className="mt-5 rounded-2xl border border-slate-700 bg-black/40 p-4">
   <div className="mb-3 flex items-center justify-between gap-3"><div className="flex items-center gap-2 text-sm font-semibold text-white"><Activity className="h-4 w-4 text-cyan-300"/>Tool output</div><button onClick={()=>run(active)} disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-60">{loading?<Loader2 className="h-4 w-4 animate-spin"/>:<Play className="h-4 w-4"/>}{loading?"Running…":"Run selected tool"}</button></div>
   {error&&<p className="mb-3 text-sm text-rose-300">{error}</p>}
   <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-emerald-200">{result||"Choose a tool above and run it. Results will appear here."}</pre>
  </div>
  <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-relaxed text-amber-100/80">Safety: this dashboard does not connect to a brokerage or submit orders. Order tickets are for review only. Paper trading is the intended default. This is educational software, not financial advice.</p>
 </motion.section>;
}
