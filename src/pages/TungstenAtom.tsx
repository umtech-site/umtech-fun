import { useState } from "react";
import { ArrowLeft, Atom, RotateCcw, Zap, BookOpen, FlaskConical } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BASE = [2, 8, 18, 32, 12, 2];
const SHELLS = ["K", "L", "M", "N", "O", "P"];
const BINDING = ["69.5 keV", "12.1 keV", "2.82 keV", "600 eV", "75 eV", "8 eV"];

function AtomView({ counts, charge, side }: { counts: number[]; charge: number; side: string }) {
  const radii = [42, 65, 88, 111, 134, 157];
  const colors = ["#60a5fa", "#34d399", "#fbbf24", "#fb7185", "#c084fc", "#fdba74"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[370px]">
      {radii.map((radius, s) => (
        <div key={s} className="absolute left-1/2 top-1/2 rounded-full border"
          style={{ width: radius * 2, height: radius * 2, transform: "translate(-50%,-50%)", borderColor: colors[s] + "80", boxShadow: `0 0 14px ${colors[s]}22` }}>
          {Array.from({ length: counts[s] }, (_, i) => {
            const angle = (i / Math.max(counts[s], 1)) * Math.PI * 2 - Math.PI / 2 + s * 0.27;
            return <span key={i} className="absolute h-2.5 w-2.5 rounded-full shadow-lg"
              style={{ left: `calc(50% + ${Math.cos(angle) * radius}px - 5px)`, top: `calc(50% + ${Math.sin(angle) * radius}px - 5px)`, background: colors[s], boxShadow: `0 0 10px ${colors[s]}` }} />;
          })}
          <span className="absolute -right-1 -top-3 text-[9px] font-bold" style={{ color: colors[s] }}>{SHELLS[s]}</span>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-rose-300/70 bg-rose-600 text-white shadow-[0_0_35px_#ef444488]">
        <span className="text-lg font-black">W</span><span className="text-[9px]">74 p⁺</span>
      </div>
      <div className={`absolute left-1/2 top-2 -translate-x-1/2 rounded-full border px-4 py-1 font-mono text-sm font-bold ${charge > 0 ? "border-rose-400/60 bg-rose-500/10 text-rose-300" : charge < 0 ? "border-fuchsia-400/60 bg-fuchsia-500/10 text-fuchsia-300" : "border-border bg-secondary text-foreground"}`}>
        {charge > 0 ? `+${charge}` : charge}
      </div>
      <p className="absolute bottom-0 left-0 right-0 text-center text-xs font-semibold tracking-[0.2em] text-muted-foreground">{side}</p>
    </div>
  );
}

export default function TungstenAtom() {
  const navigate = useNavigate();
  const [donor, setDonor] = useState([...BASE]);
  const [acceptor, setAcceptor] = useState([...BASE]);
  const [moved, setMoved] = useState(0);
  const transfer = (amount: number) => {
    const available = Math.min(amount, donor[5], 4 - moved);
    if (available <= 0) return;
    const nextDonor = [...donor], nextAcceptor = [...acceptor];
    nextDonor[5] -= available;
    nextAcceptor[5] += available;
    setDonor(nextDonor); setAcceptor(nextAcceptor); setMoved(moved + available);
  };
  const reset = () => { setDonor([...BASE]); setAcceptor([...BASE]); setMoved(0); };
  const donorCharge = moved, acceptorCharge = -moved;

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground transition-colors duration-500 md:px-6">
      <div className="mx-auto max-w-6xl">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/50 hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to topics
        </button>
        <header className="mb-7 rounded-3xl border border-border bg-card/80 p-6 text-center shadow-xl backdrop-blur-xl md:p-9">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Atom className="h-8 w-8" /></div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Saudi Commission · Radiology Technology</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">2. Tungsten Atom</h1>
          <p className="mt-3 text-sm italic text-muted-foreground md:text-base">Atomic structure, electron configuration, binding energy and ion formation</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
            {["Symbol W", "Atomic number 74", "74 protons", "74 electrons (neutral)"].map(x => <span key={x} className="rounded-full border border-border bg-secondary/60 px-3 py-1.5">{x}</span>)}
          </div>
        </header>

        <section className="rounded-3xl border border-border bg-card/80 p-5 shadow-lg md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="text-xl font-semibold">Interactive electron-transfer model</h2><p className="mt-1 text-xs text-muted-foreground">Select a transfer to see how electron loss and gain change the ion charge.</p></div>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">W · Z = 74</span>
          </div>
          <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-border bg-secondary/25 p-4"><AtomView counts={donor} charge={donorCharge} side="DONOR · TUNGSTEN" /></div>
            <div className="flex flex-col items-center gap-2 text-primary"><Zap className="h-7 w-7" /><span className="text-xs font-semibold">e⁻ transfer</span><span className="text-[10px] text-muted-foreground">left → right</span></div>
            <div className="rounded-2xl border border-border bg-secondary/25 p-4"><AtomView counts={acceptor} charge={acceptorCharge} side="ACCEPTOR · TUNGSTEN" /></div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button onClick={() => transfer(1)} disabled={moved >= 2} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-40"><Zap className="h-4 w-4" /> Transfer 1 e⁻</button>
            <button onClick={() => transfer(2)} disabled={moved >= 2} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/20 disabled:opacity-40"><Zap className="h-4 w-4" /> Transfer 2 e⁻</button>
            <button onClick={reset} className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40"><RotateCcw className="h-4 w-4" /> Reset neutral</button>
          </div>
          <div className="mt-5 rounded-2xl border border-border bg-muted/60 p-4 text-center font-mono text-sm md:text-base">
            W{donorCharge ? `⁺${donorCharge}` : "⁰"} <span className="text-muted-foreground">+</span> W{acceptorCharge ? `⁻${Math.abs(acceptorCharge)}` : "⁰"}
            <span className="mx-2 text-primary">·</span><span className="text-muted-foreground">{moved === 0 ? "No electron transferred" : `${moved} electron(s) transferred`}</span>
          </div>
          <p className="mt-3 text-center text-xs leading-6 text-muted-foreground">This is a simplified teaching model of charge bookkeeping, not a claim that two isolated tungsten atoms spontaneously exchange electrons.</p>
        </section>

        <section className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-card/80 p-5 md:p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-primary"><BookOpen className="h-5 w-5" /> Electron configuration</h2>
            <p className="text-sm leading-7 text-foreground/90">Neutral tungsten has 74 electrons. Its ground-state electron configuration is:</p>
            <p className="my-4 rounded-xl border border-primary/30 bg-primary/10 p-4 text-center font-mono text-sm font-bold text-primary">[Xe] 4f¹⁴ 5d⁴ 6s²</p>
            <div className="grid grid-cols-3 gap-2">{SHELLS.map((shell, i) => <div key={shell} className="rounded-xl border border-border bg-secondary/40 p-3 text-center"><span className="block text-xs text-muted-foreground">{shell} shell</span><strong className="mt-1 block text-lg">{BASE[i]}</strong><span className="text-[10px] text-muted-foreground">electrons</span></div>)}</div>
          </article>
          <article className="rounded-3xl border border-border bg-card/80 p-5 md:p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-primary"><FlaskConical className="h-5 w-5" /> Shell binding energies</h2>
            <p className="mb-4 text-sm leading-6 text-muted-foreground">Approximate shell binding energies shown in the supplied lesson material.</p>
            <div className="space-y-2">{SHELLS.map((shell, i) => <div key={shell} className="flex items-center justify-between rounded-xl border border-border bg-secondary/35 px-4 py-2.5 text-sm"><span className="font-semibold">{shell} shell</span><span className="font-mono text-primary">{BINDING[i]}</span></div>)}</div>
          </article>
        </section>

        <section className="mt-6 rounded-3xl border border-border bg-card/80 p-5 shadow-lg md:p-7">
          <h2 className="text-xl font-semibold">Ionization, electron affinity and ion formation</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border-l-4 border-rose-500 bg-secondary/40 p-5">
              <h3 className="font-semibold text-rose-400">1. Ionization energy · 9.38 eV</h3>
              <p className="mt-2 text-sm leading-7">Energy required to remove one electron from a neutral tungsten atom.</p>
              <p className="my-3 rounded-xl bg-background/70 p-3 text-center font-mono text-sm">W + 9.38 eV → W⁺ + e⁻</p>
              <p className="text-sm text-muted-foreground">After losing one electron: 74 protons and 73 electrons, giving a +1 charge.</p>
            </article>
            <article className="rounded-2xl border-l-4 border-fuchsia-500 bg-secondary/40 p-5">
              <h3 className="font-semibold text-fuchsia-400">2. Electron affinity · ≈ 0.82 eV</h3>
              <p className="mt-2 text-sm leading-7">Energy released when a neutral atom accepts an extra electron (approximate value).</p>
              <p className="my-3 rounded-xl bg-background/70 p-3 text-center font-mono text-sm">W + e⁻ → W⁻</p>
              <p className="text-sm text-muted-foreground">After gaining one electron: 74 protons and 75 electrons, giving a −1 charge.</p>
            </article>
          </div>
          <h3 className="mb-3 mt-7 text-lg font-semibold">Important terms</h3>
          <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[440px] text-left text-sm"><thead className="bg-secondary text-primary"><tr><th className="p-3">Term</th><th className="p-3">Meaning</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="p-3 font-semibold">Cation</td><td className="p-3">Positively charged ion; formed by losing electrons.</td></tr><tr><td className="p-3 font-semibold">Anion</td><td className="p-3">Negatively charged ion; formed by gaining electrons.</td></tr><tr><td className="p-3 font-semibold">Oxidation</td><td className="p-3">Loss of electrons.</td></tr><tr><td className="p-3 font-semibold">Reduction</td><td className="p-3">Gain of electrons.</td></tr></tbody></table></div>
          <div className="mt-5 rounded-xl border border-dashed border-primary/40 bg-primary/10 p-4 text-sm leading-7"><strong className="text-primary">Exam reminder:</strong> Lose electrons → oxidation → positive charge. Gain electrons → reduction → negative charge. Electron volt (eV) is a unit of energy, not electrical charge.</div>
          <div className="mt-5 rounded-2xl border border-violet-400/30 bg-violet-500/5 p-5"><p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Quick exam question</p><p className="mt-2 text-sm">If a neutral tungsten atom loses 2 electrons, what is its charge?</p><p className="mt-2 text-xs text-muted-foreground">Answer: +2 (74 protons and 72 electrons).</p></div>
        </section>
      </div>
    </main>
  );
}
