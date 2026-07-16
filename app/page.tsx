import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Journey } from "@/components/sections/journey";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Learning } from "@/components/sections/learning";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Journey />
      <Skills />
      <Projects />
      <Learning />
      <Contact />
      <Footer />
    </main>
  );
}
