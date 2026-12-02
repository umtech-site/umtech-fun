import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Languages, Mic, BookOpen, Sparkles, Globe2, MessageCircle, Headphones, ArrowRight } from "lucide-react";

const languageCourses = [
  {
    code: "EN",
    name: "English",
    flag: "🇬🇧",
    tagline: "Global Business & Fluency",
    description: "Master conversational and professional English with AI tutors, accent training, and real-world dialogues.",
    level: "Beginner → Advanced",
    lessons: 120,
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    glow: "rgba(56,189,248,0.5)",
  },
  {
    code: "DE",
    name: "German",
    flag: "🇩🇪",
    tagline: "Precision & Engineering Mind",
    description: "Learn German grammar, pronunciation, and culture through immersive AI conversations and smart vocabulary drills.",
    level: "A1 → C2 Certified",
    lessons: 140,
    gradient: "from-sky-400 via-sky-500 to-indigo-600",
    glow: "rgba(56,189,248,0.5)",
  },
];


const floatingIcons = [
  { Icon: Globe2, x: "8%", y: "18%", delay: 0 },
  { Icon: Languages, x: "82%", y: "14%", delay: 0.6 },
  { Icon: Mic, x: "12%", y: "72%", delay: 1.2 },
  { Icon: BookOpen, x: "85%", y: "70%", delay: 1.8 },
  { Icon: MessageCircle, x: "50%", y: "8%", delay: 2.4 },
  { Icon: Headphones, x: "50%", y: "88%", delay: 3.0 },
];

const langChips = ["EN", "中文", "ES", "FR", "日本", "AR", "DE", "हिन्दी"];

const LanguageLearningStudioCard = () => {
  const navigate = useNavigate();
  const [showCourses, setShowCourses] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative mt-12"
    >
      {/* Neon gradient border wrapper */}
      <div className="group relative overflow-hidden rounded-3xl p-[1.5px]">
        {/* Animated gradient border */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-80"
          style={{
            background:
              "conic-gradient(from 0deg, hsl(var(--primary)), #22d3ee, #3b82f6, #6366f1, hsl(var(--primary)))",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative overflow-hidden rounded-3xl bg-background/80 backdrop-blur-2xl"
        >
          {/* Background glow blobs */}
          <div className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.08),transparent_60%)]" />

          {/* Grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Floating icons */}
          {floatingIcons.map(({ Icon, x, y, delay }, i) => (
            <motion.div
              key={i}
              className="pointer-events-none absolute hidden md:block"
              style={{ left: x, top: y }}
              animate={{ y: [0, -14, 0], opacity: [0.35, 0.85, 0.35] }}
              transition={{ duration: 4.5, repeat: Infinity, delay, ease: "easeInOut" }}
            >
              <div className="rounded-xl border border-primary/30 bg-background/40 p-2.5 backdrop-blur-md shadow-[0_0_20px_hsl(var(--primary)/0.25)]">
                <Icon className="h-4 w-4 text-primary" />
              </div>
            </motion.div>
          ))}

          <div className="relative grid gap-10 p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
            {/* LEFT — content */}
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                <Sparkles className="h-3 w-3" />
                AI Ecosystem
              </div>

              <h3 className="mb-3 font-display text-3xl font-bold leading-tight md:text-4xl">
                Language Learning{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-primary to-indigo-400 bg-clip-text text-transparent">
                  Studio
                </span>
              </h3>

              <p className="mb-5 text-sm font-medium text-primary/80 md:text-base">
                AI-powered multilingual learning ecosystem
              </p>

              <p className="mb-7 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                Master languages through immersive AI conversations, smart pronunciation training,
                vocabulary expansion, and real-time interactive learning.
              </p>

              {/* Language chips */}
              <div className="mb-7 flex flex-wrap gap-2">
                {langChips.map((l, i) => (
                  <motion.span
                    key={l}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-lg border border-border/60 bg-secondary/40 px-2.5 py-1 text-xs font-medium text-foreground/80 backdrop-blur-sm"
                  >
                    {l}
                  </motion.span>
                ))}
              </div>

              <motion.button
                onClick={() => setShowCourses((v) => !v)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-primary to-indigo-500 px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_hsl(var(--primary)/0.45)] transition-shadow hover:shadow-[0_0_45px_hsl(var(--primary)/0.7)]"
              >
                <Sparkles className="h-4 w-4" />
                {showCourses ? "Hide Courses" : "Start Learning"}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
              </motion.button>
            </div>

            {/* RIGHT — AI brain visual */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="relative h-64 w-64 md:h-72 md:w-72">
                {/* Rotating rings */}
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border"
                    style={{
                      borderColor: `hsl(var(--primary) / ${0.35 - i * 0.1})`,
                      margin: `${i * 18}px`,
                    }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 18 + i * 6, repeat: Infinity, ease: "linear" }}
                  >
                    <div
                      className="absolute h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]"
                      style={{ top: -4, left: "50%" }}
                    />
                  </motion.div>
                ))}

                {/* Pulsing glow */}
                <motion.div
                  className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-400/30 via-primary/30 to-indigo-500/30 blur-2xl"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Core brain */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-primary/40 bg-background/70 backdrop-blur-xl shadow-[0_0_60px_hsl(var(--primary)/0.5)]">
                    <Brain className="h-12 w-12 text-primary" />
                    <motion.div
                      className="absolute inset-0 rounded-full border border-primary/50"
                      animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Revealed course cards */}
      <AnimatePresence>
        {showCourses && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {languageCourses.map((c, i) => (
                <motion.div
                  key={c.code}
                  initial={{ opacity: 0, y: 30, rotateX: -10 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl border border-border/60 bg-background/70 p-7 backdrop-blur-xl"
                  style={{ boxShadow: `0 0 40px ${c.glow}` }}
                >
                  <div
                    className={`pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${c.gradient} opacity-30 blur-3xl transition-opacity group-hover:opacity-60`}
                  />
                  <div className="relative z-10">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-background/60 text-2xl backdrop-blur-md">
                          {c.flag}
                        </div>
                        <div>
                          <h4 className="font-display text-xl font-bold text-foreground">{c.name}</h4>
                          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">{c.code} · Course</p>
                        </div>
                      </div>
                      <span className={`rounded-full bg-gradient-to-r ${c.gradient} px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-lg`}>
                        AI Tutor
                      </span>
                    </div>

                    <p className="mb-2 text-sm font-medium text-primary/90">{c.tagline}</p>
                    <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{c.description}</p>

                    <div className="mb-5 flex flex-wrap gap-3 text-xs">
                      <span className="rounded-lg border border-border/60 bg-secondary/40 px-3 py-1.5 text-foreground/80">
                        {c.level}
                      </span>
                      <span className="rounded-lg border border-border/60 bg-secondary/40 px-3 py-1.5 text-foreground/80">
                        {c.lessons} lessons
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        if (c.code === "DE") navigate("/learn/german");
                      }}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${c.gradient} px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-shadow hover:shadow-xl`}
                    >
                      Enroll in {c.name}
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LanguageLearningStudioCard;
