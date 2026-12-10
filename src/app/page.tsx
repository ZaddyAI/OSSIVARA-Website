import Nav from "@/components/Nav";
import { Hero, Marquee } from "@/components/Hero";
import Demo from "@/components/Demo";
import Features from "@/components/Features";
import Engine from "@/components/Engine";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Demo />
        <Features />
        <Engine />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
