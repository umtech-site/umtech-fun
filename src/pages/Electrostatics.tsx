import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Pause, Play, RotateCcw, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/components/ThemeContext";

export default function Electrostatics() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const W = 900, H = 420, cols = 9, rows = 5, marginX = 70, marginY = 60;
    const themeStyles = getComputedStyle(document.documentElement);
    const primary = themeStyles.getPropertyValue("--primary").trim() || "217 70% 50%";
    const primaryForeground = themeStyles.getPropertyValue("--primary-foreground").trim() || "0 0% 100%";
    const destructive = themeStyles.getPropertyValue("--destructive").trim() || "0 84% 60%";
    const destructiveForeground = themeStyles.getPropertyValue("--destructive-foreground").trim() || "0 0% 100%";
    const border = themeStyles.getPropertyValue("--border").trim() || "210 20% 88%";
    const spacingX = (W - 2 * marginX) / (cols - 1);
    const spacingY = (H - 2 * marginY) / (rows - 1);
    const ions = Array.from({ length: cols * rows }, (_, i) => ({
      x: marginX + (i % cols) * spacingX,
      y: marginY + Math.floor(i / cols) * spacingY,
      phase: Math.random() * Math.PI * 2,
      amp: 1.6 + Math.random() * 1.2,
      speed: 0.6 + Math.random() * 0.6,
      r: 10.5,
    }));
    const spawn = (initial: boolean) => {
      const angle = Math.random() * Math.PI * 2, speed = 0.7 + Math.random();
      return {
        x: initial ? Math.random() * W : (Math.random() < 0.5 ? 40 : W - 40),
        y: marginY + Math.random() * (H - 2 * marginY),
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        r: 5.6, trail: [] as { x: number; y: number }[],
      };
    };
    const electrons = Array.from({ length: 26 }, () => spawn(true));
    let t = 0, frame = 0, alive = true;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.strokeStyle = `hsl(${border} / 0.45)`;
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath(); ctx.moveTo(marginX - 30, marginY + r * spacingY);
        ctx.lineTo(W - marginX + 30, marginY + r * spacingY); ctx.stroke();
      }
      for (let c = 0; c < cols; c++) {
        ctx.beginPath(); ctx.moveTo(marginX + c * spacingX, marginY - 30);
        ctx.lineTo(marginX + c * spacingX, H - marginY + 30); ctx.stroke();
      }
      ctx.strokeStyle = `hsl(${primary} / 0.24)`;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const ion = ions[r * cols + c];
        if (c < cols - 1) { ctx.beginPath(); ctx.moveTo(ion.x, ion.y); ctx.lineTo(ions[r * cols + c + 1].x, ions[r * cols + c + 1].y); ctx.stroke(); }
        if (r < rows - 1) { ctx.beginPath(); ctx.moveTo(ion.x, ion.y); ctx.lineTo(ions[(r + 1) * cols + c].x, ions[(r + 1) * cols + c].y); ctx.stroke(); }
      }
      ctx.restore();
      for (const ion of ions) {
        const x = ion.x + Math.sin(t * ion.speed + ion.phase) * ion.amp;
        const y = ion.y + Math.cos(t * ion.speed * 0.9 + ion.phase * 1.3) * ion.amp;
        const g = ctx.createRadialGradient(x, y, 1, x, y, ion.r * 2.8);
        g.addColorStop(0, `hsl(${primary} / 0.98)`); g.addColorStop(0.45, `hsl(${primary} / 0.55)`); g.addColorStop(1, `hsl(${primary} / 0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, ion.r * 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `hsl(${primary})`; ctx.beginPath(); ctx.arc(x, y, ion.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `hsl(${primaryForeground})`; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("+", x, y + 0.5);
      }
      for (const e of electrons) {
        e.trail.forEach((p, i) => {
          ctx.fillStyle = `hsl(${destructive} / ${(i / e.trail.length) * 0.45})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, e.r * (0.4 + 0.6 * (i / e.trail.length)), 0, Math.PI * 2); ctx.fill();
        });
        const g = ctx.createRadialGradient(e.x, e.y, 1, e.x, e.y, e.r * 3.4);
        g.addColorStop(0, `hsl(${destructive} / 1)`); g.addColorStop(0.45, `hsl(${destructive} / 0.6)`); g.addColorStop(1, `hsl(${destructive} / 0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `hsl(${destructive})`; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `hsl(${destructiveForeground})`; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("–", e.x, e.y + 0.5);
      }
      ctx.strokeStyle = `hsl(${primary} / 0.18)`; ctx.lineWidth = 2; ctx.strokeRect(4, 4, W - 8, H - 8);
    };
    const loop = () => {
      if (!alive) return;
      if (running) {
        t += 0.016;
        for (const e of electrons) {
          e.x += e.vx; e.y += e.vy;
          if (e.x < 26 || e.x > W - 26) { e.x = Math.max(26, Math.min(W - 26, e.x)); e.vx *= -1; }
          if (e.y < 30 || e.y > H - 30) { e.y = Math.max(30, Math.min(H - 30, e.y)); e.vy *= -1; }
          if (Math.random() < 0.02) { const a = Math.atan2(e.vy, e.vx) + (Math.random() - 0.5) * 1.2; const s = Math.hypot(e.vx, e.vy); e.vx = Math.cos(a) * s; e.vy = Math.sin(a) * s; }
          e.trail.push({ x: e.x, y: e.y }); if (e.trail.length > 8) e.trail.shift();
        }
      }
      draw(); frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => { alive = false; cancelAnimationFrame(frame); };
  }, [running, resetKey, theme]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-5 text-foreground transition-colors duration-500">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex select-none items-center justify-center overflow-hidden">
        <span className="whitespace-nowrap rotate-[-12deg] text-[clamp(3rem,12vw,9rem)] font-extrabold tracking-[0.15em] text-transparent opacity-70 [-webkit-text-stroke:2px_hsl(var(--primary)/0.12)]">UM ACADEMY</span>
      </div>
      <div className="relative z-10 mx-auto max-w-5xl rounded-[2rem] border border-border bg-card/90 p-5 shadow-2xl backdrop-blur-xl md:p-7 transition-colors duration-500">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to topics
        </button>
        <section className="rounded-3xl border border-border bg-card/80 p-5 shadow-lg md:p-7">
          <h1 className="text-center text-2xl font-medium tracking-wide text-foreground">1. ELECTROSTATICS (Electric charges)</h1>
          <p className="mb-6 mt-2 text-center text-sm italic text-muted-foreground">Electrostatics = Study of electric charges at rest.</p>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border-l-4 border-primary bg-secondary/40 p-5">
              <h2 className="mb-3 text-lg font-semibold text-primary">⚡ 1. Electrification</h2>
              <p className="text-sm leading-7 text-foreground/90">Electrification means <strong>adding or removing electrons</strong> from an object.</p>
              <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-foreground/90">
                <li>Object <strong>gains electrons</strong> → becomes <strong className="text-destructive">negative (−)</strong></li>
                <li>Object <strong>loses electrons</strong> → becomes <strong className="text-primary">positive (+)</strong></li>
              </ul>
              <p className="mt-5 rounded-xl border border-dashed border-pink-300/40 bg-pink-300/10 p-4 text-sm text-primary"><strong>Remember:</strong> Same charges = <strong>Repel</strong> · Opposite charges = <strong>Attract</strong>.</p>
            </article>
            <article className="rounded-2xl border-l-4 border-primary bg-secondary/40 p-5">
              <h2 className="mb-3 text-lg font-semibold text-primary">🧲 3. Coulomb’s Law</h2>
              <p className="text-sm leading-7 text-foreground/90">Explains the <strong>force</strong> (attraction or repulsion) between two electric charges.</p>
              <div className="my-4 rounded-xl border border-border bg-muted p-4 text-center font-mono text-xl text-foreground">F = k · (q₁ q₂) / r²</div>
              <ul className="list-inside list-disc space-y-1 text-sm text-foreground/90">
                <li><strong>F</strong> = Electrostatic force</li><li><strong>k</strong> = Coulomb’s constant</li><li><strong>q₁, q₂</strong> = the two charges</li><li><strong>r</strong> = distance between charges</li>
              </ul>
              <p className="mt-4 rounded-xl border border-dashed border-pink-300/40 bg-pink-300/10 p-4 text-sm leading-6 text-primary"><strong>Easy concept:</strong><br />• Bigger charges → <strong>Greater force</strong><br />• Greater distance → <strong>Smaller force</strong><br />• Double the distance → Force becomes <strong>1/4</strong> (inverse square)</p>
            </article>
          </div>
        </section>
        <section className="mt-8">
          <h2 className="text-center text-2xl font-medium text-foreground">⚡ Why only electrons move in solids</h2>
          <p className="mb-5 mt-2 text-center text-sm italic text-muted-foreground">Positive ions (+) are locked in the lattice · negative electrons (–) are free to drift</p>
          <div className="rounded-3xl border border-border bg-muted p-2 shadow-inner">
            <canvas ref={canvasRef} width={900} height={420} className="block h-auto w-full rounded-2xl bg-background" />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-5 text-sm text-foreground/90">
            <span className="inline-flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">+</span> Positive ion (+) — locked, only vibrates</span>
            <span className="inline-flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-destructive font-bold text-destructive-foreground">−</span> Negative electron (–) — moves through lattice</span>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button onClick={() => setRunning(v => !v)} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-2.5 text-primary hover:bg-primary/20">
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? "Pause" : "Play"}
            </button>
            <button onClick={() => { setResetKey(v => v + 1); }} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-2.5 text-primary hover:bg-primary/20">
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-foreground/90"><strong className="text-primary">Watch:</strong> pink ions (+) only wiggle — red electrons (–) travel freely.</p>
        </section>

        <section className="mt-8 rounded-3xl border border-border bg-card/80 p-5 shadow-lg md:p-7">
          <h2 className="text-center text-2xl font-semibold text-foreground">Why positive charges don't move in solids</h2>
          <p className="mb-6 mt-3 text-center text-sm leading-7 text-foreground/90">
            In a solid, atoms or ion cores occupy a largely fixed lattice. They can <strong>vibrate around their positions</strong>, but they do not normally travel through the solid.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border-l-4 border-primary bg-secondary/40 p-5">
              <h3 className="mb-2 text-lg font-semibold text-primary">Positive charge centres (+)</h3>
              <p className="text-sm leading-7 text-foreground/90">
                In a metal, the positive ion cores (atomic nuclei together with their tightly bound inner electrons) remain near fixed lattice positions. The nuclei contain protons and neutrons and are very massive. The whole ion core can vibrate, but it does not drift freely through the metal.
              </p>
            </article>
            <article className="rounded-2xl border-l-4 border-destructive bg-secondary/40 p-5">
              <h3 className="mb-2 text-lg font-semibold text-destructive">Mobile electrons (−)</h3>
              <p className="text-sm leading-7 text-foreground/90">
                Metals contain delocalized outer (valence) electrons. These electrons are not tied to one individual atom and can move through the metal, producing electrical current when an electric field is applied.
              </p>
            </article>
          </div>

          <h3 className="mb-3 mt-7 text-lg font-semibold text-primary">Why don't positive charges drift through a metal?</h3>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead className="bg-purple-900/50 text-primary">
                <tr><th className="p-3 font-semibold">Reason</th><th className="p-3 font-semibold">Explanation</th></tr>
              </thead>
              <tbody className="divide-y divide-purple-400/15 text-foreground/90">
                <tr><td className="p-3 font-semibold">Mass</td><td className="p-3">A proton is about <strong>1,836 times</strong> as massive as an electron. Moving heavy ion cores is much harder than moving electrons.</td></tr>
                <tr><td className="p-3 font-semibold">Lattice binding</td><td className="p-3">Positive ion cores are held in the solid's lattice positions and normally only vibrate around them.</td></tr>
                <tr><td className="p-3 font-semibold">No mobile positive carriers</td><td className="p-3">Ordinary metals do not have free positive ions roaming through the solid; their positive ion cores remain in the lattice.</td></tr>
                <tr><td className="p-3 font-semibold">Mobile electrons</td><td className="p-3">Metals already have delocalized electrons that can move through the lattice and carry electrical current.</td></tr>
              </tbody>
            </table>
          </div>

          <p className="mt-5 rounded-xl border border-dashed border-pink-300/40 bg-pink-300/10 p-4 text-sm leading-7 text-primary">
            <strong>In short:</strong> The 1,836× proton-to-electron mass difference is one important reason, but not the only one. In a metal, positive ion cores are held in the lattice while delocalized electrons are mobile. This is why electrical current in ordinary metal wires is carried by electrons.
          </p>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">
            Note: This explanation describes electrical conduction in metals. Some other solids, such as ionic crystals and solid electrolytes, can conduct through mobile ions under suitable conditions.
          </p>
        </section>
      </div>
    </main>
  );
}
