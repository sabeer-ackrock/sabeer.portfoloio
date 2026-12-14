import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CustomCursor } from './components/ui/CustomCursor';
import { ParticleField } from './components/ui/ParticleField';
import { Preloader } from './components/ui/Preloader';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { KineticMarquee } from './components/ui/KineticMarquee';
import { ThemeSwitcher } from './components/ui/ThemeSwitcher';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Highlights } from './components/sections/Highlights';
import { About } from './components/sections/About';
import { Expertise } from './components/sections/Expertise';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Differentiators } from './components/sections/Differentiators';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#03040B] text-[#F8FAFC]">
          {/* Subtle Cinema Grain & Volumetric Ambient Layer */}
          <div
            aria-hidden="true"
            className="cinema-grain pointer-events-none fixed inset-0 z-0 opacity-45"
          />

          <ScrollProgress />
          <Preloader />
          <CustomCursor />
          <ParticleField />
          <ThemeSwitcher />

          <Navbar />

          <main id="main-content">
            <Hero />
            <KineticMarquee />
            <Highlights />
            <About />
            <Expertise />
            <Experience />
            <Projects />
            <Differentiators />
            <Education />
            <Contact />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
