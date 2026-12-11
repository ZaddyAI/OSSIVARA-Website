import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import VideoShowcase from "@/components/VideoShowcase";
import Features from "@/components/Features";
import Engine from "@/components/Engine";
import SkillsAndPipelines from "@/components/SkillsAndPipelines";
import PatchNotes from "@/components/PatchNotes";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <Nav>
      <RevealObserver />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <VideoShowcase />
        <Engine />
        <Features />
        <SkillsAndPipelines />
        <PatchNotes />
      </main>
      <Footer />
      <BackToTop />
    </Nav>
  );
}
