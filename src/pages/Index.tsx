import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import EcosystemSection from "@/components/EcosystemSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <ParticleBackground />
      <HeroSection />
      <EcosystemSection />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Index;
