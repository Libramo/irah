import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Research from "@/components/Research";
import Expeditions from "@/components/Expeditions";
import Publications from "@/components/Publications";
import Fellows from "@/components/Fellows";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Research />
      {/* <Expeditions /> */}
      <Publications />
      <Fellows />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
