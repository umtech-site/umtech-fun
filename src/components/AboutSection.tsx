import { motion } from "framer-motion";
import { Sparkles, Globe2, Cpu, GraduationCap, ShieldCheck, Rocket } from "lucide-react";

const stats = [
  { value: "10+", label: "Ecosystem Modules", icon: Globe2 },
  { value: "AI", label: "Driven Platform", icon: Cpu },
  { value: "24/7", label: "Global Access", icon: ShieldCheck },
  { value: "∞", label: "Future Scale", icon: Rocket },
];

const pillars = [
  { icon: Globe2, label: "Commerce", grad: "from-cyan-400 to-blue-500" },
  { icon: GraduationCap, label: "Education", grad: "from-indigo-500 to-sky-500" },
  { icon: Cpu, label: "Technology", grad: "from-emerald-400 to-indigo-500" },
];

const AboutSection = () => (
  <section id="about" className="relative section-padding">
    <div className="pointer-events-none absolute left-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
    <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]" />

    <div className="relative z-10 mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-primary">About Us</p>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          About{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
            THEUMTECH
          </span>
        </h2>
      </motion.div>

      {/* Premium card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl p-[1.5px]"
        style={{ boxShadow: "0 0 50px rgba(99,102,241,0.25)" }}
      >
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-80"
          style={{ background: "conic-gradient(from 0deg, #22d3ee, #3b82f6, #3b82f6, #6366f1, #22d3ee)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative overflow-hidden rounded-3xl bg-background/85 p-8 backdrop-blur-2xl md:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 opacity-20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 opacity-20 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />

          <div className="relative z-10 grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
            {/* Left: copy */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-primary" />
                Our Mission
              </span>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">
                THEUMTECH is a visionary technology ecosystem dedicated to bridging the gap between{" "}
                <span className="text-foreground">commerce</span>,{" "}
                <span className="text-foreground">education</span>, and{" "}
                <span className="text-foreground">emerging technology</span>. We empower people and
                businesses with cutting-edge digital solutions, AI-driven tools, and premium learning
                experiences — building the foundation for tomorrow's digital world.
              </p>

              {/* Pillars */}
              <div className="mt-7 flex flex-wrap gap-3">
                {pillars.map((p) => (
                  <motion.div
                    key={p.label}
                    whileHover={{ y: -3, scale: 1.04 }}
                    className="flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-2 backdrop-blur-sm"
                  >
                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${p.grad}`}>
                      <p.icon className="h-3.5 w-3.5 text-white" />
                    </span>
                    <span className="text-sm font-medium text-foreground">{p.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: stat grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-border/60 bg-background/60 p-5 backdrop-blur-sm"
                >
                  <div className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-gradient-to-br from-cyan-400/30 to-indigo-500/30 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                  <s.icon className="mb-3 h-5 w-5 text-primary" />
                  <div className="font-display text-3xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
