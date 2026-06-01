import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Projects } from '@/components/sections/Projects';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { Navigation } from '@/components/navigation/Navigation';

export default function Home() {
  return (
    <main className="relative bg-carbon">
      <Navigation />
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <div className="vignette" />
    </main>
  );
}
