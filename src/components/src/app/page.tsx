import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import {
  About,
  Skills,
  Work,
  Experience,
  Achievements,
  Certifications,
  InviteKart,
  Contact,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Achievements />
        <Certifications />
        <InviteKart />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
