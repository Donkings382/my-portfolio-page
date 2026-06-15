import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import ProductProjects from "./sections/ProductProjects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import ScrollFade from "./components/ScrollFade";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollFade direction="none">
        <Hero />
      </ScrollFade>

      <ScrollFade>
        <About />
      </ScrollFade>

      <ScrollFade>
        <Experience />
      </ScrollFade>

      <ScrollFade>
        <Projects />
      </ScrollFade>

      <ScrollFade>
        <ProductProjects />
      </ScrollFade>

      <ScrollFade>
        <Skills />
      </ScrollFade>

      <ScrollFade>
        <Contact />
      </ScrollFade>
    </div>
  );
}
