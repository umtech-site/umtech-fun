import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, ChevronDown, Code2, Newspaper, ScanSearch, Timer,
  Target, TrendingUp, Wallet, ShieldCheck, Bell, FileSearch, Landmark,
} from "lucide-react";

const traderSkills = [
  { command: "/trader-scanner", name: "Chart Scanner", description: "Scans US stocks for chart setups, breakouts, flags and oversold bounces.", icon: ScanSearch },
  { command: "/trader-news", name: "News Monitor", description: "Tracks headlines and SEC filings for stocks on your watchlist.", icon: Newspaper },
  { command: "/trader-entry", name: "Entry Timer", description: "Monitors a setup and identifies a possible entry trigger.", icon: Timer },
  { command: "/trader-exit", name: "Exit Planner", description: "Plans a stop and target before a trade is considered.", icon: Target },
  { command: "/trader-timemachine", name: "Time Machine", description: "Replays historical intraday data to examine how a setup behaved.", icon: TrendingUp },
  { command: "/trader-budget", name: "Budget Manager", description: "Calculates position size from a chosen risk limit.", icon: Wallet },
  { command: "/trader-risk", name: "Risk Manager", description: "Checks proposed orders against configured risk limits.", icon: ShieldCheck },
  { command: "/trader-broker", name: "Order Executor", description: "Prepares an order ticket; the guide requires explicit approval and defaults to paper trading.", icon: Code2 },
  { command: "/trader-alerts", name: "Price Alerts", description: "Monitors selected prices, stops, targets and session reminders.", icon: Bell },
  { command: "/trader-analyst", name: "Earnings Analyst", description: "Summarizes company earnings information from SEC filings.", icon: FileSearch },
  { command: "/trader-pelosi", name: "Pelosi Tracker", description: "Tracks public congressional stock-trade disclosures.", icon: Landmark },
];

const TraderSkillsCard = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative mt-8 overflow-hidden rounded-3xl p-[1.5px]"
      style={{ boxShadow: "0 0 42px rgba(34,211,238,0.16)" }}
    >
      <div
        className="absolute inset-0 rounded-3xl opacity-80"
        style={{ background: "conic-gradient(from 0deg, #22d3ee, #3b82f6, #6366f1, #22d3ee)" }}
      />
      <div className="relative overflow-hidden rounded-3xl bg-background/90 p-6 backdrop-blur-2xl md:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative z-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <TrendingUp className="h-7 w-7" />
              </div>
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Open-source toolkit · 11 skills
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                  Trader Skills
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  A collection of Claude Code skills for scanning US stock charts, reviewing market news,
                  planning entries and exits, checking risk, and learning from historical trade simulations.
                </p>
              </div>
            </div>
            <a
              href="https://github.com/Jakeschincariol/day-trader-skill"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-primary to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-transform hover:-translate-y-0.5"
            >
              <Code2 className="h-4 w-4" />
              View GitHub Code
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Chart scanning", "News & SEC filings", "Entry / exit planning", "Risk controls", "Paper trading", "Historical replay"].map((tag) => (
              <span key={tag} className="rounded-full border border-border/70 bg-secondary/40 px-3 py-1.5 text-xs text-foreground/80">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 border-t border-border/60 pt-5">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-foreground"
            >
              {expanded ? "Hide all 11 skills" : "Explore all 11 skills"}
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {traderSkills.map((skill, index) => {
                      const Icon = skill.icon;
                      return (
                        <motion.article
                          key={skill.command}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.025 }}
                          className="rounded-xl border border-border/70 bg-secondary/25 p-4"
                        >
                          <div className="mb-2 flex items-center gap-2 text-primary">
                            <Icon className="h-4 w-4" />
                            <span className="font-mono text-[11px]">{skill.command}</span>
                          </div>
                          <h4 className="mb-1 text-sm font-semibold text-foreground">{skill.name}</h4>
                          <p className="text-xs leading-relaxed text-muted-foreground">{skill.description}</p>
                        </motion.article>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            Educational software only — not investment advice. Day trading can result in substantial losses.
            The project guide recommends keeping paper trading enabled and checking all information with your broker.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default TraderSkillsCard;
