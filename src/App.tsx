import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsTicker } from './components/SkillsTicker';
import { SelectedWork } from './components/SelectedWork';
import { About } from './components/About';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Recognition } from './components/Recognition';
import { Contact } from './components/Contact';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SkillsTicker />
        <SelectedWork />
        <About />
        <ExperienceTimeline />
        <Recognition />
      </main>
      <Contact />
    </>
  );
}

export default App;
