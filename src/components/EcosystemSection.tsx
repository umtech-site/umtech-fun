import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LanguageLearningStudioCard from "./LanguageLearningStudioCard";
import MedicalELearningCard from "./MedicalELearningCard";
import {
  ShoppingBag, GraduationCap, Rocket, X, BookOpen, Heart, Stethoscope,
  Monitor, Shirt, ShoppingCart, ArrowLeft, Scan, Radio, Atom, Bone,
  Radiation, Eye, Activity, BrainCircuit, Waves, CircleDot, Zap, Microscope, BadgeCheck
} from "lucide-react";

interface SubCategory {
  label: string;
  icon: typeof BookOpen;
  description: string;
  children?: SubCategory[];
}

const radiologySubjects: SubCategory[] = [
  { label: "CT Scan", icon: Scan, description: "Computed Tomography imaging techniques, cross-sectional anatomy & protocols" },
  { label: "Ultrasound", icon: Waves, description: "Sonography principles, diagnostic imaging & Doppler techniques" },
  { label: "MRI", icon: BrainCircuit, description: "Magnetic Resonance Imaging physics, sequences & clinical applications" },
  { label: "DEXA Scan", icon: Bone, description: "Dual-energy X-ray Absorptiometry for bone density measurement" },
  { label: "Nuclear Medicine", icon: Atom, description: "Radioactive tracers, PET scans & therapeutic nuclear procedures" },
  { label: "X-Ray", icon: Radiation, description: "Radiographic positioning, exposure techniques & image evaluation" },
  { label: "Fluoroscopy", icon: Eye, description: "Real-time X-ray imaging for dynamic studies & guided procedures" },
  { label: "Mammography", icon: CircleDot, description: "Specialized breast imaging techniques & screening protocols" },
  { label: "Angiography", icon: Activity, description: "Vascular imaging, catheter-based procedures & interventional radiology" },
  { label: "Radiation Therapy", icon: Zap, description: "Therapeutic radiation planning, dosimetry & patient care" },
  { label: "Radiobiology", icon: Microscope, description: "Biological effects of radiation on living tissue & safety principles" },
  { label: "Radiographic Pathology", icon: Radio, description: "Disease recognition on radiographic images & clinical correlation" },
];

const medicalCategories: SubCategory[] = [
  {
    label: "Radiology Technologist",
    icon: Scan,
    description: "Complete radiology technology program with all major imaging modalities",
    children: radiologySubjects,
  },
  {
    label: "Saudi Commission for Health Specialties",
    icon: BadgeCheck,
    description: "",
    children: [{ label: "Radiology Technology", icon: Scan, description: "Radiology technology exam preparation", children: [{ label: "1. Electrostatics", icon: Zap, description: "Electric charges at rest and Coulomb’s law" }, { label: "2. Tungsten Atom: Cation and Anion Formation", icon: Atom, description: "Interactive tungsten atom lesson: electron transfer, ionization, cation formation and anion formation" }] }],
  },
];

const educationCategories: SubCategory[] = [
  { label: "Quran Learning", icon: BookOpen, description: "Online Quran courses with certified teachers" },
  { label: "Ethics", icon: Heart, description: "Moral philosophy, professional ethics, and values" },
  {
    label: "Medical",
    icon: Stethoscope,
    description: "Medical sciences, health courses, and certifications",
    children: medicalCategories,
  },
];

const shopCategories: SubCategory[] = [
  { label: "Electronics", icon: Monitor, description: "Latest gadgets, smartphones, and tech accessories" },
  { label: "Clothing", icon: Shirt, description: "Premium fashion and modern apparel" },
  { label: "Shoes", icon: ShoppingCart, description: "Footwear collection for every occasion" },
  { label: "Undergarments", icon: ShoppingBag, description: "Comfort essentials and innerwear" },
  { label: "Pants & Trousers", icon: Shirt, description: "Formal, casual, and sportswear bottoms" },
  { label: "Shirts", icon: Shirt, description: "Dress shirts, casual tees, and designer tops" },
];

const ecosystemItems = [
  {
    title: "THEUMTECH Shop",
    description: "Luxury technology marketplace for future digital products and devices.",
    icon: ShoppingBag,
    categories: shopCategories,
  },
  {
    title: "THEUMTECH Education",
    description: "Advanced learning platform offering professional courses, digital training, and knowledge hubs.",
    icon: GraduationCap,
    categories: educationCategories,
  },
  {
    title: "Future Projects",
    description: "Research, AI tools, medical technology, and innovative software solutions currently in development.",
    icon: Rocket,
    categories: null,
  },
];

