import Particles from "@/components/Particles";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServersSection from "@/components/ServersSection";
import SkillsSection from "@/components/SkillsSection";
import StrengthsSection from "@/components/StrengthsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <div className="relative min-h-screen">
    <Particles />
    <Navbar />
    <div className="relative z-20">
      <HeroSection />
      <AboutSection />
      <ServersSection />
      <SkillsSection />
      <StrengthsSection />
      <ContactSection />
    </div>
  </div>
);

export default Index;
