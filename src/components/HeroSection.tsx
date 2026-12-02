import { motion } from "framer-motion";
import { Cpu, Sparkles, Zap, ArrowRight, Laptop, Wifi, CircuitBoard } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden section-padding">
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
        {/* LEFT — Premium content card */}
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl p-[1.5px]"
            style={{ boxShadow: "0 0 50px rgba(34,211,238,0.25)" }}
          >
            {/* rotating neon border */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-80"
              style={{ background: "conic-gradient(from 0deg, #22d3ee, #3b82f6, #3b82f6, #6366f1, #22d3ee)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />

            <div className="relative rounded-3xl bg-background/85 p-8 backdrop-blur-2xl md:p-12 text-center lg:text-left">
              {/* glow blobs */}
              <div className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 opacity-20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 opacity-15 blur-3xl" />

              <div className="relative z-10">
                {/* Eyebrow chips */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="mb-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
                >
                  {[
                    { icon: Cpu, label: "Technology" },
                    { icon: Sparkles, label: "Education" },
                    { icon: Zap, label: "Innovation" },
                  ].map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm"
                    >
                      <chip.icon className="h-3 w-3 text-primary" />
                      {chip.label}
                    </span>
                  ))}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mb-6 font-display text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl"
                >
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                    THEUM
                  </span>
                  <span className="text-foreground">TECH</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl mx-auto lg:mx-0"
                >
                  Building future digital ecosystems for commerce, education, and advanced technology.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                  className="flex flex-wrap items-center justify-center gap-4 lg:justify-start"
                >
                  <motion.a
                    href="#ecosystem"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30"
                  >
                    <span className="relative z-10">Explore Ecosystem</span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 transition-transform duration-500 group-hover:translate-x-0" />
                  </motion.a>

                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    Learn more
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Futuristic laptop visual */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative">
            {/* glow ring */}
            <motion.div
              className="absolute inset-0 -m-10 rounded-full opacity-60 blur-3xl"
              style={{ background: "conic-gradient(from 0deg, #22d3ee, #3b82f6, #6366f1, #22d3ee)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />

            {/* floating orbital icons */}
            {[
              { Icon: Wifi, angle: 0, delay: 0 },
              { Icon: CircuitBoard, angle: 90, delay: 0.5 },
              { Icon: Cpu, angle: 180, delay: 1 },
              { Icon: Sparkles, angle: 270, delay: 1.5 },
            ].map(({ Icon, angle, delay }, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 z-20"
                style={{
                  transform: `rotate(${angle}deg) translate(160px) rotate(-${angle}deg)`,
                  marginLeft: -18,
                  marginTop: -18,
                }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay, ease: "easeInOut" }}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-background/80 backdrop-blur-md shadow-lg">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </motion.div>
            ))}

            {/* laptop card */}
            <motion.div
              className="relative animate-float"
              whileHover={{ scale: 1.03, rotateY: 6 }}
              transition={{ type: "spring", stiffness: 150 }}
              style={{ perspective: 1000 }}
            >
              <div className="relative w-[320px] md:w-[400px]">
                {/* screen */}
                <div className="relative rounded-2xl border border-border/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-3 shadow-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-gradient-to-br from-cyan-500/20 via-blue-600/30 to-indigo-500/20">
                    {/* screen grid */}
                    <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                    {/* glow scan line */}
                    <motion.div
                      className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent"
                      animate={{ y: ["-80px", "260px"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                    {/* center logo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_40px_rgba(34,211,238,0.6)]"
                      >
                        <Cpu className="h-10 w-10 text-white" />
                      </motion.div>
                    </div>
                    {/* corner stats */}
                    <div className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-1 text-[9px] font-mono text-cyan-300 backdrop-blur-sm">
                      ● SYSTEM ONLINE
                    </div>
                    <div className="absolute right-3 top-3 rounded-md bg-black/40 px-2 py-1 text-[9px] font-mono text-indigo-300 backdrop-blur-sm">
                      AI v4.2
                    </div>
                  </div>
                  {/* webcam dot */}
                  <div className="absolute left-1/2 top-1.5 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-400/80" />
                </div>
                {/* base */}
                <div className="relative mx-auto h-3 w-[110%] -translate-y-px rounded-b-2xl bg-gradient-to-b from-slate-700 to-slate-900 shadow-xl">
                  <div className="absolute left-1/2 top-1 h-0.5 w-16 -translate-x-1/2 rounded-full bg-slate-600" />
                </div>
                {/* reflection */}
                <div className="mx-auto mt-2 h-8 w-3/4 rounded-full bg-cyan-400/20 blur-2xl" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
