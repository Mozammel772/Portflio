import About from "@/components/modules/home/About";
import Contact from "@/components/modules/home/Contact";
import Hero from "@/components/modules/home/Hero";
import Projects from "@/components/modules/home/Projects";
import Skills from "@/components/modules/home/Skills";

export default function page() {
  return (
    <div>
      <Hero />
      <section id="about">
        <About />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}