const timelineItems = [
  { label: "AI Research Tools", progress: 72 },
  { label: "Medical Technology", progress: 45 },
  { label: "Smart Infrastructure", progress: 30 },
  { label: "Quantum Computing SDK", progress: 15 },
];

interface BreadcrumbItem {
  label: string;
  categories: SubCategory[];
}

const EcosystemSection = () => {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState<number | null>(null);
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([]);
  const [currentCategories, setCurrentCategories] = useState<SubCategory[]>([]);

  const openModal = (index: number) => {
    setActiveModal(index);
    const cats = ecosystemItems[index].categories;
    if (cats) {
      setCurrentCategories(cats);
      setBreadcrumbs([{ label: ecosystemItems[index].title, categories: cats }]);
    } else {
      setCurrentCategories([]);
      setBreadcrumbs([]);
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    setBreadcrumbs([]);
    setCurrentCategories([]);
  };

  const drillDown = (cat: SubCategory) => {
    if (cat.label === "1. Electrostatics") {
      navigate("/scfhs/radiology-technology/electrostatics");
      return;
    }
    if (cat.label === "2. Tungsten Atom: Cation and Anion Formation") {
      navigate("/scfhs/radiology-technology/tungsten-atom");
      return;
    }
    if (cat.label === "X-Ray") {
      navigate("/radiology");
      return;
    }
    if (cat.label === "MRI") {
      navigate("/radiology/mri");
      return;
    }
    if (cat.label === "Shirts") {
      navigate("/shop/male/shirts");
      return;
    }
    if (radiologySubjects.some((s) => s.label === cat.label)) {
      navigate(
        `/radiology/modality/${cat.label.toLowerCase().replace(/\s+/g, "-")}`
      );
      return;
    }
    if (cat.children && cat.children.length > 0) {
      setBreadcrumbs((prev) => [...prev, { label: cat.label, categories: cat.children! }]);
      setCurrentCategories(cat.children);
    }
  };

  const navigateBreadcrumb = (index: number) => {
    const newBreadcrumbs = breadcrumbs.slice(0, index + 1);
    setBreadcrumbs(newBreadcrumbs);
    setCurrentCategories(newBreadcrumbs[newBreadcrumbs.length - 1].categories);
  };

  const goBack = () => {
    if (breadcrumbs.length > 1) {
      navigateBreadcrumb(breadcrumbs.length - 2);
    }
  };

  // Determine if we're showing radiology-level subjects (large grid)
  const isDeepLevel = breadcrumbs.length >= 3;

  return (
    <section id="ecosystem" className="relative section-padding">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-primary">Our Ecosystem</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Built for the <span className="text-gradient">Future</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {ecosystemItems.map((item, i) => {
            const previewCats = item.categories?.slice(0, 4) ?? [];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                onClick={() => openModal(i)}
                whileHover={{ y: -6 }}
                className="group relative cursor-pointer overflow-hidden rounded-3xl p-[1.5px]"
                style={{ boxShadow: "var(--shadow-glow)" }}
              >
                {/* Rotating unified cyan→blue→indigo border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-70"
                  style={{ background: "conic-gradient(from 0deg, hsl(var(--glow-cyan)), hsl(var(--glow-blue)), hsl(var(--primary)), hsl(var(--glow-cyan)))" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18 + i * 2, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative h-full overflow-hidden rounded-3xl bg-background/90 p-8 backdrop-blur-2xl md:p-9">
                  {/* glow blob */}
                  <div className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-gradient-to-br from-primary to-accent opacity-15 blur-3xl transition-opacity group-hover:opacity-30" />
                  <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />

                  <div className="relative z-10">
                    {/* Header — modal-style icon + title */}
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-colors group-hover:bg-primary/20">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>

                    {/* Category preview tiles — Education modal style */}
                    {previewCats.length > 0 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {previewCats.map((cat) => (
                          <div
                            key={cat.label}
                            className="rounded-xl border border-border/60 bg-secondary/30 p-3 transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/5"
                          >
                            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                              <cat.icon className="h-4 w-4 text-primary" />
                            </div>
                            <h4 className="font-display text-xs font-semibold text-foreground">{cat.label}</h4>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Future Projects timeline */}
                    {i === 2 && (
                      <div className="space-y-3">
                        {timelineItems.map((t) => (
                          <div key={t.label}>
                            <div className="mb-1 flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">{t.label}</span>
                              <span className="text-primary">{t.progress}%</span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${t.progress}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.3 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.categories && (
                      <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-primary/70">
                        {item.categories.length} categories →
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>


        <MedicalELearningCard />
        <LanguageLearningStudioCard />
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/80 backdrop-blur-sm p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 24, stiffness: 220 }}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-3xl p-[1.5px]"
              style={{ boxShadow: "var(--shadow-glow-strong)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Rotating neon border */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-80"
                style={{ background: "conic-gradient(from 0deg, hsl(var(--glow-cyan)), hsl(var(--glow-blue)), hsl(var(--primary)), hsl(var(--glow-cyan)))" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative max-h-[92vh] overflow-y-auto rounded-3xl bg-background/95 backdrop-blur-2xl">
                {/* Header band with gradient + grid */}
                <div className="relative overflow-hidden border-b border-border/60 px-6 pt-6 pb-6 md:px-10 md:pt-8">
                  <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-primary to-accent opacity-20 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-accent to-primary opacity-15 blur-3xl" />
                  <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

                  <button
                    onClick={closeModal}
                    className="absolute right-4 top-4 z-20 rounded-lg border border-border/60 bg-background/60 p-2 text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  {/* Breadcrumb Navigation */}
                  {breadcrumbs.length > 0 && (
                    <div className="relative z-10 mb-5 flex items-center gap-2 flex-wrap">
                      {breadcrumbs.length > 1 && (
                        <button
                          onClick={goBack}
                          className="mr-1 flex items-center gap-1 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                        >
                          <ArrowLeft className="h-3 w-3" />
                          Back
                        </button>
                      )}
                      {breadcrumbs.map((crumb, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          {idx > 0 && <span className="text-muted-foreground/50 text-xs">/</span>}
                          <button
                            onClick={() => navigateBreadcrumb(idx)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                              idx === breadcrumbs.length - 1
                                ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {crumb.label}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Header */}
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 ring-1 ring-primary/30">
                      <div className="absolute inset-0 rounded-2xl bg-primary/5 blur-md" />
                      {(() => {
                        const Icon = ecosystemItems[activeModal].icon;
                        return <Icon className="relative h-7 w-7 text-primary" />;
                      })()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.25em] text-primary/80">
                        {breadcrumbs.length > 1 ? "Category" : "Ecosystem"}
                      </p>
                      <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">
                        <span className="text-gradient">
                          {breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 1].label : ecosystemItems[activeModal].title}
                        </span>
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                        {breadcrumbs.length > 1
                          ? breadcrumbs.map((b) => b.label).join(" › ")
                          : ecosystemItems[activeModal].description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 md:p-10">
                  {/* Sub-categories grid */}
                  {currentCategories.length > 0 && (
                    <motion.div
                      key={breadcrumbs.map((b) => b.label).join("-")}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`grid gap-4 ${
                        isDeepLevel ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "sm:grid-cols-2"
                      }`}
                    >
                      {currentCategories.map((cat, idx) => (
                        <motion.div
                          key={cat.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: idx * 0.04 }}
                          whileHover={{ y: -4 }}
                          onClick={() => drillDown(cat)}
                          className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-secondary/20 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/[0.06] hover:shadow-[0_0_30px_hsl(var(--primary)/0.18)] ${
                            cat.children || ["Shirts", "1. Electrostatics", "2. Tungsten Atom: Cation and Anion Formation"].includes(cat.label) || radiologySubjects.some((s) => s.label === cat.label) ? "cursor-pointer" : ""
                          }`}
                        >
                          {/* hover sheen */}
                          <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-primary to-accent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25" />

                          <div className="relative z-10">
                            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 ring-1 ring-primary/20 transition-all duration-300 group-hover:ring-primary/50 group-hover:from-primary/25 group-hover:to-accent/25">
                              <cat.icon className="h-5 w-5 text-primary" />
                            </div>
                            {cat.label === "X-Ray" && (
                              <span className="absolute right-0 top-0 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/30">
                                areum
                              </span>
                            )}
                            <h4 className="mb-1.5 font-display text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                              {cat.label}
                            </h4>
                            {cat.description && (
                              <p className="text-[11px] leading-relaxed text-muted-foreground line-clamp-3">{cat.description}</p>
                            )}
                            {cat.children && (
                              <p className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/80">
                                {cat.children.length} subjects
                                <span className="transition-transform group-hover:translate-x-0.5">→</span>
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {/* Timeline for Future Projects */}
                  {activeModal === 2 && (
                    <div className="space-y-4">
                      {timelineItems.map((t, idx) => (
                        <motion.div
                          key={t.label}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: idx * 0.1 }}
                          className="rounded-xl border border-border/60 bg-secondary/20 p-4 backdrop-blur-sm"
                        >
                          <div className="mb-2 flex items-center justify-between text-xs">
                            <span className="font-medium text-foreground">{t.label}</span>
                            <span className="font-mono text-primary">{t.progress}%</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary"
                              initial={{ width: 0 }}
                              animate={{ width: `${t.progress}%` }}
                              transition={{ duration: 1.2, delay: idx * 0.15 }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EcosystemSection;
