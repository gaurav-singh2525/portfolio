import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { getExperience } from "@/lib/github";

// Regenerate the page with fresh GitHub PR data at most once an hour (ISR).
// Must be a literal for Next's static analysis; mirrors REVALIDATE_SECONDS.
export const revalidate = 3600;

export default async function Home() {
  const experience = await getExperience();

  return (
    <>
      <Navbar />
      <main>
        <Hero experience={experience} />
        <About />
        <Experience experience={experience} />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
