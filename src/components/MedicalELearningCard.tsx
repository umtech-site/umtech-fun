import { motion } from "framer-motion";
import { ArrowUpRight, Play, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const MedicalELearningCard = () => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mt-8 flex flex-col gap-6 rounded-2xl border border-primary/30 bg-glass/80 p-8 shadow-glow backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between"
  >
    <div className="flex min-w-0 items-center gap-4">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
        <Stethoscope className="h-7 w-7" />
      </div>
      <h3 className="font-display text-2xl font-semibold text-foreground">Medical Education E-Learning</h3>
    </div>
    <Button asChild size="lg" className="shrink-0">
      <Link to="/medical/e-learning"><Play /> E-Learning <ArrowUpRight /></Link>
    </Button>
  </motion.article>
);

export default MedicalELearningCard;