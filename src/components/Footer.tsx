import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Twitter, Linkedin, Github, Sparkles, ArrowUp } from "lucide-react";

const socials = [
  { Icon: Twitter, label: "Twitter", href: "#", grad: "from-cyan-400 to-blue-500" },
  { Icon: Linkedin, label: "LinkedIn", href: "#", grad: "from-blue-500 to-indigo-500" },
  { Icon: Github, label: "GitHub", href: "#", grad: "from-indigo-500 to-sky-500" },
];

const contacts = [
  { Icon: Phone, label: "+92 307 2441718", href: "tel:+923072441718" },
  { Icon: Mail, label: "umairdimension@gmail.com", href: "mailto:umairdimension@gmail.com" },
  { Icon: MapPin, label: "United States", href: null },
];

const Footer = () => (
  <footer className="relative section-padding pt-8 pb-10">
    <div className="mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl p-[1.5px]"
        style={{ boxShadow: "0 0 50px rgba(34,211,238,0.2)" }}
      >
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-70"
          style={{ background: "conic-gradient(from 0deg, #22d3ee, #3b82f6, #3b82f6, #6366f1, #22d3ee)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative overflow-hidden rounded-3xl bg-background/85 p-8 backdrop-blur-2xl md:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 opacity-15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 opacity-15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />

          <div className="relative z-10 grid gap-10 md:grid-cols-3">
            {/* Brand */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-primary" />
                Future Tech Platform
              </span>
              <div className="mt-4 font-display text-3xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                  THEUM
                </span>
                <span className="text-foreground">TECH</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Building tomorrow's digital ecosystem — commerce, education and advanced technology, unified.
              </p>
            </div>

            {/* Contact */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Get in touch</p>
              <div className="space-y-3">
                {contacts.map(({ Icon, label, href }) => {
                  const inner = (
                    <span className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-background/60 transition-all group-hover:border-primary/50 group-hover:bg-primary/10">
                        <Icon className="h-3.5 w-3.5 text-primary" />
                      </span>
                      {label}
                    </span>
                  );
                  return href ? (
                    <a key={label} href={href} className="block">{inner}</a>
                  ) : (
                    <div key={label}>{inner}</div>
                  );
                })}
              </div>
            </div>

            {/* Social + back to top */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Connect</p>
              <div className="flex gap-3">
                {socials.map(({ Icon, label, href, grad }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={label}
                    className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background/60 backdrop-blur-sm"
                  >
                    <span className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-0 transition-opacity group-hover:opacity-100`} />
                    <Icon className="relative z-10 h-4 w-4 text-foreground transition-colors group-hover:text-white" />
                  </motion.a>
                ))}
              </div>

              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-primary"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Back to top
              </a>
            </div>
          </div>

          {/* Divider + copyright */}
          <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/40 pt-6 md:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} THEUMTECH — Future Technology Platform. All rights reserved.
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground/70">
              Crafted with precision · v1.0
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
