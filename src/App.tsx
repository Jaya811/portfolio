import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProfileIntroCard } from './components/ProfileIntroCard';
import { QuickNavGrid } from './components/QuickNavGrid';
import { About } from './components/About';
import { WhatIBuild } from './components/WhatIBuild';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <ProfileIntroCard />
        <QuickNavGrid />
        <About />
        <WhatIBuild />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
