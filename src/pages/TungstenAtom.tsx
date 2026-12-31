import { useMemo, useState } from "react";
import { ArrowLeft, Atom, Pause, Play, RotateCcw, Zap, BookOpen, FlaskConical, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BASE = [2, 8, 18, 32, 12, 2];
const SHELLS = ["K", "L", "M", "N", "O", "P"];
const BINDING = ["69.5 keV", "12.1 keV", "2.82 keV", "600 eV", "75 eV", "8 eV"];
const COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#fb7185", "#c084fc", "#fdba74"];
const RADII = [11, 16, 21, 26, 31, 36];

function AtomScene({ counts, running, charge }: { counts: number[]; running: boolean; charge: number }) {
  const electronTotal = counts.reduce((a, b) => a + b, 0);
  return (
    <div className="tungsten-scene relative mx-auto flex aspect-square w-full max-w-[510px] items-center justify-center overflow-hidden rounded-[2rem] border border-border/70 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/.12),hsl(var(--background))_66%)]">
      <div className="atom-aura absolute h-[76%] w-[76%] rounded-full" />
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(hsl(var(--primary)/.35) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      {RADII.map((radius, shellIndex) => (
        <div key={SHELLS[shellIndex]} className="atom-orbit absolute left-1/2 top-1/2"
          style={{
            width: `${radius * 2.15}%`, height: `${radius * 2.15}%`,
            marginLeft: `-${radius * 1.075}%`, marginTop: `-${radius * 1.075}%`,
            borderColor: COLORS[shellIndex] + "88",
            boxShadow: `0 0 18px ${COLORS[shellIndex]}22, inset 0 0 15px ${COLORS[shellIndex]}10`,
            transform: `rotateX(68deg) rotateY(${shellIndex * 29 + 8}deg)`,
            animation: `orbit-spin ${18 + shellIndex * 5}s linear infinite`,
            animationPlayState: running ? "running" : "paused",
          }}>
          {Array.from({ length: counts[shellIndex] }, (_, electronIndex) => {
            const angle = (electronIndex / Math.max(counts[shellIndex], 1)) * Math.PI * 2;
            return <span key={electronIndex} className="atom-electron absolute left-1/2 top-1/2"
              style={{
                background: COLORS[shellIndex],
                boxShadow: `0 0 8px 2px ${COLORS[shellIndex]}, 0 0 18px ${COLORS[shellIndex]}99`,
                left: `calc(50% + ${Math.cos(angle) * 50}%)`,\n                top: `calc(50% + ${Math.sin(angle) * 50}%)`,\n                transform: "translate(-50%,-50%)",
              }} />;
          })}
          <span className="absolute -right-3 -top-3 rounded-full border px-2 py-0.5 text-[10px] font-black"
            style={{ color: COLORS[shellIndex], borderColor: COLORS[shellIndex] + "66", background: "hsl(var(--background)/.88)" }}>
            {SHELLS[shellIndex]} · {counts[shellIndex]}
          </span>
        </div>
      ))}
      <div className="nucleus-core relative z-10 flex h-[22%] w-[22%] flex-col items-center justify-center rounded-full border border-rose-200/70 bg-[radial-gradient(circle_at_35%_28%,#fda4af,#e11d48_55%,#881337)] text-white shadow-[0_0_28px_#fb7185aa,0_0_70px_#e11d4844]">
        <div className="absolute inset-[12%] rounded-full border border-white/30" />
        <span className="relative text-3xl font-black tracking-tight">W</span>
        <span className="relative text-[10px] font-bold">74 p⁺</span>
      </div>
      <div className="absolute left-4 top-4 rounded-xl border border-border/70 bg-card/80 px-3 py-2 backdrop-blur-md">
        <p className="text-[9px] font-bold uppercase tracking-[.2em] text-muted-foreground">Tungsten atom</p>
        <p className="font-mono text-lg font-bold text-foreground">W{charge > 0 ? `⁺${charge}` : charge < 0 ? `⁻${Math.abs(charge)}` : "⁰"}</p>
      </div>
      <div className="absolute bottom-4 right-4 rounded-xl border border-border/70 bg-card/80 px-3 py-2 text-right backdrop-blur-md">
        <p className="text-[9px] font-bold uppercase tracking-[.15em] text-muted-foreground">Electrons</p>
        <p className="font-mono text-lg font-bold text-primary">{electronTotal} <span className="text-xs text-muted-foreground">/ 74</span></p>
      </div>
      {!running && <div className="absolute bottom-4 left-4 rounded-full bg-card/90 px-3 py-1 text-[10px] font-semibold text-muted-foreground">Animation paused</div>}
    </div>
  );
}

export default function TungstenAtom() {
  const navigate = useNavigate();
  const [running, setRunning] = useState(true);
  const [charge, setCharge] = useState(0);
  const counts = useMemo(() => {
    const next = [...BASE];
    next[5] = Math.max(0, Math.min(4, BASE[5] - charge));
    return next;
  }, [charge]);
  const electronTotal = counts.reduce((a, b) => a + b, 0);
  const reset = () => setCharge(0);
  const removeElectron = () => setCharge(v => Math.min(2, v + 1));
  const addElectron = () => setCharge(v => Math.max(-2, v - 1));

  return (
    <main className="min-h-screen overflow-hidden bg-background px-4 py-6 text-foreground transition-colors duration-500 md:px-6">
      <style>{`
        @keyframes orbit-spin { from { rotate: 0deg; } to { rotate: 360deg; } }
        @keyframes nucleus-pulse { 0%,100% { transform: scale(.96); filter: brightness(1); } 50% { transform: scale(1.04); filter: brightness(1.18); } }
        @keyframes electron-pulse { 0%,100% { scale: .82; opacity: .82; } 50% { scale: 1.22; opacity: 1; } }
        @keyframes aura-breathe { 0%,100% { transform: scale(.88); opacity: .35; } 50% { transform: scale(1.12); opacity: .72; } }
        .atom-orbit { border-width: 1px; border-style: solid; border-radius: 9999px; transform-style: preserve-3d; }
        .atom-electron { width: 7px; height: 7px; border-radius: 9999px; margin-left: -3.5px; margin-top: -3.5px; animation: electron-pulse 2.2s ease-in-out infinite; }
        .atom-electron:nth-child(3n) { animation-delay: -.7s; }
        .atom-electron:nth-child(4n) { animation-delay: -1.3s; }
        .nucleus-core { animation: nucleus-pulse 3.4s ease-in-out infinite; }
        .atom-aura { background: radial-gradient(circle, hsl(var(--primary)/.16), transparent 68%); animation: aura-breathe 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .atom-orbit,.atom-electron,.nucleus-core,.atom-aura { animation: none !important; } }
      `}</style>
      <div className="mx-auto max-w-6xl">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/50 hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to topics
        </button>
        <header className="mb-7 overflow-hidden rounded-3xl border border-border bg-card/80 p-6 text-center shadow-xl backdrop-blur-xl md:p-9">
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
            <div><p className="mb-1 text-xs font-bold uppercase tracking-[.2em] text-primary">3D atomic visualizer</p><h2 className="text-xl font-semibold">Explore the tungsten atom</h2><p className="mt-1 text-xs text-muted-foreground">Watch the electron shells rotate around the nucleus.</p></div>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">W · Z = 74</span>
          </div>
          <div className="grid items-center gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <AtomScene counts={counts} running={running} charge={charge} />
            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-secondary/30 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> Animation controls</div>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setRunning(v => !v)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition hover:brightness-110">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? "Pause" : "Play"}</button>
                  <button onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold transition hover:border-primary/50"><RotateCcw className="h-4 w-4" /> Reset atom</button>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/30 p-4">
                <h3 className="mb-1 text-sm font-semibold">Change the ion charge</h3>
                <p className="mb-3 text-xs leading-5 text-muted-foreground">Remove an electron to make a positive ion, or add one to make a negative ion.</p>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={removeElectron} disabled={charge >= 2} className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-3 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/20 disabled:opacity-40">− Remove e⁻</button>
                  <button onClick={addElectron} disabled={charge <= -2} className="rounded-xl border border-sky-400/40 bg-sky-500/10 px-3 py-3 text-sm font-semibold text-sky-400 transition hover:bg-sky-500/20 disabled:opacity-40">+ Add e⁻</button>
                </div>
                <div className="mt-3 rounded-xl bg-background/80 p-3 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Current charge</p>
                  <p className="mt-1 font-mono text-2xl font-black text-primary">{charge > 0 ? `+${charge}` : charge}</p>
                  <p className="mt-1 text-xs text-muted-foreground">74 protons · {electronTotal} electrons</p>
                </div>
              </div>
              <p className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-3 text-xs leading-5 text-muted-foreground">Teaching visualization: electron dots are illustrative and not to scale. Real electrons are described by quantum orbitals, not fixed circular tracks.</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {SHELLS.map((shell, i) => <div key={shell} className="rounded-xl border border-border bg-secondary/35 p-3 text-center"><span className="mx-auto mb-2 block h-2 w-8 rounded-full" style={{ background: COLORS[i], boxShadow: `0 0 10px ${COLORS[i]}` }} /><span className="block text-xs text-muted-foreground">{shell} shell</span><strong className="mt-1 block text-lg">{counts[i]}</strong><span className="text-[10px] text-muted-foreground">electrons</span></div>)}
          </div>
        </section>

        <section className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-card/80 p-5 md:p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-primary"><BookOpen className="h-5 w-5" /> Electron configuration</h2>
            <p className="text-sm leading-7 text-foreground/90">Neutral tungsten has 74 electrons. Its ground-state electron configuration is:</p>
            <p className="my-4 rounded-xl border border-primary/30 bg-primary/10 p-4 text-center font-mono text-sm font-bold text-primary">[Xe] 4f¹⁴ 5d⁴ 6s²</p>
            <p className="text-xs leading-6 text-muted-foreground">Shell distribution: 2, 8, 18, 32, 12, 2.</p>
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
