import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import EducationSection from "./components/EducationSection";
import CVSection from "./components/CVSection";
import EmailSection from "./components/EmailSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-200 relative overflow-x-clip">
      {/* Soft ambient background lighting & subtle grid */}
      <div
        className="pointer-events-none fixed inset-0 bg-subtle-grid bg-[size:40px_40px] opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-indigo-600/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-24 w-[440px] h-[440px] rounded-full bg-cyan-500/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-0 left-1/3 w-[480px] h-[420px] rounded-full bg-violet-600/10 blur-[130px]"
        aria-hidden="true"
      />

      <Navbar />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectSection />
        <EducationSection />
        <CVSection />
        <EmailSection />
      </main>

      <Footer />
    </div>
  );
}
